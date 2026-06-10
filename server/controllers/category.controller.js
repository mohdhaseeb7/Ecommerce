import {createCategory, updateCategory, deleteCategory, getCategory, getAllCategories }from '../services/category.services.js';

export const createCategoryController = async(req, res) => {
    try {
        const category = await createCategory(req.validatedData);
        res.status(201).json({
            success: true,
            message: 'Category created successfully',
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error
        });
    }
};

export const updateCategoryController = async(req, res) => {
    try {
        const category = await updateCategory(req.validatedData);
        res.status(200).json({
            success: true,
            data: category
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error
        });
    }
};

export const getAllCategoriesController = async(req, res) => {
    try {
        const categories = await getAllCategories();
        res.status(200).json({
            success: true,
            data: categories
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error
        });
    }
};

export const getCategoryController = async(req, res) => {
    try {
        const category = await getCategory(req.validatedData.id);
        res.status(200).json({
            success: true,
            data: category
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error
        });
    }
};

export const deleteCategoryController = async(req, res) => {
    try {
        const category = await deleteCategory(req.validatedData.id);
        res.status(200).json({
            success: true,
            message: 'Category deleted successfully'
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error
        });
    }
};