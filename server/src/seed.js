require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");

const User = require("./models/User");
const Department = require("./models/Department");

async function seed() {
  await connectDB(process.env.MONGO_URI);

  await User.deleteMany();
  await Department.deleteMany();

  const it = await Department.create({ name: "IT", code: "IT" });
  const hr = await Department.create({ name: "HR", code: "HR" });

  await User.create([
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
  ]);

  console.log("✅ Seed completed");
  process.exit();
}

seed();
