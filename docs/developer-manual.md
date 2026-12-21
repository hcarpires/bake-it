# Developer Manual

## Installation

1. Clone the GitHub repository.
2. Run `npm install` in the terminal to install the dependencies.
3. Create a `.env` file in the main project folder and add your `SUPABASE_URL` and `SUPABASE_SECRET_KEY`.
4. Create a table in Supabase called `saved_recipes` with the following columns:
   - id
   - recipe_id
   - recipe_name
   - recipe_image
   - completed
5. Make sure the Supabase service role has permission to access and make changes to the table.

## Running the Application

To run the application locally, open the terminal and run `node --experimental-websocket index.js`.

Once the server is running, go to `http://localhost:3000` in your browser.

The application can also be accessed through the Vercel link provided in the README.

## Testing the Application

There are currently no automated tests for this application. I tested the functionality manually through the browser.

To test the application:

1. Open the website and make sure all three pages work.
2. Search for a dessert using the search bar.
3. Click View Recipe to see the ingredients and instructions.
4. Save a recipe and check if it appears under My Saved Recipes.
5. Mark a recipe as completed or incomplete.
6. Refresh the page to make sure the changes were saved.
7. Remove a recipe from My Saved Recipes.

## API Endpoints

- GET `/api/recipes` - Gets dessert recipes from TheMealDB API.
- GET `/api/recipes/:id` - Gets the ingredients and instructions for a specific recipe.
- GET `/api/saved-recipes` - Gets saved recipes from Supabase.
- POST `/api/saved-recipes` - Adds a recipe to the database.
- PATCH `/api/saved-recipes/:id` - Changes whether a recipe is completed or not.
- DELETE `/api/saved-recipes/:id` - Removes a saved recipe from the database.

## Known Limitations

- The number of recipes available depends on TheMealDB API.
- There are no individual user accounts, so saved recipes are shared between users.
- The website was mainly designed for desktop browsers and may not look the same on mobile devices.
- An internet connection is needed to access and save recipes.

## Future Development

In the future, I would like to add user accounts so that users can have their own collection of saved recipes. I would also like to add more recipe categories, improve the layout for mobile devices, and prevent users from saving the same recipe multiple times. Another improvement would be adding automated tests to make sure the application continues to work as new features are added.
