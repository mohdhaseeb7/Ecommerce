import express from 'express';
import { createCategoryController, getAllCategoriesController, updateCategoryController, deleteCategoryController, getCategoryController } from '../controllers/category.controller.js';
import { createCategorySchema, updateCategorySchema, deleteCategorySchema, getCategorySchema } from '../validations/category.validations.js';
import { validate } from '../middlewares/validate.middleware.js';

const categoryRouter = express.Router();

categoryRouter.get('/', getAllCategoriesController)
categoryRouter.get('/id', validate(getCategorySchema), getCategoryController)
categoryRouter.post('/create',validate(createCategorySchema), createCategoryController);
categoryRouter.put('/update', validate(updateCategorySchema),updateCategoryController)
categoryRouter.delete('/delete',validate(deleteCategorySchema), deleteCategoryController )


categoryRouter.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});


export default categoryRouter