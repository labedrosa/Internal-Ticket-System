require("dotenv").config();
const connectDB = require("./config/db");
const User = require("./models/User");

const seedUsers = [
{
fullName: "Admin User",
email: "admin@test.com",
password: "123456",
role: "ADMIN",
},
{
fullName: "Agent IT",
email: "agent@test.com",
password: "123456",
role: "AGENT",
},
{
fullName: "Employee One",
email: "employee@test.com",
password: "123456",
role: "EMPLOYEE",
},
];

async function seed() {
try {
await connectDB();
await User.deleteMany(); 
await User.insertMany(seedUsers); 
console.log(" Users seeded successfully");
process.exit();
} catch (err) {
console.error(err);
process.exit(1);
}
}

seed();
