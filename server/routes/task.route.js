const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");

const {
  createTask,
  getAllTasks,
   updateTask,
  deleteTask,
   getDashboardStats,
} = require("../controllers/task.controller");

router.post("/create-task", authMiddleware, createTask);
router.get("/get-all-task", authMiddleware, getAllTasks);
router.get("/dashboard-stats", authMiddleware, getDashboardStats);

router.put("/update-task/:id", authMiddleware, updateTask);
router.delete("/delete-task/:id", authMiddleware, deleteTask);
module.exports = router;

