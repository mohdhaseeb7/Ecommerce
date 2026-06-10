import Product from '../models/product.model.js'

export const createProduct = async({name, description, price, stock, category}) => {
    try {
        const existingProduct = await Product.findOne({name})
        if(existingProduct) {
            throw new Error('Product already exists')
        }
        const product = await Product.create({name, description, price, stock, category})
        return product
    } catch (error) {
        throw error
    }
}

export const updateProduct = async({id, name, description, price, stock, category}) => {
    try {
        const product = await Product.findByIdAndUpdate(id, {name, description, price, stock, category}, {returnDocument: 'after'})
        return product
    } catch (error) {
        throw error
    }
}

export const getAllProducts = async() => {
    try {
        const products = await Product.find().populate('category', 'name')
        return products
    } catch (error) {
        throw error
    }
}

export const getProductById = async(id) => {
    try {
        const product = await Product.findById(id).populate('category', 'name')
        return product
    } catch (error) {
        throw error
    }
}

export const deleteProduct = async(id) => {
    try {
        const product = await Product.findByIdAndDelete(id)
        return product
    } catch (error) {
        throw error
    }
}   

