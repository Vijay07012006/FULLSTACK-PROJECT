const express = require('express');
const Orders = require('../models/Orders');
const router = express.Router();

// Get all orders
router.get('/', async (req, res) => {
    try {
        const orders = await Orders.find().populate('userId', 'name email'); // Fetch all orders and populate user details
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create a new order
router.post('/', async (req, res) => {
    try{
        const orders = new Orders(req.body);
        await orders.save();
        res.status(201).json({ message: 'Order created successfully', orders });
    } catch (err) {
        res.status(400).json({ message: err.message }); 
    }

});

module.exports = router;
