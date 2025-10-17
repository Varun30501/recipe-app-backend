const mongoose = require('mongoose');

const IngredientSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    quantity: { type: String, required: false, trim: true }
});

const RecipeSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    ingredients: { type: [IngredientSchema], default: [] },
    steps: { type: [String], default: [] },
    servings: { type: Number, default: 1 },
}, { timestamps: true });

module.exports = mongoose.model('Recipe', RecipeSchema);
