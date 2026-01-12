const express = require("express");
const tasks = require("../data/tasks");

const router = express.Router();

/**
 * CREATE TASK
 */
router.post("/", (req, res) => {
  const { title, description, priority, dueDate } = req.body;

  const newTask = {
    _id: Date.now().toString(), // IMPORTANT (frontend expects _id)
    title,
    description,
    priority,
    dueDate,
    completed: false,
    createdAt: new Date()
  };

  tasks.unshift(newTask);
  res.status(201).json(newTask);
});

/**
 * GET ALL TASKS
 */
router.get("/", (req, res) => {
  res.json(tasks); // ALWAYS ARRAY
});

/**
 * UPDATE TASK
 */
router.put("/:id", (req, res) => {
  const index = tasks.findIndex(t => t._id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  tasks[index] = { ...tasks[index], ...req.body };
  res.json(tasks[index]);
});

/**
 * DELETE TASK
 */
router.delete("/:id", (req, res) => {
  const index = tasks.findIndex(t => t._id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  tasks.splice(index, 1);
  res.json({ message: "Task deleted" });
});

/**
 * GET SINGLE TASK BY ID
 */
router.get("/:id", (req, res) => {
  const task = tasks.find(t => t._id === req.params.id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json(task);
});

/**
 * GET ALL TASKS (with optional status filter)
 * ?status=pending | completed
 */
router.get("/", (req, res) => {
  const { status } = req.query;

  let result = tasks;

  if (status === "pending") {
    result = tasks.filter(t => !t.completed);
  }

  if (status === "completed") {
    result = tasks.filter(t => t.completed);
  }

  res.json(result);
});


module.exports = router;
