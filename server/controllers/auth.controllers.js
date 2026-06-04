import User from '../models/users.model.js'
import { createUser } from '../services/user.services.js'

export const register = (req, res) => {
    const {fullname, phone ,email, password} = req.body

    const user = await createUser({fullname, phone, email, password})

    return res.status(201).json({
        success: true,
        message: 'User Registered Successfully'
    })
}