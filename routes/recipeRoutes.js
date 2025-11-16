const express = require('express');
const router = express.Router();
const { searchAndAddRecipe } = require('../controllers/recipeController');

// Route to search for recipes, and add them dynamically if they don't exist
router.get('/search', async (req, res) => {
    const searchQuery = req.query.q;

    // If no search query is provided, return an error
    if (!searchQuery) {
        return res.status(400).json({ error: "Search query is required" });
    }

    try {
        const recipe = await searchAndAddRecipe(searchQuery);

        // If recipe is found or added, return it
        res.status(200).json(recipe);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
