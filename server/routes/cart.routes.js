import express from 'express'
import { addToCartController, getCartController, reduceQuantityController, removeFromCartController } from '../controllers/cart.controller.js'
import { addToCartSchema } from '../validations/cart.validations.js'
import { validate } from '../middlewares/validate.middleware.js'

const cartRouter = express.Router()

cartRouter.get('/:id', getCartController)
cartRouter.post('/:id', validate(addToCartSchema), addToCartController)
cartRouter.delete('/delete/:id', removeFromCartController)
cartRouter.put('/reduce/:id', reduceQuantityController)

cartRouter.use((_req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    })
})

export default cartRouter