const express = require('express');
const app = express(); // server creation
app.use(express.json()); // to parse JSON data in request body
const mongoDB = require('./config/db'); // to connect to MongoDB

const dotenv = require('dotenv');  
dotenv.config(); // to use .env file

// // Test route to check if the server is working and to demonstrate the use of next() function
// app.get('/:id' , (req, res , next) =>{  
//     const id = req.params.id;
//     if(id == 18){
//         res.status(200).json({message: "ok"});
//         next();
//     }
//     return res.status(400).json({message: "not ok"});
// });

const userRoutes = require('./routes/userRoute'); // to use user routes
app.use('/api/user', userRoutes); // to use user routes with prefix /api

const orderRoutes = require('./routes/OrderRoute'); // to use order routes
app.use('/api/orders', orderRoutes); // to use order routes with prefix /api

const userAuthRoutes = require('./routes/userAuth'); // to use user authentication routes
app.use('/api/auth', userAuthRoutes); // to use user authentication routes with prefix /api


const startServer = async () => {
    try {
        await mongoDB(); // Connect to MongoDB before starting the server
        app.listen(process.env.PORT, () => {
            console.log(`Server is running on port ${process.env.PORT}`);
        });
    } catch (err) {
        console.error("Failed to start server:", err);
    }
};

startServer(); // Start the server