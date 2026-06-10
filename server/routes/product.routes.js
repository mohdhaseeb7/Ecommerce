import express from 'express'
import { createProductController, getAllProductsController, updateProductController, deleteProductController, getProductByIdController } from '../controllers/product.controller.js';
import { createProductSchema, updateProductSchema} from '../validations/product.validations.js';
import { validate } from '../middlewares/validate.middleware.js';
const productRouter = express.Router()

productRouter.get('/', getAllProductsController)
productRouter.get('/:id', getProductByIdController)
productRouter.post('/create', validate(createProductSchema), createProductController)
productRouter.put('/update/:id', validate(updateProductSchema), updateProductController)
productRouter.delete('/delete/:id', deleteProductController)

productRouter.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    })
})

export default productRouter