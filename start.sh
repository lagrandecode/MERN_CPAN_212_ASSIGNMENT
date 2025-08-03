#!/bin/bash

echo "🍳 Recipe Server App - CPAN 212 Assignment 2"
echo "=============================================="
echo ""

# Check if MongoDB is running
echo "Checking MongoDB connection..."
if ! curl -s http://localhost:27017 > /dev/null 2>&1; then
    echo "⚠️  Warning: MongoDB might not be running on localhost:27017"
    echo "   Please make sure MongoDB is installed and running"
    echo "   You can start MongoDB with: brew services start mongodb-community"
    echo ""
fi

echo "Installing dependencies..."
npm install

echo ""
echo "Starting Recipe Server on port 8001..."
echo "Server will be available at: http://localhost:8001"
echo ""
echo "API Endpoints:"
echo "  GET    http://localhost:8001/recipe     - Get all recipes"
echo "  POST   http://localhost:8001/recipe     - Create new recipe"
echo "  GET    http://localhost:8001/recipe/:id - Get recipe by ID"
echo "  PUT    http://localhost:8001/recipe/:id - Update recipe"
echo "  DELETE http://localhost:8001/recipe/:id - Delete recipe"
echo ""
echo "To test the API, run: node test_api.js"
echo ""

npm run dev 