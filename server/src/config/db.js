const mongoose = require("mongoose");

const connectDB = async () => {
const uri = process.env.MONGO_URI || process.env.MONGODB_URI;

if (!uri) {
throw new Error("Missing MONGO_URI in .env");
}

const connection = await mongoose.connect(uri);
console.log("MongoDB connected");
return connection;
};

module.exports = connectDB;
