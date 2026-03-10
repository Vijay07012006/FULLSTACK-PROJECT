const express = require('express');
const router = express.Router();
const Order = require('../models/Order')

router.get('/' , async(req , res)=>{
    try{
        const order = await Order.find().populate('userId' , 'name  email');
        res.json(order);
    }
    catch(err){
        res.status(500).json({message:err.message});
    }
});
router.post('/', async(req , res)=>{
    try{
        const order = new Order(req.body);
        await order.save();
        res.status(201).json({message:'order created successfully' , order});
    }
    catch(err){
        res.status(400).json({message:err.message})
    }
});
module.exports = router;