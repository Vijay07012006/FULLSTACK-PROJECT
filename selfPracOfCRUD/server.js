const express = require('express');
const app = express();
app.use(express.json());
const connectDB = require('./config/db')
const dotenv = require('dotenv')
dotenv.config();

const userRoute = require('./routes/userRoute');
app.use('/api/user' , userRoute);

const orderRoute = require('./routes/orderRoute');
app.use('/api/order', orderRoute);

const startServer = async ()=>{
    try{
        await connectDB();
        app.listen(process.env.PORT , ()=>{
            console.log('server is running')
        })
    }
    catch(err){
        console.log('server start failed' , err);
    }
}
startServer();

