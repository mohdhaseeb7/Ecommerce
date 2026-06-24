import { validatePassword } from "../services/auth.services.js";
import { findUserByEmail, findUserByEmailAndDelete, findUserById } from "../services/user.services.js";
import { validateJWTToken } from "../utils/jwt.js";
import { loginSchema, registerSchema } from "../validations/auth.validations.js";


export const registerMiddleware = async (req, res, next) => {
    try {
        const {fullname, phone, email, password}  = req.validatedData
        console.log(fullname);

        const existingUser = await findUserByEmail(email)

        if (existingUser && existingUser.status == 'pending') {
            await findUserByEmailAndDelete(email)
        }
        next()
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}



export const loginMiddleware = async (req, res, next) => {
    try {
        console.log(req.validatedData);
        const { email, password } = req.validatedData

        const user = await findUserByEmail(email)

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid Credentials'
            })
        }

        if (user.status === 'pending') {
            return res.status(403).json({
                success: false,
                message: 'User not verified yet'
            })
        }
        
        const isValid = await validatePassword(user._id, password)

        if (!isValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            })
        }

        req.user = user
        next()
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}


export const authMiddleware = async (req, res, next) => {
    try {
        const token = req.cookies.token

        const data = await validateJWTToken(token)
        const user = await findUserById(data.data)

        req.user = user
        next()

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}