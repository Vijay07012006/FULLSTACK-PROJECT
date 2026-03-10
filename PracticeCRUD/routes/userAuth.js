const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const verifyToken = require('../middleware/verifyToken');

router.post('/', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email, password });
        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }
        if(user.email === email && user.password === password){
            // console.log("Login successful");
            const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
            return res.status(200).json({ message: 'Login successful', user, token });
        }
        return res.status(401).json({ message: 'Invalid email or password' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// router.get('/verify/:id' , async (req, res) => {
//     try {
//         const a = jwt.verify(req.params.id , process.env.JWT_SECRET);
//         if(a){
//             return res.status(200).json({ message: 'Token is valid' });
//         }
//         return res.status(401).json({ message: 'Invalid token' });
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }   
// });

router.get('/verify', verifyToken, (req, res) => {
    res.status(200).json({ message: 'Token is valid', user: req.user });
});

module.exports = router;    