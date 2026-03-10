const express = require('express');
const router = express.Router();
const User = require('../models/user');

// Create a new user
router.post('/', async (req, res) => { 
    try {
        const { name, email, password, mobile } = req.body; // Destructure user details from the request body
        const newUser = new User({ name, email, password, mobile }); // Create a new user instance
        await newUser.save();  // Save the user to the database
        res.status(201).json({ message: 'User created successfully', user: newUser });
    } catch (error) {
        console.error('Error creating user:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Get all users
router.get('/', async (req, res) => {
    try {
        const users = await User.find();  // Fetch all users from the database
        res.json(users); // Send the list of users as a JSON response
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Update user information by ID
router.put('/:id', async (req, res) => {    
    const userId = req.params.id;  // Extract the user ID from the request parameters
    const { name, email, password, mobile } = req.body; // Destructure updated user details from the request body
    try {
        const updatedUser = await User.findByIdAndUpdate(  // Find the user by ID and update their information
            userId,
            { name, email, password, mobile },
            { new: true }
        );
        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json({ message: `User with ID ${userId} updated successfully`, user: updatedUser });
    } catch (error) {
        console.error('Error updating user:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Delete a user by ID
router.delete('/:id', async (req, res) => {   
    const userId = req.params.id;
    try {
        const deletedUser = await User.findByIdAndDelete(userId); // Find the user by ID and delete them from the database
        if (!deletedUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json({ message: `User with ID ${userId} deleted successfully` });
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Export the router
module.exports = router;