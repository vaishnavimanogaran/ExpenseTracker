const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  currency: { type: String, default: 'INR' },
  salary: { type: Number, default: 0 },
  budget: { type: Number, default: 0 },
  savingsPct: { type: Number, default: 20 },
  focus: { type: [String], default: [] },
  categoryBudgets: { type: Map, of: Number, default: {} },
}, { timestamps: true });

module.exports = mongoose.model('Profile', profileSchema);
