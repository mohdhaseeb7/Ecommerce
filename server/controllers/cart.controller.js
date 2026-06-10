import { addToCart, getCartByUserId, reduceQuantity, removeFromCart } from "../services/cart.services.js";

export const getCartController = async (req, res) => {
    try {
        const userId = req.params.id
        const cart = await getCartByUserId(userId)
        res.status(200).json({
            success: true,
            data: cart
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error
        })
    }
}

export const addToCartController = async (req, res) => {
    try {
        const userId = req.params.id
        const { productId, quantity } = req.validatedData
        const cart = await addToCart(userId, productId, quantity)
        res.status(200).json({
            success: true,
            data: cart
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        })
    }
}

export const removeFromCartController = async (req, res) => {
    try {
        const userId = req.params.id
        const { productId } = req.body
        const cart = await removeFromCart(userId, productId)
        res.status(200).json({
            success: true,
            message: 'Item removed successfully'
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        })
    }
}

export const reduceQuantityController = async (req, res) => {
    try {
        const userId = req.params.id
        const {product} = req.body
        const cart = await reduceQuantity(userId, product)
        res.status(200).json({
            success: true,
            data: cart
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        })
    }
}