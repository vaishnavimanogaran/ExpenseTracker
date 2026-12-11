const router = require('express').Router();
const Profile = require('../models/Profile');
const auth = require('../middleware/auth');

// GET /api/profile
router.get('/', auth, async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user.id });
    if (!profile) return res.status(404).json({ message: 'Profile not found' });
    const obj = profile.toObject();
    obj.categoryBudgets = Object.fromEntries(profile.categoryBudgets || []);
    res.json(obj);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST /api/profile  (create or update)
router.post('/', auth, async (req, res) => {
  try {
    const { currency, salary, budget, savingsPct, focus, categoryBudgets } = req.body;
    const profile = await Profile.findOneAndUpdate(
      { user: req.user.id },
      { currency, salary, budget, savingsPct, focus, categoryBudgets },
      { new: true, upsert: true, runValidators: true }
    );
    const obj = profile.toObject();
    obj.categoryBudgets = Object.fromEntries(profile.categoryBudgets || []);
    res.json(obj);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
