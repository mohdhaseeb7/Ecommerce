import User from "../models/users.model.js";
import { comparePassword, hashPassword } from "../utils/bcrypt.js";
import {generateOTP} from '../utils/otp.utils.js'
import { sendOTP } from "./email.services.js";

export const createUser = async({fullname, phone, email, password}) => {
    password = await hashPassword(password)
    const user = await new User({fullname, phone, email, password})
    user.authTokens.userRegistration.otp = generateOTP()
    user.authTokens.userRegistration.expires = new Date(Date.now() + 1* 60 * 1000).toISOString()
    await user.save()

    await sendOTP(email, user.authTokens.userRegistration.otp)
    return user
}


export const findUserByEmail = async (email) => {
    const user = await User.findOne({email}).select('-password -authToekns -__v')
    return user
}

export const findUserwithPassword = async (email) => {
    const user = await User.findOne({email}).select('id password authTokens')
    return user
}

export const findUserById = async (id) => {
    const user = await User.findById(id).select('-password -authToekns -__v')
    return user
}

export const findUserByEmailAndDelete = async(email) => {
    const user = await User.findOneAndDelete({email})
    return user
}

