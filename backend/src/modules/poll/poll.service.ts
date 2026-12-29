import { randomBytes } from "node:crypto";
import db from "../../common/config/db.js";
import {
  answerTable,
  optionsTable,
  pollTable,
  questionTable,
  responseTable,
} from "../../common/config/schema.js";

import { and, asc, count, eq, exists, sql } from "drizzle-orm";
import type {
  CreatePollInput,
  CreatePollOutput,
} from "./dto/createPoll.dto.js";
import type {
  UpdatePollInput,
  UpdatePollOutput,
} from "./dto/updatePoll.dto.js";
import type { GetPollsOutput } from "./dto/getPolls.dto.js";
import type { GetPollDetailOutput } from "./dto/getPollDetail.dto.js";
import { isPollOpen } from "./util/isPollOpen.util.js";
import ApiError from "../../common/util/api-error.util.js";
import type { ActivatePollInput } from "./dto/activatePoll.dto.js";
import type { PollRow } from "../../common/types/express.js";
import type { GetPublicPollDetailOutput } from "./dto/getPublicPollDetail.dto.js";

// Questions then options in creator-defined order; id breaks ties for rows
// created before the position column existed (all default to 0)
const displayOrder = [
  asc(questionTable.position),
  asc(questionTable.id),
  asc(optionsTable.position),
  asc(optionsTable.id),
];

type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0];

const getSharedLink = (linkToken: string) =>
  `${process.env.FRONTEND_BASE_URL}/polls/${linkToken}`;

// Inserts a poll's questions and their options, keeping the payload's order
const insertQuestions = async (
  tx: Transaction,
  pollId: string,
  questions: CreatePollInput["questions"],
) => {
  const questionData = await tx
    .insert(questionTable)
    .values(
      questions.map((q, index) => ({
        questionTitle: q.questionTitle,
        questionType: q.questionType,
        isMandatory: q.isMandatory,
        pollId,
        position: index,
      })),
    )
    .returning({
      questionId: questionTable.id,
      position: questionTable.position,
    });

  if (questionData.length !== questions.length) {
    tx.rollback();
  }

  // Match inserted rows back to the payload by position rather than by
  // RETURNING order, which Postgres doesn't formally guarantee
  const insertedOptionsValues = questionData.flatMap((question) => {
    const q = questions[question.position]!;
    return q.options.map((option, index) => ({
      questionId: question.questionId,
      optionTitle: option.title,
      optionValue: option.value,
      position: index,
    }));
  });

  const optionsData = await tx
    .insert(optionsTable)
    .values(insertedOptionsValues)
    .returning({ optionId: optionsTable.id });

  if (optionsData.length !== insertedOptionsValues.length) {
    tx.rollback();
  }
};

