const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SECRET_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/', (req, res) => {
  res.sendFile('public/index.html', { root: __dirname });
});

app.get('/api/recipes', async (req, res) => {
  try {
   const response = await fetch('https://www.themealdb.com/api/json/v1/1/filter.php?c=Dessert');
    if (!response.ok) {
      throw new Error('Recipe API request failed');
    }


  const data = await response.json();
  res.json(data.meals || []);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'An error occurred when attempting to retrieve recipes' });
  }
});
app.get('/api/recipes/:id', async (req, res) => {
  try {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${encodeURIComponent(req.params.id)}`
);
if (!response.ok) {
      throw new Error('Recipe API request failed');
    }
    const data = await response.json();
    if (!data.meals || !data.meals.length) {
      return res.status(404).json({ message: 'Recipe not found' });
    }
    res.json(data.meals[0]);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'An error occurred when attempting to retrieve the recipe' });
  }
});
app.get('/api/saved-recipes', async (req, res) => {
  const { data, error } = await supabase.from('saved_recipes').select();
  if (error) {
    console.log(error);
    res.status(500).json({ message: 'An error occurred when attempting to retrieve saved recipes' });
  } else {
    res.json(data);
  }
});
app.post('/api/saved-recipes', async (req, res) => {
  const { recipe_id, recipe_name, recipe_image } = req.body;
  if (
    typeof recipe_id !== 'string' ||
    typeof recipe_name !== 'string' ||
    !recipe_id.trim() ||
    !recipe_name.trim()
  ) {
    return res.status(400).json({ message: 'Recipe ID and name are required and must be non-empty strings' });
  }
  
  const { data, error } = await supabase.from('saved_recipes').insert([
    {
      recipe_id: recipe_id,
      recipe_name: recipe_name,
      recipe_image: recipe_image,
      completed: false,
    },
  ]).select();
  
  if (error) {
    console.log(error);
    res.status(500).json({ message: 'An error occurred when attempting to save the recipe' });
  } else {
    res.status(201).json(data);
  }
});

app.patch('/api/saved-recipes/:id', async (req, res) => {
  if (typeof req.body.completed !== 'boolean') {
    return res.status(400).json({ message: 'Completed status must be true or false' });
  }
  const { data, error } = await supabase
    .from('saved_recipes')
    .update({ completed: req.body.completed })
    .eq('recipe_id', req.params.id)
    .select();
  if (error) {
    console.log(error);
    res.status(500).json({ message: 'An error occurred when attempting to update the recipe' });
  } else {
    res.json(data);
  }
});

app.delete('/api/saved-recipes/:id', async (req, res) => {
  const { error } = await supabase.from('saved_recipes').delete().eq('recipe_id', req.params.id);
  if (error) {
    console.log(error);
    res.status(500).json({ message: 'An error occurred when attempting to delete the recipe' });
  } else {
    res.json({ message: 'Recipe deleted successfully' });
  }
});
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
}     
module.exports = app;
