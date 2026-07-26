const express = require('express');
const { PrismaClient } = require('@prisma/client');
const router = express.Router();

const prisma = new PrismaClient();

// POST: Create a new lead
router.post('/', async (req, res) => {
  try {
    const { name, email, budget, message } = req.body;
    
    // Basic server-side validation
    if (!name || !email || !budget || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    
    const lead = await prisma.lead.create({
      data: {
        name,
        email,
        budget,
        message,
      },
    });
    
    res.status(201).json(lead);
  } catch (error) {
    console.error('Error creating lead:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET: Fetch all leads (optional search query)
router.get('/', async (req, res) => {
  try {
    const { search } = req.query;
    
    let whereClause = {};
    if (search) {
      whereClause = {
        OR: [
          { name: { contains: search } },
          { email: { contains: search } },
        ],
      };
    }
    
    const leads = await prisma.lead.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' },
    });
    
    res.json(leads);
  } catch (error) {
    console.error('Error fetching leads:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PATCH: Update lead status
router.patch('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const validStatuses = ['New', 'Contacted', 'Closed'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    
    const updatedLead = await prisma.lead.update({
      where: { id },
      data: { status },
    });
    
    res.json(updatedLead);
  } catch (error) {
    console.error('Error updating lead:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
