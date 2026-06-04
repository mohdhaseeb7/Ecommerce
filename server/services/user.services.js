import User from "../models/users.model.js";
import { comparePassword, hashPassword } from "../utils/bcrypt.js";


export const createUser = async ({fullname, phone, email, password}) => {
    password = await hashPassword(password)
    const user = new User({fullname, phone, email, password})
    await user.save()
    return user
}

