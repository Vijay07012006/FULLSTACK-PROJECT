const express = require('express');
const router = express.Router();
const User = require('../models/User')

router.get('/', async (req, res) => {
    try {
        const user = await User.find();
        res.json(user);
    }
    catch (err) {
        res.status(500).json({ message: err.message })
    }
});
router.post('/', async (req, res) => {
    try {
        const { name, email, password, mobile } = req.body;
        const user = new User({ name, email, password, mobile });
        await user.save();
        res.status(201).json({ message: 'User created successfully', user });
    }
    catch (err) {
        res.status(400).json({ message: err.message });
    }
});
router.put('/:id', async (req, res) => {
    try {
        const {name , email ,  password , mobile }= req.body;
        const user = await User.findByIdAndUpdate(
            req.params.id,
            { name, email, password, mobile },
            { new: true }
    );
    if(!user){
        return res.status(400).json({message:'User not found'})
    }
    res.status(201).json({message:'User updated Successfully' , user});
    }
    catch(err){
        res.status(400).json({ message: err.message });
    }
});
router.delete('/:id' , async(req , res)=>{
    try{
        const user = await User.findByIdAndDelete(req.params.id);
        if(!user){
            res.status(400).json({message:"User not found"});
        }
        res.json({message:'User deleted successfully'});
    }
    catch(err){
        res.status(400).json({message:err.message})
    }
})
module.exports = router