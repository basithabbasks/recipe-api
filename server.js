const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

app.use(express.json());

const dataFilePath = path.join(__dirname, 'data', 'recipes.json');

// Helper function to read recipes from file
function readRecipes() {
  try {
    const data = fs.readFileSync(dataFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

// Helper function to write recipes to file
function writeRecipes(recipes) {
  fs.writeFileSync(dataFilePath, JSON.stringify(recipes, null, 2));
}

app.post('/api/recipes', (req, res) => {
  const { title, ingredients, instructions, cookTime, difficulty } = req.body;

  // Validate required fields
  if (!title || !ingredients || !instructions) {
    return res.status(400).json({ error: 'Title, ingredients, and instructions are required.' });
  }

  // Create new recipe object
  const newRecipe = {
    id: Date.now(),
    title,
    ingredients,
    instructions,
    cookTime: cookTime || '',
    difficulty: difficulty || 'medium',
  };

  // Read existing recipes, add new one, and save
  const recipes = readRecipes();
  recipes.push(newRecipe);
  writeRecipes(recipes);

  res.status(201).json(newRecipe);
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});