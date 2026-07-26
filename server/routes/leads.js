const express = require('express');
const Lead = require('../models/Lead');
const { protect } = require('../middleware/auth');
const router = express.Router();

// POST: Create a new lead
router.post('/', async (req, res) => {
  try {
    const { name, email, budget, message } = req.body;
    
    // Basic server-side validation
    if (!name || !email || !budget || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    
    const lead = await Lead.create({
      name,
      email,
      budget,
      message,
    });
    
    res.status(201).json(lead);
  } catch (error) {
    console.error('Error creating lead:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET: Fetch all leads (optional search query) (Protected)
router.get('/', protect, async (req, res) => {
  try {
    const { search } = req.query;
    
    let query = {};
    if (search) {
      query = {
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } },
        ],
      };
    }
    
    const leads = await Lead.find(query).sort({ createdAt: -1 });
    
    res.json(leads);
  } catch (error) {
    console.error('Error fetching leads:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PATCH: Update lead status (Protected)
router.patch('/:id', protect, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const validStatuses = ['New', 'Contacted', 'Closed'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    
    const updatedLead = await Lead.findByIdAndUpdate(
      id,
      { status },
      { new: true } // Return the updated document
    );
    
    if (!updatedLead) {
      return res.status(404).json({ error: 'Lead not found' });
    }
    
    res.json(updatedLead);
  } catch (error) {
    console.error('Error updating lead:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
