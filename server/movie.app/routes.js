import express from "express";
import { signupSchema, loginSchema } from "./validator.js";
import { validate } from "./middleware.js";
import { signup, login } from "./controllers.js";

const router = express.Router();

router.post(
    "/signup", validate(signupSchema), signup);

router.post(
    "/login",
    validate(loginSchema),
    login
);

export default router;