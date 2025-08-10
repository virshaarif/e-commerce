import express from 'express';
import Contact from '../models/Contact.js';
import verifyAdminSimple from '../middlewares/verifyAdminSimple.js';

const router = express.Router();

// POST /api/contact - store contact query
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const contact = await Contact.create({ name, email, message });
    res.status(201).json({ message: 'Contact query received', contact });
  } catch (err) {
    res.status(500).json({ message: 'Failed to store contact query', error: err.message });
  }
});

// GET /api/contact/admin - get all contact messages (admin only)
router.get('/admin', verifyAdminSimple, async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch contact messages' });
  }
});

export default router; 