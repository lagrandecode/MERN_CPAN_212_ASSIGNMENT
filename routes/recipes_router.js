const express = require('express');
const { ObjectId } = require('mongodb');
const router = express.Router();

// GET route to fetch all recipes
router.get('/', async (req, res) => {
  try {
    const db = req.app.locals.db;
    if (!db) {
      return res.status(500).json({ message: 'Database not connected' });
    }
    
    const recipes = await db.collection('food').find({}).toArray();
    res.json(recipes);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching recipes', error: error.message });
  }
});

// POST route to add a new recipe
router.post('/', async (req, res) => {
  try {
    const { name, description, difficulty, ingredients, steps } = req.body;
    
    // Validate required fields
    if (!name || !description || !ingredients || !steps) {
      return res.status(400).json({ 
        message: 'Missing required fields: name, description, ingredients, and steps are required' 
      });
    }

    // Validate arrays are not empty
    if (!Array.isArray(ingredients) || ingredients.length === 0) {
      return res.status(400).json({ message: 'At least one ingredient is required' });
    }

    if (!Array.isArray(steps) || steps.length === 0) {
      return res.status(400).json({ message: 'At least one step is required' });
    }

    const db = req.app.locals.db;
    if (!db) {
      return res.status(500).json({ message: 'Database not connected' });
    }

    const newRecipe = {
      name,
      description,
      difficulty: difficulty || 'Medium',
      ingredients,
      steps,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection('food').insertOne(newRecipe);
    const savedRecipe = { ...newRecipe, _id: result.insertedId };
    res.status(201).json(savedRecipe);
  } catch (error) {
    res.status(500).json({ message: 'Error creating recipe', error: error.message });
  }
});

// GET route to find recipe by ID
router.get('/:id', async (req, res) => {
  try {
    const db = req.app.locals.db;
    if (!db) {
      return res.status(500).json({ message: 'Database not connected' });
    }

    const recipe = await db.collection('food').findOne({ _id: new ObjectId(req.params.id) });
    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }
    res.json(recipe);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching recipe', error: error.message });
  }
});

// PUT route to update recipe by ID
router.put('/:id', async (req, res) => {
  try {
    const { name, description, difficulty, ingredients, steps } = req.body;
    
    // Validate required fields
    if (!name || !description || !ingredients || !steps) {
      return res.status(400).json({ 
        message: 'Missing required fields: name, description, ingredients, and steps are required' 
      });
    }

    // Validate arrays are not empty
    if (!Array.isArray(ingredients) || ingredients.length === 0) {
      return res.status(400).json({ message: 'At least one ingredient is required' });
    }

    if (!Array.isArray(steps) || steps.length === 0) {
      return res.status(400).json({ message: 'At least one step is required' });
    }

    const db = req.app.locals.db;
    if (!db) {
      return res.status(500).json({ message: 'Database not connected' });
    }

    const updateData = {
      name,
      description,
      difficulty: difficulty || 'Medium',
      ingredients,
      steps,
      updatedAt: new Date()
    };

    const result = await db.collection('food').findOneAndUpdate(
      { _id: new ObjectId(req.params.id) },
      { $set: updateData },
      { returnDocument: 'after' }
    );

    if (!result.value) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    res.json(result.value);
  } catch (error) {
    res.status(500).json({ message: 'Error updating recipe', error: error.message });
  }
});

// DELETE route to delete recipe by ID
router.delete('/:id', async (req, res) => {
  try {
    const db = req.app.locals.db;
    if (!db) {
      return res.status(500).json({ message: 'Database not connected' });
    }

    const deletedRecipe = await db.collection('food').findOneAndDelete({ _id: new ObjectId(req.params.id) });
    if (!deletedRecipe.value) {
      return res.status(404).json({ message: 'Recipe not found' });
    }
    res.json({ message: 'Recipe deleted successfully', deletedRecipe: deletedRecipe.value });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting recipe', error: error.message });
  }
});

module.exports = router; 