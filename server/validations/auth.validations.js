import {z} from 'zod'

export const registerSchema = z.object({
    name: z.string().min(3, 'Name must be atleast 3 characters'),
    email: z.string().email('Invalid email'),
    password: z.string().min(8, 'Password must be atleast 8 characters')
})

export const loginSchema = z.object({
    email: z.string().email('Invalid email'),
    password: z.string().min(8, 'Password must be atleast 8 characters')
})

export const verifyEmailSchema = z.object({
    email: z.string().email('Invalid email'),
    verificationCode: z.string().length(6, 'Verification code must be 6 characters')
})

export const forgotPasswordSchema = z.object({
    email: z.string().email('Invalid email')
})

export const resetPasswordSchema = z.object({
    email: z.string().email('Invalid email'),
    resetCode: z.string().length(6, 'Reset code must be 6 characters'),
    newPassword: z.string().min(8, 'New password must be atleast 8 characters')
})

export const changePasswordSchema = z.object({
    currentPassword: z.string().min(8, 'Current password must be atleast 8 characters'),
    newPassword: z.string().min(8, 'New password must be atleast 8 characters')
})