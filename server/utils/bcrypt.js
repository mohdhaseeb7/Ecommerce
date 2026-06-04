import bcrypt from 'bcrypt'
import dotenv from 'dotenv'

dotenv.config()
const saltRounds = parseInt(process.env.SaltRounds)

export const hashPassword = async (password ) => {
    const hashedpassword = await bcrypt.hash(password, saltRounds)
    return hashedpassword
}

export const comparePassword = async (password, hashedPassword) => {
    const isMatch = await bcrypt.compare(password, hashedPassword)
    return isMatch
}

