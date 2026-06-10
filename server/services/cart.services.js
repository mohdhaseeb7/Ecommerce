import Cart from '../models/cart.model.js'
import Product from '../models/product.model.js'

export const getCartByUserId = async (userId) => {
    const cart = await Cart.findOne({ user: userId }).populate('items.product', 'name price')
    return cart
}

export const addToCart = async (userId, productId, quantity) => {
    let cart = await Cart.findOne({ user: userId })
    if (!cart) {
        cart = await Cart.create({ user: userId, items: [] })
    }
    const product = await Product.findById(productId)
    if (!product) {
        throw new Error('Product not found')
    }
    if (product.stock < quantity) {
        throw new Error('Insufficient stock')
    }
    const existingItemIndex = cart.items.findIndex(item => item.product.toString() == productId)

    if (existingItemIndex > -1) {
        const newQuantity = cart.items[existingItemIndex].quantity + quantity
        if (product.stock < newQuantity) {
            throw new Error('Insufficient stock')
        }
        cart.items[existingItemIndex].quantity = newQuantity
    } else {
        cart.items.push({ product: productId, quantity })
    }
    await cart.save()
    return cart
}

export const removeFromCart = async (userId, productId) => {
    const cart = await Cart.findOne({ user: userId })
    if (!cart) {
        throw new Error('Cart not found')
    }
    cart.items = cart.items.filter(item => item.product.toString() != productId)
    await cart.save()
    return cart
}

export const clearCart = async (userId) => {
    const cart = await Cart.findOne({ user: userId })
    if (!cart) {
        throw new Error('Cart not found')
    }
    cart.items = []
    await cart.save()
    return cart
}

export const reduceQuantity = async (userId, productId) => {
    const cart = await Cart.findOne({ user: userId })
    // console.log(cart.items);
    if (!cart) {
        throw new Error('Cart not found')
    }
    const itemIndex = cart.items.findIndex(item => item.product.toString() === productId)
    // console.log(cart.items.findIndex(item => item.product.toString() == productId))
    // console.log(itemIndex);
    if (itemIndex == -1) {
        throw new Error('Product not in cart')
    }
    cart.items[itemIndex].quantity -= 1
    if (cart.items[itemIndex].quantity == 0) {
        cart.items.splice(itemIndex, 1)
    }
    await cart.save()
    return cart
}

