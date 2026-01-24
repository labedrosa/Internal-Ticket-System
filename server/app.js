const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const authRoutes = require("./src/routes/authRoutes");
const departmentRoutes = require("./src/routes/departmentRoutes");
const ticketRoutes = require("./src/routes/ticketRoutes");

const { notFound, errorHandler } = require("./src/middleware/errorHandler");

const app = express();

const allowedOrigins = [
"http://localhost:3000",
"http://localhost:3001",
"http://localhost:3002",
  "http://192.168.1.10:3002",

];

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin) return callback(null, true); 

    if (allowedOrigins.includes(origin)) return callback(null, true);

    return callback(null, false); 
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
};

app.use((req, res, next) => {
  console.log("ORIGIN:", req.headers.origin);
  console.log("METHOD:", req.method, req.path);
  next();
});


app.use(cors(corsOptions));


// app.options("/(.*)", cors(corsOptions));

app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
res.status(200).json({ ok: true, message: "Internal Ticket System API running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/departments", departmentRoutes);
app.use("/api/tickets", ticketRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
