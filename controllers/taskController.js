const Task = require("../models/Task");

const getTasks = async (req, res) => {
  const tasks = await Task.find().sort({ createdAt: -1 });
  res.json(tasks);
};

const createTask = async (req, res) => {
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({
      message: "Title required",
    });
  }

  const task = await Task.create({
    title,
    description,
    user: req.user.id,
  });

  res.status(201).json(task);
};

const updateTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({
      message: "Task not found",
    });
  }

  task.title = req.body.title || task.title;
  task.description = req.body.description || task.description;
  task.status = req.body.status || task.status;
  task.progress = req.body.progress !== undefined ? req.body.progress : task.progress;

  if (task.progress === 100) {
    task.status = "Completed";
  } else if (task.progress < 100 && task.status === "Completed") {
    task.status = "Pending";
  }

  const updatedTask = await task.save();

  res.json(updatedTask);
};

const deleteTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({
      message: "Task not found",
    });
  }

  await task.deleteOne();

  res.json({
    message: "Task Deleted",
  });
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
};