const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [1, 'Title cannot be empty'],
      maxlength: [150, 'Title cannot exceed 150 characters'],
    },
    description: {
      type: String,
      trim: true,
      default: '',
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    status: {
      type: String,
      enum: {
        values: ['Pending', 'In Progress', 'Completed'],
        message: 'Status must be Pending, In Progress or Completed',
      },
      default: 'Pending',
    },
    priority: {
      type: String,
      enum: {
        values: ['Low', 'Medium', 'High'],
        message: 'Priority must be Low, Medium or High',
      },
      default: 'Medium',
    },
    // Bonus: task categories
    category: {
      type: String,
      enum: {
        values: ['Personal', 'Work', 'Study', 'Other'],
        message: 'Category must be Personal, Work, Study or Other',
      },
      default: 'Other',
    },
    dueDate: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true } // adds createdAt and updatedAt automatically
);

taskSchema.index({ title: 'text' });

module.exports = mongoose.model('Task', taskSchema);
