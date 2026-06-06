import User from '../models/users.model.js'
import { createUser, findUserByEmail, findUserwithPassword } from '../services/user.services.js'
import { sendOTP } from '../services/email.services.js'
import { validatePassword } from '../services/auth.services.js'
import { generateJWTToken } from '../utils/jwt.js'
import { verifyEmailSchema } from '../validations/auth.validations.js'
import {validate} from '../middlewares/validate.middleware.js'
import { cookieConfig } from '../configs/cookie.config.js'

export const register = async (req, res) => {
    try {
        const { fullname, phone, email, password } = req.validatedData

        const user = await createUser({ fullname, phone, email, password })

        return res.status(201).json({
            success: true,
            message: 'User Registered Successfully'
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}

export const validateUserRegistration = async (req, res) => {
    try {
        const {email, otp} = req.validatedData

        const user = await findUserwithPassword(email)     
        if(otp == user.authTokens.userRegistration.otp){
            user.status = 'active'
            user.save()
            res.status(200).json({
                success: true,
                message: 'Verification Successful'
            })
        }else{
            res.status(401).json({
                success: false,
                message: 'Invalid OTP'
            })
        }

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}


export const login = async (req, res) => {
    try {
        const user = req.user 


        const token = await generateJWTToken(user._id)

        res.cookie('token', token, cookieConfig)

        return res.status(200).json({
            success: true,
            message: 'Login successful'
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}
