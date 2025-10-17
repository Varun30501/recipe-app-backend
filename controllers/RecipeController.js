const Recipe = require('../models/Recipe');

// Create Recipe
exports.createRecipe = async (req, res, next) => {
    try {
        const { title, description, ingredients, steps, servings } = req.body;
        const recipe = await Recipe.create({ title, description, ingredients, steps, servings });
        res.status(201).json(recipe);
    } catch (err) {
        console.error('Create Error:', err.message);
        res.status(400).json({ message: 'Failed to create recipe', error: err.message });
    }
};

// Get All
exports.getAllRecipes = async (req, res, next) => {
    try {
        const recipes = await Recipe.find().sort({ createdAt: -1 });
        res.json(recipes);
    } catch (err) {
        res.status(500).json({ message: 'Failed to fetch recipes' });
    }
};

// Get by ID
exports.getRecipeById = async (req, res, next) => {
    try {
        const recipe = await Recipe.findById(req.params.id);
        if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
        res.json(recipe);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching recipe' });
    }
};

// Update
exports.updateRecipe = async (req, res, next) => {
    try {
        const { title, description, ingredients, steps, servings } = req.body;
        const updated = await Recipe.findByIdAndUpdate(
            req.params.id,
            { title, description, ingredients, steps, servings },
            { new: true, runValidators: true }
        );
        if (!updated) return res.status(404).json({ message: 'Recipe not found' });
        res.json(updated);
    } catch (err) {
        console.error('Update Error:', err.message);
        res.status(400).json({ message: 'Failed to update recipe', error: err.message });
    }
};

// Delete
exports.deleteRecipe = async (req, res, next) => {
    try {
        await Recipe.findByIdAndDelete(req.params.id);
        res.json({ message: 'Recipe deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Error deleting recipe' });
    }
};
