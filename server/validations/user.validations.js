import z from 'zod'

export const createUserSchema = z.object({
    name: z.string().min(3, 'Name must be atleast 3 characters'),
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be atleast 6 characters')
})

export const updateUserSchema = z.object({
    name: z.string().min(3, 'Name must be atleast 3 characters').optional(),
    email: z.string().email('Invalid email address').optional(),
    password: z.string().min(6, 'Password must be atleast 6 characters').optional()
})

