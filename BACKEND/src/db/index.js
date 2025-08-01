import mongoose from "mongoose";
import { DB_NAME } from "../../constant.js";

const connectDB = async () => {
  try {
    console.log("Attempting to connect to MongoDB...");
    console.log("MongoDB URI:", process.env.MONGODB_URI?.replace(/\/\/[^:]*:[^@]*@/, '//***:***@')); // Hide credentials in logs
    
    // Use the full URI from env if it contains database name, otherwise append DB_NAME
    const mongoURI = process.env.MONGODB_URI.includes('URLshortner') 
      ? process.env.MONGODB_URI 
      : `${process.env.MONGODB_URI}/${DB_NAME}`;
    
    // Set mongoose options
    mongoose.set('bufferCommands', false);
    
    const connectionInstance = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 15000, // Increased timeout
      socketTimeoutMS: 45000,
      connectTimeoutMS: 15000,
      maxPoolSize: 10,
      minPoolSize: 5,
      family: 4, // Force IPv4
    });
    
    console.log(`\n✅ MongoDB connected successfully!`);
    console.log(`📍 DB HOST: ${connectionInstance.connection.host}`);
    console.log(`🗄️  Database: ${connectionInstance.connection.name}`);
    
    // Handle connection events
    mongoose.connection.on('error', (err) => {
      console.log('MongoDB connection error:', err);
    });
    
    mongoose.connection.on('disconnected', () => {
      console.log('MongoDB disconnected');
    });
    
  } catch (error) {
    console.log("\n❌ MONGODB connection failed!");
    console.log("Error:", error.message);
    
    // Specific error handling
    if (error.message.includes('EREFUSED') || error.message.includes('querySrv')) {
      console.log("\n🔧 DNS Resolution Issue Detected:");
      console.log("1. Try changing your DNS servers to 8.8.8.8 and 8.8.4.4 (Google DNS)");
      console.log("2. Or try 1.1.1.1 and 1.0.0.1 (Cloudflare DNS)");
      console.log("3. Check your firewall/antivirus settings");
      console.log("4. Try connecting from a different network (mobile hotspot)");
      console.log("5. Use the alternative connection string in .env file");
    } else if (error.message.includes('authentication')) {
      console.log("\n🔐 Authentication Issue:");
      console.log("1. Check your MongoDB username and password");
      console.log("2. Verify your database user has proper permissions");
    } else if (error.message.includes('timeout')) {
      console.log("\n⏱️ Timeout Issue:");
      console.log("1. Check your internet connection");
      console.log("2. Verify MongoDB Atlas cluster is running");
      console.log("3. Check if your IP is whitelisted in MongoDB Atlas");
    }
    
    console.log("\n📝 General troubleshooting:");
    console.log("- Ensure your MongoDB Atlas cluster is running");
    console.log("- Check Network Access settings in MongoDB Atlas");
    console.log("- Verify your connection string is correct");
    
    process.exit(1);
  }
};

export default connectDB;