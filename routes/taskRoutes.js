const express = require('express');
const Task = require('../models/task');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const router = express.Router();

// Assign task (Admin only)
router.post('/assign', authMiddleware, roleMiddleware('admin'), async (req, res) => {
  const { assignedTo, taskTitle, description, deadline } = req.body;
  const task = new Task({
    assignedTo,
    assignedBy: req.user.id,
    taskTitle,
    description,
    deadline
  });
  await task.save();
  res.json({ message: "Task assigned successfully" });
});

// View tasks assigned by Admin
router.get('/admin', authMiddleware, roleMiddleware('admin'), async (req, res) => {
  const tasks = await Task.find({ assignedBy: req.user.id }).populate('assignedTo', 'username');
  res.json(tasks);
});

// View tasks for logged-in User
router.get('/user', authMiddleware, roleMiddleware('user'), async (req, res) => {
  const tasks = await Task.find({ assignedTo: req.user.id });
  res.json(tasks);
});

module.exports = router;
