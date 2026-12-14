const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");     

const userRoutes = require("./routes/user.route");
const taskRoutes = require("./routes/task.route");

const app = express();

// Middlewares
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Test Route
app.get("/", (req, res) => {
  res.send("Server is Running...");
});

// User Routes
app.use("/api/users", userRoutes);
app.use("/api/task", taskRoutes);

module.exports = app;