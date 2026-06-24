import { createProduct, deleteProduct, getAllProducts, getProductById, updateProduct } from "../services/product.services.js";

export const createProductController = async (req, res) => {
    try {
        const product = await createProduct(req.validatedData)
        console.log(req.validatedData);
        res.status(201).json({
            success: true,
            message: 'Product created successfully'
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error
        })
    }
}

export const updateProductController = async (req, res) => {
    try {
        const id = req.params.id
        console.log(id);
        const product = await updateProduct({ id, ...req.validatedData })
        console.log(product)
        res.status(200).json({
            success: true,
            message: 'Product updated successfully'
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error
        })
    }
}

export const getAllProductsController = async (req, res) => {
    try {
        const products = await getAllProducts()
        res.status(200).json({
            success: true,
            data: products
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error
        })
    }
}

export const getProductByIdController = async (req, res) => {
    try {
        const product = await getProductById(req.params.id)
        res.status(200).json({
            success: true,
            data: product
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error
        })
    }
}

export const deleteProductController = async (req, res) => {
    try {
        const product = await deleteProduct(req.params.id)
        console.log(product);
        res.status(200).json({
            success: true,
            message: 'Product deleted successfully'
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error
        })
    }
}