class PollService {
  async create(
    reqBody: CreatePollInput,
    user: any,
  ): Promise<CreatePollOutput | undefined> {
    const { id } = user;
    const { title, responseMode, questions } = reqBody;
    const link = randomBytes(16).toString("hex");
    const response = await db.transaction(async (tx) => {
      const [pollData] = await tx
        .insert(pollTable)
        .values({ creatorId: id, title, responseMode, linkToken: link })
        .returning({ pollId: pollTable.id });

      if (!pollData) {
        tx.rollback();
      }

      await insertQuestions(tx, pollData!.pollId, questions);

      return {
        pollId: pollData!.pollId,
        sharedLink: getSharedLink(link),
      };
    });
    return response;
  }
  // Drafts only: replaces title, response mode and all questions. The share link
  // stays the same, but questions and options get new ids.
  async updatePoll(
    reqBody: UpdatePollInput,
    pollId: string,
  ): Promise<UpdatePollOutput> {
    const { title, responseMode, questions } = reqBody;
    return db.transaction(async (tx) => {
      // Lock the row so the poll can't be activated halfway through the edit
      const [poll] = await tx
        .select({ status: pollTable.status, linkToken: pollTable.linkToken })
        .from(pollTable)
        .where(eq(pollTable.id, pollId))
        .for("update");

      if (!poll) throw ApiError.notFound("Poll not found");
      if (poll.status !== "draft")
        throw ApiError.conflict("Only draft polls can be edited");

      await tx
        .update(pollTable)
        .set({ title, responseMode })
        .where(eq(pollTable.id, pollId));

      // Options are deleted with their question (cascade)
      await tx.delete(questionTable).where(eq(questionTable.pollId, pollId));
      await insertQuestions(tx, pollId, questions);

      return { pollId, sharedLink: getSharedLink(poll.linkToken) };
    });
  }
  async getAllPolls(user: any): Promise<GetPollsOutput> {
    const { id } = user;

    // Correlated subquery: responses for the outer poll that have at least one answer.
    // Counts response rows, not respondent_id, so anonymous (null respondent) responses are included.
    const responseCountSq = db
      .select({ value: count() })
      .from(responseTable)
      .where(
        and(
          eq(responseTable.pollId, pollTable.id),
          exists(
            db
              .select({ one: sql`1` })
              .from(answerTable)
              .where(eq(answerTable.responseId, responseTable.id)),
          ),
        ),
      );

    const response = await db
      .select({
        id: pollTable.id,
        title: pollTable.title,
        status: pollTable.status,
        expTime: pollTable.expTime,
        responseCount: sql<number>`(${responseCountSq})`.mapWith(Number),
      })
      .from(pollTable)
      .where(eq(pollTable.creatorId, id));

    return response;
  }
  async getPollDetails(
    pollId: string,
  ): Promise<GetPollDetailOutput | undefined> {
    const response = await db
      .select()
      .from(pollTable)
      .where(eq(pollTable.id, pollId))
      .leftJoin(questionTable, eq(pollTable.id, questionTable.pollId))
      .leftJoin(optionsTable, eq(questionTable.id, optionsTable.questionId))
      .orderBy(...displayOrder);
    const filterDuplicatePoll = response
      .flatMap((row) => row.polls)
      .filter(
        (poll, index, self) =>
          index === self.findIndex((u) => u.id === poll.id),
      );
    const quesRes = response.flatMap((quesRow) => quesRow.questions!);
    const optionRes = response.flatMap((o) => o.options!);
    if (!filterDuplicatePoll || filterDuplicatePoll.length <= 0) return;
    if (!quesRes || quesRes.length <= 0) return;
    if (!optionRes || optionRes.length <= 0) return;
    const { id, title, status, expTime, responseMode, linkToken } =
      filterDuplicatePoll[0]!;
    let pollDetails = {
      id,
      title,
      status,
      expTime,
      responseMode,
      sharedLink: `${process.env.FRONTEND_BASE_URL}/polls/${linkToken}`,
      isOpen: isPollOpen(expTime, status),
      questions: quesRes
        .filter((q) => q.pollId === id)
        .filter(
          (question, index, self) =>
            index === self.findIndex((q) => q.id === question.id),
        )
        .map((question) => {
          return {
            id: question.id,
            questionTitle: question.questionTitle,
            questionType: question.questionType!,
            isMandatory: question.isMandatory,
            options: optionRes
              .filter((o) => o.questionId === question.id)
              .map((o) => {
                return {
                  id: o.id,
                  title: o.optionTitle,
                  value: o.optionValue,
                };
              }),
          };
        }),
    };

    return pollDetails;
  }
  async activatePoll(reqBody: ActivatePollInput, pollId: string) {
    const { durationMinutes } = reqBody;
    const response = await db
      .select()
      .from(pollTable)
      .where(eq(pollTable.id, pollId))
      .leftJoin(questionTable, eq(pollTable.id, questionTable.pollId));
    const filterDuplicatePoll = response
      .flatMap((row) => row.polls)
      .filter(
        (poll, index, self) =>
          index === self.findIndex((u) => u.id === poll.id),
      );
    const quesRes = response
      .flatMap((quesRow) => (quesRow.questions ? quesRow.questions : null))
      .filter((val) => val !== null);
    if (!filterDuplicatePoll || filterDuplicatePoll.length <= 0) return;
    if (!quesRes || quesRes.length <= 0)
      throw ApiError.badRequest(
        "This poll doesn't have questions. Kindly add it before activating the poll",
      );
    const { status, expTime } = filterDuplicatePoll[0]!;

    if (status !== "draft")
      throw ApiError.conflict(
        isPollOpen(expTime, status)
          ? "Poll is already active"
          : "Can't activate a closed poll",
      );
    const currentDate = new Date();
    const expDate = new Date(currentDate.getTime() + durationMinutes * 60000);
    // Re-check the status in the update itself: the read above may be stale
    const activated = await db
      .update(pollTable)
      .set({ status: "active", expTime: expDate })
      .where(and(eq(pollTable.id, pollId), eq(pollTable.status, "draft")))
      .returning({ id: pollTable.id });
    if (activated.length === 0)
      throw ApiError.conflict("Poll is already active");
  }
  async getPublicPollDetails(
    pollDetails: Pick<
      PollRow,
      "id" | "title" | "status" | "responseMode" | "expTime"
    >,
  ): Promise<GetPublicPollDetailOutput | undefined> {
    const {
      id: pollId,
      title,
      status,
      responseMode,
      expTime,
    } = pollDetails;
    const response = await db
      .select()
      .from(questionTable)
      .where(eq(questionTable.pollId, pollId))
      .leftJoin(optionsTable, eq(questionTable.id, optionsTable.questionId))
      .orderBy(...displayOrder);
    const getUniqueOptionsList = response.flatMap((o) => o.options ?? []);
    if (!getUniqueOptionsList || getUniqueOptionsList.length <= 0) return;
    const getUniqueQuestionList = response
      .flatMap((quesRow) => quesRow.questions)
      .filter((question, index, self) => {
        return index === self.findIndex((q) => q.id === question.id);
      })
      .map((question) => {
        return {
          id: question.id,
          questionTitle: question.questionTitle,
          questionType: question.questionType!,
          isMandatory: question.isMandatory,
          options: getUniqueOptionsList
            .filter((o) => o.questionId === question.id)
            .map((o) => {
              return {
                id: o.id,
                title: o.optionTitle,
                value: o.optionValue,
              };
            }),
        };
      });
    const publicPollDetails = {
      id: pollId,
      title,
      expTime,
      responseMode,
      isOpen: isPollOpen(expTime, status),
      questions: getUniqueQuestionList,
    };
    return publicPollDetails;
  }
}
export default PollService;
