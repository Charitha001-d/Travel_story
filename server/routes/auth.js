const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user');
const router = express.Router();

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'User already exists' });
    
    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    // Create user
    const user = new User({ name, email, password: hashedPassword });
    await user.save();
    
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Find user
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    
    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });
    
    // Create JWT token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
    
    res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get saved destinations for user
router.get('/:id/saved', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate('savedDestinations');
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    res.json({ savedDestinations: user.savedDestinations });
  } catch (error) {
    console.error('Error fetching saved destinations:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// ADD TO FAVORITES
router.post('/:id/favorites', async (req, res) => {
  try {
    const { destinationId } = req.body;
    const userId = req.params.id;
    
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    // Check if already saved
    if (user.savedDestinations.includes(destinationId)) {
      return res.status(400).json({ message: 'Destination already saved' });
    }
    
    user.savedDestinations.push(destinationId);
    await user.save();
    
    res.json({ message: 'Destination saved successfully', savedDestinations: user.savedDestinations });
  } catch (error) {
    console.error('Error saving destination:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// REMOVE FROM FAVORITES
router.delete('/:id/favorites', async (req, res) => {
  try {
    const { destinationId } = req.body;
    const userId = req.params.id;
    
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    user.savedDestinations = user.savedDestinations.filter(
      id => id.toString() !== destinationId
    );
    await user.save();
    
    res.json({ message: 'Destination removed from favorites', savedDestinations: user.savedDestinations });
  } catch (error) {
    console.error('Error removing destination:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
