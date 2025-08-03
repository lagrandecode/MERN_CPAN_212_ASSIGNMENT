# Recipe Server App

A RESTful API server for managing recipes built with Express.js and MongoDB.

## Features

- Create, Read, Update, and Delete recipes
- MongoDB integration with Mongoose
- RESTful API endpoints
- Input validation
- CORS enabled for frontend integration

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Server

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will run on port 8001.

## API Endpoints

### Base URL: `http://localhost:8001/recipe`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/recipe` | Get all recipes |
| POST | `/recipe` | Create a new recipe |
| GET | `/recipe/:id` | Get recipe by ID |
| PUT | `/recipe/:id` | Update recipe by ID |
| DELETE | `/recipe/:id` | Delete recipe by ID |

## Recipe Schema

```json
{
  "name": "String (required)",
  "description": "String (required)",
  "difficulty": "String (Easy/Medium/Hard, default: Medium)",
  "ingredients": ["Array of strings (required)"],
  "steps": ["Array of strings (required)"]
}
```

## Example Usage

### Create a Recipe
```bash
curl -X POST http://localhost:8001/recipe \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Spaghetti Carbonara",
    "description": "Classic Italian pasta dish",
    "difficulty": "Medium",
    "ingredients": ["spaghetti", "eggs", "pecorino cheese", "guanciale", "black pepper"],
    "steps": [
      "Boil pasta in salted water",
      "Cook guanciale until crispy",
      "Mix eggs and cheese",
      "Combine all ingredients"
    ]
  }'
```

### Get All Recipes
```bash
curl http://localhost:8001/recipe
```

### Get Recipe by ID
```bash
curl http://localhost:8001/recipe/[RECIPE_ID]
```

### Update Recipe
```bash
curl -X PUT http://localhost:8001/recipe/[RECIPE_ID] \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Recipe Name",
    "description": "Updated description",
    "difficulty": "Easy",
    "ingredients": ["ingredient1", "ingredient2"],
    "steps": ["step1", "step2"]
  }'
```

### Delete Recipe
```bash
curl -X DELETE http://localhost:8001/recipe/[RECIPE_ID]
```

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `500` - Internal Server Error

## Project Structure

```
├── server.js              # Main server file
├── package.json           # Dependencies and scripts
├── models/
│   └── Recipe.js         # Recipe Mongoose model
├── routes/
│   └── recipes_router.js # Recipe routes
└── README.md             # This file
```

## Testing

You can test the API using tools like:
- Postman
- curl
- Thunder Client (VS Code extension)
- Any HTTP client

## Frontend Integration

This server is designed to work with the provided client application. Make sure the client is configured to connect to `http://localhost:8001`. 