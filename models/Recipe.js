// models/Recipe.js
const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required'], trim: true },
  ingredients: {
    type: [String],
    required: [true, 'At least one ingredient is required'],
    validate: {
      validator: arr => Array.isArray(arr) && arr.length > 0,
      message: 'Ingredients must be a non-empty array'
    }
  },
  instructions: { type: String, required: [true, 'Instructions are required'] },
  cookingTime: { type: Number, required: [true, 'Cooking time is required'], min: [1, 'Cooking time must be at least 1 minute'] }
}, { timestamps: true });

module.exports = mongoose.model('Recipe', recipeSchema);
