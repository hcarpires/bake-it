# Bake It!

Bake It! is a web application that allows users to discover dessert recipes, view ingredients and instructions, save their favorite recipes, and track their baking progress.

## Target Browsers

Bake It! is designed for desktop browsers like Google Chrome, Safari, Microsoft Edge, etc. It can also be used on a mobile device that has those browsers! Having a smooth layout with less bugs on mobile is a future improvement.

## Technologies Used

- HTML, CSS, and JavaScript
- Node.js and Express
- Supabase
- TheMealDB API
- SweetAlert
- Day.js

## Live Application

https://bake-it-inst377final.vercel.app/

## Documentation

[Developer Manual](docs/developer-manual.md)

# Developer Manual

### Installation

1. Clone the GitHub repository.
2. Run `npm install`.
3. Create a `.env` file containing `SUPABASE_URL` and `SUPABASE_SECRET_KEY`.
4. Configure a Supabase table named `saved_recipes` with id, recipe_id, recipe_name, recipe_image, and completed columns.
5. Make sure the Supabase service role has permission to read, add, update, and delete recipes.

### Running the Application

Run `node --experimental-websocket index.js` and navigate to `http://localhost:3000`.

### Testing the Application

No automated tests have been done.
The application can be tested manually by following these steps:

1. Open the application in a web browser.
2. Verify that all three navigation pages work.
3. Search for a dessert recipe.
4. View the ingredients and instructions.
5. Save a recipe and verify that it appears in Saved Recipes.
6. Mark the recipe as completed.
7. Refresh the page and verify that the completion status remains.
8. Remove the recipe and verify that it is no longer displayed.

### API Endpoints

- GET `/api/recipes` — Gives dessert recipes.
- GET `/api/recipes/:id` — Gives individual recipe details.
- GET `/api/saved-recipes` — Gives saved recipes.
- POST `/api/saved-recipes` — Saves a recipe.
- PATCH `/api/saved-recipes/:id` — Updates completion status.
- DELETE `/api/saved-recipes/:id` — Removes a saved recipe.

### Known Limitations

The available desserts depend on TheMealDB API. Saved recipes are shared because individual user accounts have not been implemented.

### Future Development

Future improvements include user authentication (like signing in and creating your own account), additional recipe categories, personalized recipe collections, and improved mobile responsiveness.
