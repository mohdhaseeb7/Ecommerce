import Category from '../models/category.model.js';

export const createCategory = async({name}) => {
    const existingCategory = await Category.findOne({name});
    if(existingCategory) {
        throw new Error('Category already exists');
    }
    const category = new Category({name});
    return await category.save();
};

export const updateCategory = async({id, name}) => {
    const category = await Category.findByIdAndUpdate(id, {name}, {new: true});
    return category;
};

export const getAllCategories = async() => {
    const categories = await Category.find();
    return categories;
};

export const getCategory = async(id) => {
    const category = await Category.findById(id);
    return category;
};

export const deleteCategory = async(id) => {
    const category = await Category.findByIdAndDelete(id);
    return category;
};