import jwt from 'jsonwebtoken'

export const generateJWTToken = async(payload) => {
    const jwtToken = jwt.sign({data: payload}, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRE})
    return jwtToken
}

export const validateJWTToken = async(token) => {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    return decoded
}