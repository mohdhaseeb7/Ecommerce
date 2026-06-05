import {comparePassword, hashPassword} from "../utils/bcrypt.js";
import User from '../models/users.model.js'

export const validatePassword = async(userId, password) => {
    const user = await User.findById(userId)
    const isMatch = await comparePassword(password, user.password)
    return isMatch
}

export const verifyRegisterOtp = async() => {
    
}