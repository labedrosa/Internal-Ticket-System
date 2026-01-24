require("dotenv").config();

const app = require("./app");
const connectDB = require("./src/config/db");
const User = require("./src/models/User");
const Department = require("./src/models/Department");

const PORT = process.env.PORT || 5000;

async function ensureSeedUsers() {
const count = await User.countDocuments();

if (count === 0) {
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
console.log(" Seed users created");
}
}

async function ensureSeedDepartments() {
const count = await Department.countDocuments();

if (count === 0) {
await Department.create([
{
name: "Information Technology",
code: "IT",
types: [
{ name: "Hardware Issue" },
{ name: "Software Issue" },
{ name: "Network Problem" },
{ name: "Email Issue" },
],
},
{
name: "Human Resources",
code: "HR",
types: [
{ name: "Leave Request" },
{ name: "Payroll Issue" },
{ name: "Benefits Question" },
],
},
{
name: "Finance",
code: "FIN",
types: [
{ name: "Expense Report" },
{ name: "Invoice Question" },
{ name: "Budget Request" },
],
},
{
name: "Facilities",
code: "FAC",
types: [
{ name: "Maintenance Request" },
{ name: "Office Supplies" },
{ name: "Access Card" },
],
},
]);
console.log(" Seed departments created");
}
}

connectDB()
.then(async () => {
await ensureSeedUsers();
await ensureSeedDepartments();

app.listen(PORT, () => {
console.log(` Server running on http://localhost:${PORT}`);
});
})
.catch((err) => {
console.error(" Failed to connect to DB", err);
process.exit(1);
});
    