const Task = require("../models/task.model");
const createTask = async (req, res) => {
  try {
const { title, description, status, priority, dueDate } = req.body;
 if (!title || !description || !dueDate) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }
 const task = await Task.create({
      title,
      description,
      status,
      priority,
      dueDate,
      user: req.user._id,
    });
res.status(201).json({
      success: true,
      message: "Task Created Successfully",
      task,
    });
 } catch (error) {
 res.status(500).json({
      success: false,
      message: error.message,
    });
   }
};
const getAllTasks = async (req, res) => {
  try {
const { search, status, priority } = req.query;
  
    let query = {
      user: req.user._id,
    };

    if (search) {
      query.$or = [
        {
          title: {
            $regex: search,
            $options: "i",
          },
        },
        {
          description: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    if (status && status !== "All") {
  query.status = status;
}

if (priority && priority !== "All") {
  query.priority = priority;
}

    const tasks = await Task.find(query).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      totalTasks: tasks.length,
      tasks,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

 const updateTask = async (req, res) => {
  try {

    const { title, description, status, priority, dueDate } = req.body;

    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task Not Found",
      });
    }

    task.title = title || task.title;
    task.description = description || task.description;
    task.status = status || task.status;
    task.priority = priority || task.priority;
    task.dueDate = dueDate || task.dueDate;

    await task.save();

    res.status(200).json({
      success: true,
      message: "Task Updated Successfully",
      task,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


 const deleteTask = async (req, res) => {
  try {

    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task Not Found",
      });
    }

    await task.deleteOne();

    res.status(200).json({
      success: true,
      message: "Task Deleted Successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const getDashboardStats = async (req, res) => {
  try {

    const totalTasks = await Task.countDocuments({
      user: req.user._id,
    });

    const pendingTasks = await Task.countDocuments({
      user: req.user._id,
      status: "Pending",
    });

    const completedTasks = await Task.countDocuments({
      user: req.user._id,
      status: "Completed",
    });

    const inProgressTasks = await Task.countDocuments({
  user: req.user._id,
  status: "In Progress",
});

    res.status(200).json({
      success: true,
     stats: {
  totalTasks,
  pendingTasks,
  inProgressTasks,
  completedTasks,
},
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  createTask,
  getAllTasks,
  updateTask,
  deleteTask,
   getDashboardStats,
};