const mongoose = require('mongoose'); 
const Schema = new mongoose.Schema ({
    productId: { type: mongoose.Schema.Types .ObjectId, ref: 'product', required: true},
    quantity: {type: Number, required: true},
    orderDate: {type: Date , default: "now"},
    totalprice: {type: Number, required: true},
    destination : {type: String, required: true},
}, { timestamps: true });

 const order = mongoose.model ('order', Schema);
 module.exports = order;  