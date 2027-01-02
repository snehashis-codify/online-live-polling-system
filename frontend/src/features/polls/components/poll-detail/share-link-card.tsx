import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { MdCheck, MdContentCopy, MdLink } from "react-icons/md";
import {
  createPollCardClass,
  createPollInputClass,
} from "@/features/polls/constants/create-poll.constants";
import type { ShareLinkCardProps } from "@/features/polls/types/poll-detail.types";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { cn } from "@/shared/lib/utils";

/** Read-only share link with a copy button */
export function ShareLinkCard({ link, isDraft }: ShareLinkCardProps) {
  const [copied, setCopied] = useState(false);

  // Switch the button back to "Copy Link" after a moment
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch {
      // Clipboard blocked, or the page isn't on HTTPS / localhost
      toast.error("Couldn't copy the link. Select it and copy it manually.");
    }
  };

  const CopyIcon = copied ? MdCheck : MdContentCopy;

  return (
    <section aria-labelledby="share-link-heading" className={createPollCardClass}>
      <h2 id="share-link-heading" className="mb-3 flex items-center gap-2 font-semibold">
        <MdLink aria-hidden="true" className="size-5 text-primary" />
        Share Link
      </h2>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          readOnly
          value={link}
          aria-labelledby="share-link-heading"
          onFocus={(event) => event.target.select()}
          className={cn(
            createPollInputClass,
            "bg-background dark:bg-background px-3.5 py-2.5 text-sm text-muted-foreground sm:flex-1 md:text-sm",
          )}
        />
        <Button
          type="button"
          variant="outline"
          onClick={copyLink}
          className="h-auto min-w-32 gap-2 rounded-lg px-5 py-2.5 dark:bg-accent dark:hover:bg-border"
        >
          <CopyIcon aria-hidden="true" className="size-4.5" />
          <span aria-live="polite">{copied ? "Copied!" : "Copy Link"}</span>
        </Button>
      </div>
      {isDraft && (
        <p className="mt-3 text-sm text-muted-foreground dark:text-muted-foreground/70">
          Share this link once the poll is activated.
        </p>
      )}
    </section>
  );
}
