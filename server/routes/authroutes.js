import { validate } from "../middlewares/validate.middleware.js";
import { loginSchema, registerSchema } from "../validations/auth.validations.js";
import express from 'express'

const authRouter = express.Router()

authRouter.post('/register')
