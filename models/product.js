const mongoose = require('mongoose'); // export mongoose libary
const { timeStamp } = require('node:console');
const Schema = new mongoose.Schema({
    name: { type: String , required: true},

    price : { type: Number , required: true},
    quantity : { type: Number , required: true}
})
  timeStamp; true;
    // created schema instance 

const product = mongoose.model('product', Schema); // created collection in mongoose 
module.exports = product; // export product model