const express = require('express');
const router = express.Router();
const Destination = require('../models/Destination');

// Get all destinations
router.get('/', async (req, res) => {
  try {
    const destinations = await Destination.find();
    res.json(destinations);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// Get a single destination by ID
router.get('/:id', async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);
    if (!destination) {
      return res.status(404).json({ message: 'Destination not found' });
    }
    res.json(destination);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});


// Create a new destination
router.post('/', async (req, res) => {
  try {
    const { name, image, description } = req.body;

    const newDestination = new Destination({ name, image, description });
    await newDestination.save();

    res.status(201).json({ message: 'Destination created successfully', destination: newDestination });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create destination' });
  }
});

// UPDATE a destination by ID
router.put('/:id', async (req, res) => {
  try {
    const { name, image, description } = req.body;
    const updated = await Destination.findByIdAndUpdate(
      req.params.id,
      { name, image, description },
      { new: true }
    );
    res.json({ message: 'Updated successfully', destination: updated });
  } catch (error) {
    res.status(500).json({ message: 'Update failed' });
  }
});


// DELETE a destination by ID
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Destination.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Destination not found' });
    res.json({ message: 'Destination deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});


module.exports = router;
