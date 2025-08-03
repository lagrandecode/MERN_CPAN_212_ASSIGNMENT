const { MongoClient, ServerApiVersion } = require('mongodb');

// Test different connection strings
const connectionStrings = [
  // Try with your current credentials
  "mongodb+srv://seunogunmolufirst1:seunogunmolufirst1960Arsenal1@cluster0.97q8fdp.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0",
  
  // Try with URL encoded password
  "mongodb+srv://seunogunmolufirst1:" + encodeURIComponent("seunogunmolufirst1960Arsenal1") + "@cluster0.97q8fdp.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0",
  
  // Try without appName
  "mongodb+srv://seunogunmolufirst1:seunogunmolufirst1960Arsenal1@cluster0.97q8fdp.mongodb.net/?retryWrites=true&w=majority"
];

async function testConnection(uri, index) {
  console.log(`\n🧪 Testing Connection ${index + 1}:`);
  console.log(`URI: ${uri.substring(0, 50)}...`);
  
  const client = new MongoClient(uri, {
    serverApi: {
      version: ServerApiVersion.v1,
      strict: true,
      deprecationErrors: true,
    }
  });

  try {
    await client.connect();
    await client.db("admin").command({ ping: 1 });
    console.log("✅ SUCCESS! This connection string works!");
    console.log("✅ You can use this in your server.js");
    return true;
  } catch (error) {
    console.log("❌ Failed:", error.message);
    return false;
  } finally {
    await client.close();
  }
}

async function testAllConnections() {
  console.log("🔍 Testing MongoDB Atlas Connections...\n");
  
  for (let i = 0; i < connectionStrings.length; i++) {
    const success = await testConnection(connectionStrings[i], i);
    if (success) {
      console.log("\n🎉 Found working connection! Use this in your server.js");
      console.log("Connection string:", connectionStrings[i]);
      break;
    }
  }
  
  console.log("\n💡 If all connections fail:");
  console.log("1. Check your MongoDB Atlas dashboard");
  console.log("2. Verify your database user credentials");
  console.log("3. Ensure your IP is whitelisted");
  console.log("4. Try creating a new database user");
}

testAllConnections(); 