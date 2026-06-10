import {z} from 'zod'

export const createProductSchema = z.object({
    name: z.string().min(3, 'Name must be atleast 3 characters'),
    description: z.string().min(10, 'Description must be atleast 10 characters'),
    price: z.number().positive('Price must be a positive number'),
    category: z.string().min(3, 'Category must be atleast 3 characters'),
    stock: z.number().int().nonnegative('Stock must be a non-negative integer')
})

export const updateProductSchema = z.object({
    name: z.string().min(3, 'Name must be atleast 3 characters').optional(),
    description: z.string().min(10, 'Description must be atleast 10 characters').optional(),
    price: z.number().positive('Price must be a positive number').optional(),
    category: z.string().min(3, 'Category must be atleast 3 characters').optional(),
    stock: z.number().int().nonnegative('Stock must be a non-negative integer').optional()
}) 

