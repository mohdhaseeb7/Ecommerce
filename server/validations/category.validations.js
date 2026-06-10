import {z} from 'zod'

export const createCategorySchema = z.object({
    name: z.string().min(3, 'Name must be atleast 3 characters')
})

export const updateCategorySchema = z.object({
    id: z.string().min(24, 'Id is required'),
    name: z.string().min(3, 'Name must be atleast 3 characters').optional()
})

export const getCategorySchema = z.object({
    id: z.string().min(24, 'Id is required')
})

export const deleteCategorySchema = z.object({
    id: z.string().min(24 , 'Id is required')
})  