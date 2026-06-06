import { validate } from "../middlewares/validate.middleware.js";
import { loginSchema, registerSchema, verifyEmailSchema } from "../validations/auth.validations.js";
import { login, register, validateUserRegistration} from "../controllers/auth.controllers.js";
import { authMiddleware, loginMiddleware, registerMiddleware } from "../middlewares/auth.middleware.js";
import express from 'express'


const authRouter = express.Router()
authRouter.post('/register',validate(registerSchema), registerMiddleware, register)
authRouter.post('/register/verify', validate(verifyEmailSchema), validateUserRegistration)
authRouter.post('/login',validate(loginSchema), loginMiddleware, login)
authRouter.use(authMiddleware)

authRouter.use((req, res) => {
    res.send({
        
        success: false,
        message: 'Route not found' 
    })
})

export default authRouter