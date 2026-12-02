const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true, trim: true },
  amount: { type: Number, required: true },
  category: { type: String, required: true },
  type: { type: String, enum: ['expense', 'income'], default: 'expense' },
  date: { type: String, required: true }, // stored as YYYY-MM-DD string to match frontend
}, { timestamps: true });

module.exports = mongoose.model('Expense', expenseSchema);
