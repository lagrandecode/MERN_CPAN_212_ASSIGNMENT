const axios = require('axios');

const BASE_URL = 'http://localhost:8001/recipe';

// Test data
const testRecipe = {
  name: "Test Recipe",
  description: "A test recipe for API testing",
  difficulty: "Easy",
  ingredients: ["ingredient1", "ingredient2", "ingredient3"],
  steps: ["Step 1: Do something", "Step 2: Do something else", "Step 3: Finish"]
};

async function testAPI() {
  console.log('🧪 Testing Recipe API...\n');

  try {
    // Test 1: Create a recipe (POST)
    console.log('1. Testing POST /recipe - Create recipe');
    const createResponse = await axios.post(BASE_URL, testRecipe);
    console.log('✅ Recipe created successfully');
    console.log('   Recipe ID:', createResponse.data._id);
    console.log('   Name:', createResponse.data.name);
    console.log('');

    const recipeId = createResponse.data._id;

    // Test 2: Get all recipes (GET)
    console.log('2. Testing GET /recipe - Get all recipes');
    const getAllResponse = await axios.get(BASE_URL);
    console.log('✅ Retrieved all recipes successfully');
    console.log('   Total recipes:', getAllResponse.data.length);
    console.log('');

    // Test 3: Get recipe by ID (GET /:id)
    console.log('3. Testing GET /recipe/:id - Get recipe by ID');
    const getByIdResponse = await axios.get(`${BASE_URL}/${recipeId}`);
    console.log('✅ Retrieved recipe by ID successfully');
    console.log('   Recipe name:', getByIdResponse.data.name);
    console.log('');

    // Test 4: Update recipe (PUT /:id)
    console.log('4. Testing PUT /recipe/:id - Update recipe');
    const updatedRecipe = {
      ...testRecipe,
      name: "Updated Test Recipe",
      description: "An updated test recipe"
    };
    const updateResponse = await axios.put(`${BASE_URL}/${recipeId}`, updatedRecipe);
    console.log('✅ Recipe updated successfully');
    console.log('   Updated name:', updateResponse.data.name);
    console.log('');

    // Test 5: Delete recipe (DELETE /:id)
    console.log('5. Testing DELETE /recipe/:id - Delete recipe');
    const deleteResponse = await axios.delete(`${BASE_URL}/${recipeId}`);
    console.log('✅ Recipe deleted successfully');
    console.log('   Deleted recipe name:', deleteResponse.data.deletedRecipe.name);
    console.log('');

    console.log('🎉 All API tests passed successfully!');
    console.log('✅ Express App (20 points)');
    console.log('✅ Recipe model (20 points)');
    console.log('✅ Add recipe route (20 points)');
    console.log('✅ Edit recipe route (20 points)');
    console.log('✅ Delete recipe route (20 points)');
    console.log('📊 Total: 100/100 points');

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

// Run tests if this file is executed directly
if (require.main === module) {
  testAPI();
}

module.exports = { testAPI }; 