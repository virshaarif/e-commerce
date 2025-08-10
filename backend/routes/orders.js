import express from 'express';
import Order from '../models/Order.js';
import verifyToken from '../middlewares/verifyToken.js';
import verifyAdmin from '../middlewares/verifyAdmin.js';
import verifyAdminSimple from '../middlewares/verifyAdminSimple.js';

const router = express.Router();

// Place order (user)
router.post('/', async (req, res) => {
  try {
    console.log('Order request body:', req.body);
    const { userName, email, products, totalAmount, address } = req.body;
    const order = await Order.create({ userName, email, products, totalAmount, address });
    res.status(201).json(order);
  } catch (err) {
    console.error('Order creation error:', err);
    res.status(500).json({ message: 'Order creation failed', error: err.message });
  }
});

// Get all orders (admin only)
router.get('/admin/orders', verifyAdminSimple, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch orders' });
  }
});

export default router; 