const express = require('express');
const { MongoClient, ServerApiVersion } = require('mongodb');
const cors = require('cors');
const recipesRouter = require('./routes/recipes_router');

const app = express();
const PORT = 8001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection - Try Atlas first, fallback to local
const password = encodeURIComponent("08078011943");
const atlasUri = `mongodb+srv://seunogunmolufirst1:${password}@cluster0.97q8fdp.mongodb.net/Recipe?retryWrites=true&w=majority&appName=Cluster0`;
const localUri = "mongodb://localhost:27017/Recipe";

// Create MongoClient objects
const atlasClient = new MongoClient(atlasUri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

const localClient = new MongoClient(localUri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

// Global variable to store the database connection
let db;
let client;

async function connectToMongoDB() {
  try {
    console.log("🔄 Trying MongoDB Atlas connection...");
    
    // Try Atlas first
    await atlasClient.connect();
    await atlasClient.db("admin").command({ ping: 1 });
    console.log("✅ Successfully connected to MongoDB Atlas!");
    
    client = atlasClient;
    db = client.db("Recipe");
    console.log("✅ Database 'Recipe' ready for use");
    
  } catch (atlasError) {
    console.log("❌ Atlas connection failed, trying local MongoDB...");
    console.log("Atlas error:", atlasError.message);
    
    try {
      await localClient.connect();
      await localClient.db("admin").command({ ping: 1 });
      console.log("✅ Successfully connected to local MongoDB!");
      
      client = localClient;
      db = client.db("Recipe");
      console.log("✅ Database 'Recipe' ready for use");
      
    } catch (localError) {
      console.error("❌ Both Atlas and local MongoDB connections failed");
      console.error("Local error:", localError.message);
      console.log("💡 Please ensure MongoDB is running locally or Atlas credentials are correct");
      return;
    }
  }
  
  // Make db available globally
  app.locals.db = db;
}

connectToMongoDB();

// Routes
app.use('/recipe', recipesRouter);

// Basic route for testing
app.get('/', (req, res) => {
  res.json({ message: 'Recipe Server is running!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
}); 