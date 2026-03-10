const express = require('express');
const router = express.Router();

// Sample user route
router.get('/', (req, res) => {
    res.json([{ id: 1, name: 'staff Shanhansha' }, { id: 2, name: 'Jane Doe' }]);
})

router.post('/', (req, res) => {
    res.json([{ id: 1, name: 'staff Shanhansha' }, { id: 2, name: 'second staff RAM' }]);
});

router.put('/:id', (req, res) => {  // Update staff information by ID
    const staffId = req.params.id;
    res.json({ message: `Staff with ID ${staffId} updated successfully` });
    console.log(staffId);
    
});

// Export the router
module.exports = router;