const { MongoClient, ServerApiVersion } = require('mongodb');

// Test with your current credentials
const uri = "mongodb+srv://seunogunmolufirst1:seunogunmolufirst1960Arsenal1@cluster0.97q8fdp.mongodb.net/Recipe?retryWrites=true&w=majority&appName=Cluster0";

async function testConnection() {
  console.log("🧪 Testing MongoDB Atlas connection...");
  
  const client = new MongoClient(uri, {
    serverApi: {
      version: ServerApiVersion.v1,
      strict: true,
      deprecationErrors: true,
    }
  });

  try {
    await client.connect();
    console.log("✅ Connected to MongoDB Atlas!");
    
    // Test the database
    const db = client.db("Recipe");
    console.log("✅ Database 'Recipe' accessible!");
    
    // Test the collection
    const collection = db.collection("food");
    console.log("✅ Collection 'food' accessible!");
    
    // Try to insert a test document
    const testDoc = {
      name: "Test Recipe",
      description: "Testing connection",
      difficulty: "Easy",
      ingredients: ["test ingredient"],
      steps: ["test step"],
      createdAt: new Date()
    };
    
    const result = await collection.insertOne(testDoc);
    console.log("✅ Successfully inserted test document!");
    console.log("Document ID:", result.insertedId);
    
    // Clean up - delete the test document
    await collection.deleteOne({ _id: result.insertedId });
    console.log("✅ Test document cleaned up!");
    
    console.log("\n🎉 CONNECTION SUCCESSFUL! Your server should work now.");
    
  } catch (error) {
    console.error("❌ Connection failed:", error.message);
    console.log("\n💡 Try these solutions:");
    console.log("1. Check your MongoDB Atlas credentials");
    console.log("2. Create a new database user in Atlas");
    console.log("3. Ensure your IP is whitelisted");
  } finally {
    await client.close();
  }
}

testConnection(); 