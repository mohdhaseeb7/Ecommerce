import User from "../models/users.model.js";
import { comparePassword, hashPassword } from "../utils/bcrypt.js";

export const createUser = async({fullname, phone, email, password}) => {
    password = await hashPassword(password)
    const user = await new User({fullname, phone, email, password})
    await user.save()
    return user
}


export const findUserByEmail = async (email) => {
    const user = await User.findOne({email}).select('-password -authToekns -__v')
    return user
}

export const findUserById = async (id) => {
    const user = await User.findById(id).select('-password -authToekns -__v')
}

export const findUserByEmailAndDelete = async(email) => {
    const user = await User.findOneAndDelete({email})
    return user
}

