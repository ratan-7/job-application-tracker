import { Router } from "express";
import { register, login, getMe } from "./auth.controller.js";
import { registerSchema, loginSchema } from "./auth.schema.js";
import { validate } from "../../shared/middleware/validate.middleware.js";
import { authenticate } from "../../shared/middleware/auth.middleware.js";

const router = Router();

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);

router.get("/me", authenticate, getMe);

export default router;
