const mangoose = require('mongoose');
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('../config/mongodb');

// load env variables 
dotenv.config();

// connect to mongdb
connectDB();

// initialize express app
const app = express();

// middleware
app.use(express.json());

// define routes 
app.use ('/src/productroute.js', require ( '../src/orderroute.js'));

const PORT =  process.env.PORT || 5000;

app.listen (PORT, () => {
    console.log('server running on http://localhost:${PORT}' )
})