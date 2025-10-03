const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');
const router = express.Router();

// GET Profile endpoint (fetch user details)
router.get('/profile', auth, async (req, res) => {
  try {
    // Find user by ID and exclude the password field from the response
    console.log(req.user,"fde")
    const user = await User.findById(req.user).select('-password');
    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
});

// PUT Profile endpoint (update user details)
router.put('/profile', auth, async (req, res) => {
  const { name, email } = req.body;

  // Simple validation
  if (!name || !email) {
    return res.status(400).json({ msg: 'Please provide both name and email' });
  }

  try {
    // Find the user and update their profile information
    const user = await User.findById(req.user);

    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }

    // Update fields if changed
    user.name = name || user.name;
    user.email = email || user.email;

    // Save the updated user
    await user.save();

    // Send the updated user data (excluding password)
    res.json({ name: user.name, email: user.email });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
});

module.exports = router;
