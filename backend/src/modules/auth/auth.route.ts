import { Router } from "express";
import AuthController from "./auth.controller.js";
import authenticate, { refreshMiddleware } from "./auth.middleware.js";
import validate from "../../common/middlewares/validation.middleware.js";
import { registerFormSchema } from "./dto/register.dto.js";
import { loginInputSchema } from "./dto/login.dto.js";

const router: Router = Router();
const authController = new AuthController();

router.post("/register", validate(registerFormSchema), authController.register);
router.post("/login", validate(loginInputSchema), authController.login);
router.post("/refresh", refreshMiddleware, authController.refresh);
router.post("/logout", refreshMiddleware, authController.logout);
router.get("/me", authenticate, authController.getUserProfile);

export default router;
