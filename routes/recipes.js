const express = require('express');
const Recipe = require('../models/Recipe');
const router = express.Router();

// POST route to store recipes
router.post('/store-recipes', async (req, res) => {
    try {
        const recipes = req.body; // Assume an array of recipe names
        await Recipe.insertMany(recipes);
        res.status(200).json({ message: 'Recipes stored successfully' });
    } catch (error) {
        console.error('Error storing recipes:', error);
        res.status(500).json({ error: 'Failed to store recipes' });
    }
});

module.exports = router;
