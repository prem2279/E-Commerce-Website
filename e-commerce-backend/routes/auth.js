const express = require('express');
const jwt = require('jsonwebtoken');
const { check, validationResult } = require('express-validator');
const User = require('../models/User');
const router = express.Router();

// Register endpoint
router.post('/register', [
  check('name', 'Name is required').notEmpty(),
  check('email', 'Please include a valid email').isEmail(),
  check('password', 'Password must be 6 or more characters').isLength({ min: 6 })
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, email, password } = req.body;
  try {
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: 'User already exists' });

    user = new User({ name, email, password });
    await user.save();

    const payload = { userId: user.id };
    const token = jwt.sign(payload, 'your_jwt_secret', { expiresIn: '1h' });

    res.json({ token });
  } catch (error) {
    res.status(500).send('Server error');
  }
});

// Login endpoint
router.post('/login', [
  check('email', 'Please include a valid email').isEmail(),
  check('password', 'Password is required').exists()
], async (req, res) => {
  console.log("called in login");
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    console.log("caller in if errors");
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;
  try {
    console.log("called in login try starting");
    const user = await User.findOne({ email });
    console.log("called to check if user exists", user);
    if (!user || user.password !== password) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    const payload = { userId: user.id };
    console.log("payload generated", payload);
    const token = jwt.sign(payload, 'your_jwt_secret', { expiresIn: '1h' });
    console.log("token generated", token);
    res.json({ token });
    console.log("login completed");
  } catch (error) {
    res.status(500).send('Server error');
  }
  console.log("login function end");
});

module.exports = router;
