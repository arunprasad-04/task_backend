const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  assignedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  taskTitle: { type: String, required: true },
  description: String,
  deadline: Date,
  status: { type: String, default: 'pending' }
});

module.exports = mongoose.model('Task', TaskSchema);
