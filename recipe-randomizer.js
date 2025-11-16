document.addEventListener('DOMContentLoaded', () => {
    const apiKeys = ['8c81cbdb23ae49a29bd6c7d88743f654']; //2a41d03c7c6e4eaebe87b1bd34b3f037    8c81cbdb23ae49a29bd6c7d88743f654
    let currentApiKeyIndex = 0;
    const youTubeApiKey = 'AIzaSyA7v6kgMM2aLBVIntswWs3YvuEydFN6EJI';

    const getApiKey = () => {
        return apiKeys[currentApiKeyIndex];
    };  

    const switchApiKey = () => {
        currentApiKeyIndex = (currentApiKeyIndex + 1) % apiKeys.length;
    };

    const fetchWithRetry = async (url) => {
        for (let i = 0; i < apiKeys.length; i++) {
            const response = await fetch(url.replace('API_KEY', getApiKey())); 
            if (response.ok) {
                return response.json();
            } else if (response.status === 402) {
                switchApiKey();
                continue;
            } else {
                throw new Error(`Request failed with status ${response.status}`);
            }
        }
        throw new Error('All API keys have reached their rate limits');
    };

    const randomRecipeUrl = `https://api.spoonacular.com/recipes/random?apiKey=API_KEY&number=12`; 
    const ingredientSearchUrl = `https://api.spoonacular.com/food/ingredients/search?apiKey=API_KEY`;
    const recipeSearchUrl = `https://api.spoonacular.com/recipes/complexSearch?apiKey=API_KEY&includeIngredients=`;

    const allIngredients = [
        'Tomato', 'Onion', 'Garlic', 'Beef', 'Potato', 'Carrot', 'Spinach', 'Pepper', 'Cheese',
        'Lettuce', 'Mushroom', 'Cucumber', 'Apple', 'Banana', 'Pasta', 'Rice', 'Egg', 'Milk', 'Bread'
    ];
    const numberOfDefaultIngredients = 12;

    const getRandomElements = (array, number) => {
        const shuffled = array.slice(0);
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled.slice(0, number);
    };

    const getRandomIngredients = () => getRandomElements(allIngredients, numberOfDefaultIngredients);

    const getRandomRecipeButton = document.getElementById('get-random-recipe');
    const recipeDisplay = document.getElementById('recipe-display');
    const searchResults = document.getElementById('search-results');
    const ingredientForm = document.getElementById('ingredient-form');
    const ingredientInput = document.getElementById('ingredient-input');
    const ingredientList = document.getElementById('ingredient-list');
    const recipeDetails = document.getElementById('recipe-details');
    const detailsTitle = document.getElementById('details-title');
    const detailsImage = document.getElementById('details-image');
    const detailsIngredients = document.getElementById('details-ingredients');
    const detailsInstructions = document.getElementById('details-instructions');
    const detailsVideo = document.getElementById('details-video');

    // Save Favorite Recipe
    const saveFavoriteRecipe = (recipe) => {
        let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        favorites.push(recipe);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        // alert(`${recipe.title} has been added to favorites!`);
    };

    // Remove Favorite Recipe
    
    const removeFavoriteRecipe = (recipeId) => {
        let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        favorites = favorites.filter(recipe => recipe.id !== recipeId);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        
        // If there are no favorites left, clear the results and show a message
        if (favorites.length === 0) {
            searchResults.innerHTML = ''; // Clear the results
            
        } else {
            fetchAndDisplayFavoriteRecipes(); // Update the displayed favorite recipes
        }
    };

    // Fetch and Display Favorite Recipes
    const fetchAndDisplayFavoriteRecipes = () => {
        const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        if (favorites.length === 0) {
            alert('No favorite recipes saved.');
        } else {
            searchResults.innerHTML = ''; // Clear existing results
            favorites.forEach(recipe => {
                const recipeElement = document.createElement('div');
                recipeElement.classList.add('recipe');

                const recipeImage = document.createElement('img');
                recipeImage.src = recipe.image;

                const recipeTitle = document.createElement('h3');
                recipeTitle.textContent = recipe.title;

                // Create "Remove from Favorites" button
                const removeButton = document.createElement('button');
                removeButton.textContent = 'Remove from Favorites';
                removeButton.addEventListener('click', () => removeFavoriteRecipe(recipe.id));

                recipeElement.appendChild(recipeImage);
                recipeElement.appendChild(recipeTitle);
                recipeElement.appendChild(removeButton); // Add the remove button

                // Reuse the displayRecipeDetails function to view favorite details
                recipeElement.addEventListener('click', () => displayRecipeDetails(recipe));

                searchResults.appendChild(recipeElement);
            });
        }
    };

    // Create a Favorite Button
    const createFavoriteButton = (recipe) => {
        const favoriteButton = document.createElement('button');
        favoriteButton.textContent = 'Save to Favorites';
        favoriteButton.addEventListener('click', () => saveFavoriteRecipe(recipe));
        return favoriteButton;
    };

    const fetchAndDisplayRandomRecipes = async () => {
        try {
            const data = await fetchWithRetry(randomRecipeUrl);
            console.log('Random Recipes Data:', data);
            recipeDisplay.innerHTML = ''; 

            data.recipes.forEach(recipe => {
                const recipeElement = document.createElement('div');
                recipeElement.classList.add('recipe');

                const recipeImage = document.createElement('img');
                recipeImage.src = recipe.image;

                const recipeTitle = document.createElement('h3');
                recipeTitle.textContent = recipe.title;

                const favoriteButton = createFavoriteButton(recipe); // Add Favorite Button

                recipeElement.appendChild(recipeImage);
                recipeElement.appendChild(recipeTitle);
                recipeElement.appendChild(favoriteButton); // Append favorite button to recipe

                recipeElement.addEventListener('click', () => displayRecipeDetails(recipe));

                recipeDisplay.appendChild(recipeElement);
            });
        } catch (error) {
            console.error('Error fetching random recipes:', error);
        }
    };

    const displayRecipeDetails = async (recipe) => {
        try {
            const data = await fetchWithRetry(`https://api.spoonacular.com/recipes/${recipe.id}/information?apiKey=API_KEY`);
            console.log('Recipe Details Data:', data);
            detailsTitle.textContent = data.title;
            detailsImage.src = data.image;
            detailsIngredients.innerHTML = '';
            data.extendedIngredients.forEach(ingredient => {
                const ingredientItem = document.createElement('li');
                ingredientItem.textContent = `${ingredient.amount} ${ingredient.unit} ${ingredient.name}`;
                detailsIngredients.appendChild(ingredientItem);
            });
            detailsInstructions.innerHTML = '';
            data.analyzedInstructions[0].steps.forEach(step => {
                const instructionItem = document.createElement('li');
                instructionItem.textContent = step.step;
                detailsInstructions.appendChild(instructionItem);
            });

            fetchAndDisplayVideo(data.title);

            recipeDetails.style.display = 'block';
        } catch (error) {
            console.error('Error fetching recipe details:', error);
        }
    };

    const fetchAndDisplayVideo = async (recipeTitle) => {
        try {
            const response = await fetch(
                `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=6&order=viewCount&q=${encodeURIComponent(recipeTitle)}&key=${youTubeApiKey}`
            );
            const data = await response.json();
            
            if (data.items.length > 0) {
                const videoContainer = document.getElementById('video-container');
                videoContainer.innerHTML = ''; // Clear any previous videos
                
                data.items.forEach(item => {
                    if (item.id.videoId) {
                        const videoId = item.id.videoId;
                        const videoIframe = document.createElement('iframe');
                        videoIframe.src = `https://www.youtube.com/embed/${videoId}`;
                        videoIframe.width = '300'; // You can adjust the size
                        videoIframe.height = '200'; // Adjust as needed
                        videoIframe.frameBorder = '0';
                        videoIframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
                        videoIframe.allowFullscreen = true;
                        
                        videoContainer.appendChild(videoIframe);
                    }
                });
                
                videoContainer.style.display = 'block'; // Show the video section
            } else {
                videoContainer.style.display = 'none'; // Hide if no videos
            }
        } catch (error) {
            console.error('Error fetching videos:', error);
            document.getElementById('video-container').style.display = 'none';
        }
    };

    fetchAndDisplayRandomRecipes();

    getRandomRecipeButton.addEventListener('click', fetchAndDisplayRandomRecipes);

    const fetchAndDisplayCommonIngredients = async () => {
        ingredientList.innerHTML = '';
        const ingredients = getRandomIngredients();

        for (const ingredient of ingredients) {
            try {
                const data = await fetchWithRetry(`${ingredientSearchUrl}&query=${ingredient}`);
                if (data.results.length > 0) {
                    const ingredientData = data.results[0];

                    const ingredientElement = document.createElement('div');
                    ingredientElement.classList.add('ingredient');

                    const ingredientImage = document.createElement('img');
                    ingredientImage.src = `https://spoonacular.com/cdn/ingredients_100x100/${ingredientData.image}`;

                    const ingredientName = document.createElement('p');
                    ingredientName.textContent = ingredientData.name;

                    ingredientElement.appendChild(ingredientImage);
                    ingredientElement.appendChild(ingredientName);

                    ingredientElement.addEventListener('click', () => fetchAndDisplayRecipesWithIngredient(ingredientData.name));

                    ingredientList.appendChild(ingredientElement);
                }
            } catch (error) {
                console.error('Error fetching ingredient:', error);
            }
        }
    };

    const fetchAndDisplayRecipesWithIngredient = async (ingredient) => {
        try {
            const data = await fetchWithRetry(`${recipeSearchUrl}${ingredient}`);
            console.log('Recipe Search Data:', data);

            searchResults.innerHTML = ''; 

            data.results.forEach(recipe => {
                const recipeElement = document.createElement('div');
                recipeElement.classList.add('recipe');

                const recipeImage = document.createElement('img');
                recipeImage.src = recipe.image;

                const recipeTitle = document.createElement('h3');
                recipeTitle.textContent = recipe.title;

                const favoriteButton = createFavoriteButton(recipe); // Add Favorite Button

                recipeElement.appendChild(recipeImage);
                recipeElement.appendChild(recipeTitle);
                recipeElement.appendChild(favoriteButton); // Append favorite button

                recipeElement.addEventListener('click', () => displayRecipeDetails(recipe));

                searchResults.appendChild(recipeElement);
            });
        } catch (error) {
            console.error('Error fetching recipes:', error);
        }
    };

    ingredientForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const ingredient = ingredientInput.value.trim();
        if (ingredient !== '') {
            fetchAndDisplayRecipesWithIngredient(ingredient);
            ingredientInput.value = '';
        }
    });

    fetchAndDisplayCommonIngredients();

    document.getElementById('view-favorites').addEventListener('click', fetchAndDisplayFavoriteRecipes);

    document.getElementById('logout').addEventListener('click', function() {
        window.location.href = "/#";  // Adjust the path to your sign up page
    });
    
});

