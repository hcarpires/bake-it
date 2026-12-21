async function loadRecipes() {
    await fetch('/api/recipes')
        .then((result) => result.json())
        .then((resultJson) => {
            console.log('Recipe JSON', resultJson);
            const recipeContainer = document.getElementById('recipeContainer');
            recipeContainer.innerHTML = '';

            resultJson.forEach((recipe) => {
                const recipeCard = document.createElement('div');
                recipeCard.className = 'recipe-card';

                const recipeImage = document.createElement('img');
                recipeImage.src = recipe.strMealThumb;
                recipeImage.alt = recipe.strMeal;

                const recipeName = document.createElement('h3');
                recipeName.textContent = recipe.strMeal;

                const viewButton = document.createElement('button');
                viewButton.textContent = 'View Recipe';
                viewButton.onclick = function() {
                    viewRecipe(recipe.idMeal);
                };
                const saveButton = document.createElement('button');
                saveButton.textContent = 'Save Recipe';
                saveButton.onclick = function() {
                saveRecipe(recipe);
            };

                recipeCard.appendChild(recipeImage);
                recipeCard.appendChild(recipeName);
                recipeCard.appendChild(viewButton);
                recipeCard.appendChild(saveButton);
                recipeContainer.appendChild(recipeCard);
            });
        });
}
function searchRecipes() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const recipeCards = document.querySelectorAll('#recipeContainer .recipe-card');
    for (let i = 0; i < recipeCards.length; i++) {
        const recipeName = recipeCards[i].getElementsByTagName('h3')[0].textContent.toLowerCase();
        if (recipeName.includes(searchInput)) {
            recipeCards[i].style.display = '';
        } else {
            recipeCards[i].style.display = 'none';
        }
    }
}
async function viewRecipe(id) {
    await fetch(`/api/recipes/${id}`)
        .then((result) => result.json())
        .then((result) => {
            const detailsContainer = document.getElementById('recipeDetailsContainer');
            detailsContainer.innerHTML = '';

            const recipeTitle = document.createElement('h2');
            recipeTitle.textContent = result.strMeal;

            const recipeImage = document.createElement('img');
            recipeImage.src = result.strMealThumb;
            recipeImage.alt = result.strMeal;
            const ingredientsTitle = document.createElement('h3');
            ingredientsTitle.textContent = 'Ingredients:';

            const ingredientsList = document.createElement('ul');
            for (let i = 1; i <= 20; i++) {
                const ingredient = result[`strIngredient${i}`];
                const measure = result[`strMeasure${i}`];
                if (ingredient && ingredient.trim() !== '') {
                    const listItem = document.createElement('li');
                    listItem.textContent = `${measure} ${ingredient}`;
                    ingredientsList.appendChild(listItem);
                }
            }

            const instructionsTitle = document.createElement('h3');
            instructionsTitle.textContent = 'Instructions:';

            const instructionsText = document.createElement('p');
            instructionsText.textContent = result.strInstructions;
            instructionsText.style.whiteSpace = 'pre-wrap';
            detailsContainer.appendChild(recipeTitle);
            detailsContainer.appendChild(recipeImage);
            detailsContainer.appendChild(ingredientsTitle);
            detailsContainer.appendChild(ingredientsList);
            detailsContainer.appendChild(instructionsTitle);
            detailsContainer.appendChild(instructionsText);

            document.getElementById('recipeDetails').style.display = 'block';
            window.location.hash = '#recipeDetails';
        });
}
async function saveRecipe(recipe) {
    await fetch('/api/saved-recipes', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            recipe_id: recipe.idMeal,
            recipe_name: recipe.strMeal,
            recipe_image: recipe.strMealThumb
        })
    })
        .then((result) => {
            if (result.ok) {
            Swal.fire('Recipe saved!', 'Added to your saved recipes on ' + dayjs().format('MMMM D, YYYY'), 'success');
                loadSavedRecipes();
            } else {
            Swal.fire('Error!', 'Unable to save recipe.', 'error');
            }
        });
}
async function loadSavedRecipes() {
    await fetch('/api/saved-recipes')
        .then((result) => result.json())
        .then((resultJson) => {
            const savedContainer = document.getElementById('savedRecipeContainer');
            savedContainer.innerHTML = '';
            resultJson.forEach((recipe) => {
                const recipeCard = document.createElement('div');
                recipeCard.className = 'recipe-card';

                const recipeImage = document.createElement('img');
                recipeImage.src = recipe.recipe_image;
                recipeImage.alt = recipe.recipe_name;

                const recipeName = document.createElement('h3');
                recipeName.textContent = recipe.recipe_name;

                const status = document.createElement('p');

                if (recipe.completed) {
                    status.textContent = 'Completed';
                } else {
                    status.textContent = 'Not Completed';
                }

                const completeButton = document.createElement('button');
                if (recipe.completed) {
                    completeButton.textContent = 'Mark Incomplete';
                } else {
                    completeButton.textContent = 'Mark Completed';
                }
                completeButton.onclick = function() {
                    updateRecipe(recipe.recipe_id, !recipe.completed);
                };

                const deleteButton = document.createElement('button');
                deleteButton.textContent = 'Remove Recipe';

                deleteButton.onclick = function() {
                    deleteRecipe(recipe.recipe_id);
                };

                recipeCard.appendChild(recipeImage);
                recipeCard.appendChild(recipeName);
                recipeCard.appendChild(status);
                recipeCard.appendChild(completeButton);
                recipeCard.appendChild(deleteButton);
                savedContainer.appendChild(recipeCard);
            });
        });
}

async function updateRecipe(id, completed) {
    await fetch(`/api/saved-recipes/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            completed: completed
        })
    })
        .then((result) => {
            if (result.ok) {
                loadSavedRecipes();
            } else {
                alert('Unable to update recipe.');
            }
        });
}
async function deleteRecipe(id) {
    await fetch(`/api/saved-recipes/${id}`, {
        method: 'DELETE'
    })
        .then((result) => {
            if (result.ok) {
                loadSavedRecipes();
            } else {
                alert('Unable to remove recipe.');
            }
        });
}
window.onload = function () {
    loadRecipes();
    loadSavedRecipes();
    document.getElementById('searchInput').oninput = searchRecipes;
};