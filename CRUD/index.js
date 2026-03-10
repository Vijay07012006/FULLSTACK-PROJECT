const express = require('express');
const app = express();  // Create an instance of the Express application
const port = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Connect to MongoDB
const connectDB = require('./config/db');

// Import user routes
const userRoutes = require('./routes/userRoute');
app.use('/api/user', userRoutes); // Prefix all user routes with /api/user

const staffRoutes = require('./routes/staffRoute');
app.use('/api/staff', staffRoutes); // Prefix all staff routes with /api/staff

// Sample route
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Start the server
const startServer = async () => {
    await connectDB();
    app.listen(port, () => {
        console.log(`Server running at http://localhost:${port}`);
    });
};

startServer(); 

module.exports = app; 
