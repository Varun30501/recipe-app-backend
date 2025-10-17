const express = require('express')
const router = express.Router()
const controller = require('../controllers/RecipeController')
const { body, param } = require('express-validator')


const validateRecipe = [
body('title').notEmpty().withMessage('Title is required'),
body('servings').optional().isInt({ min: 1 }),
body('prepTimeMinutes').optional().isInt({ min: 0 }),
body('cookTimeMinutes').optional().isInt({ min: 0 }),
]


router.post('/', validateRecipe, controller.createRecipe)
router.get('/', controller.getAllRecipes)
router.get('/:id', [param('id').isMongoId().withMessage('Invalid id')], controller.getRecipeById)
router.put('/:id', [param('id').isMongoId().withMessage('Invalid id'), ...validateRecipe], controller.updateRecipe)
router.delete('/:id', [param('id').isMongoId().withMessage('Invalid id')], controller.deleteRecipe)


module.exports = router