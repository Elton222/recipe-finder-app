// --- 1. IDENTIFY HTML ELEMENTS ---
const searchBtn = document.getElementById('search-btn');
const recipeInput = document.getElementById('recipe-input');
const recipeList = document.getElementById('recipe-list');

// The base URL for the API we will use (TheMealDB)
const API_BASE_URL = 'https://www.themealdb.com/api/json/v1/1/filter.php?i=';


// --- 2. ADD EVENT LISTENER ---
searchBtn.addEventListener('click', () => {
    const ingredient = recipeInput.value.trim(); // Get the text and remove white space
    if (ingredient) {
        fetchRecipes(ingredient);
    } else {
        alert("Please enter an ingredient to search for recipes!");
    }
});


// --- 3. ASYNCHRONOUS DATA FETCHING FUNCTION ---
async function fetchRecipes(ingredient) {
    // 1. Clear previous results and show loading
    recipeList.innerHTML = '<h2>Loading recipes...</h2>';

    // 2. Construct the full API URL
    const url = `${API_BASE_URL}${ingredient}`;
    
    // 3. Use try/catch for error handling
    try {
        // 'await' pauses execution until the promise resolves (data is received)
        const response = await fetch(url); 
        const data = await response.json(); // Convert the response into a JavaScript object

        // 4. Check if we received any recipes
        if (data.meals) {
            displayRecipes(data.meals); // Call the function to render the results
        } else {
            // No recipes found
            recipeList.innerHTML = `<h2>No recipes found for "${ingredient}". Try something else!</h2>`;
        }

    } catch (error) {
        // 5. Handle any network or parsing errors
        console.error('Error fetching data:', error);
        recipeList.innerHTML = `<h2>An error occurred while fetching data. Please try again.</h2>`;
    }
}


// --- 4. DISPLAY RECIPES (DOM MANIPULATION) ---
function displayRecipes(meals) {
    // Clear the loading message/previous content
    recipeList.innerHTML = ''; 

    // Loop through the array of meals we received
    meals.forEach(meal => {
        // Create a new div element for the recipe card
        const card = document.createElement('div');
        card.classList.add('recipe-card');

        // Populate the card's inner HTML with data from the API
        card.innerHTML = `
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            <h3>${meal.strMeal}</h3>
            <p>A delicious recipe idea! Click below for details.</p>
            <a href="https://www.themealdb.com/meal/${meal.idMeal}" target="_blank" class="view-btn">
                View Recipe
            </a>
        `;
        
        // Append the new card to the recipe-list container in the HTML
        recipeList.appendChild(card);
    });
}