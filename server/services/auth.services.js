import {comparePassword, hashPassword} from "../utils/bcrypt.js";
import User from "../models/user.model.js";

export const validatePassword = async(userId, password) => {
    const user = User.findById(userId)
    const isMatch = comparePassword(password, user.password)
    return isMatch
}

export const verifyRegisterOtp = async() => {
    
}