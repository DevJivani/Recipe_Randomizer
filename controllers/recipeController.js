const Recipe = require('../models/Recipe');

// Function to search or add user recipes dynamically
const searchAndAddRecipe = async (searchQuery) => {
    try {
        // Search for the recipe by name
        let recipe = await Recipe.findOne({
            name: { $regex: searchQuery, $options: 'i' }
        });

        // If recipe is not found, add it dynamically
        if (!recipe) {
            recipe = new Recipe({ name: searchQuery, isDefault: false });
            await recipe.save();
            console.log(`Recipe "${searchQuery}" added to the database.`);
        }

        // Return the found or newly added recipe
        return recipe;
    } catch (err) {
        console.error("Error in searching/adding recipes:", err.message);
        throw err;
    }
};

module.exports = { searchAndAddRecipe };
