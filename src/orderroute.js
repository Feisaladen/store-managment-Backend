// Import mongoose (used indirectly by the Order model)
const mongoose = require('mongoose');

// Create an Express router instance
const router = require('express').Router();

// Import Order model (capitalize model names by convention)
const Order = require('../models/order');


// =======================
// GET ALL ORDERS (with pagination)
// =======================
router.get('/orders', async (req, res) => {
  try {
    // Pagination values
    // page → which page to fetch
    // limit → number of orders per page
    const page = 2;
    const limit = 10;

    // Fetch orders from the database
    // skip() → skips previous pages
    // limit() → limits number of results returned
    const orders = await Order.find()
      .skip((page - 1) * limit)
      .limit(limit);

    // Send orders as JSON response
    res.json(orders);

  } catch (error) {
    // Handle server or database errors
    res.status(500).json({ message: error.message });
  }
});


// =======================
// CREATE A NEW ORDER
// =======================
router.post('/orders', async (req, res) => {
  try {
    // Create a new Order document using request body data
    const newOrder = new Order({
      productId: req.body.productId, // product reference
      quantity: req.body.quantity,   // number of items ordered
      orderDate: req.body.orderDate  // date of order
    });

    // Save order to database
    const savedOrder = await newOrder.save();

    // Return saved order as response
    res.json(savedOrder);

    console.log("Order placed successfully");

  } catch (error) {
    // Error handling
    res.status(500).json({ message: error.message });
  }
});


// =======================
// DELETE ORDER BY ID
// =======================
router.delete('/order/:id', async (req, res) => {
  try {
    // Delete order using ID from URL params
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);

    // If order not found, return 404
    if (!deletedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Confirm deletion
    res.json({ message: "Order successfully deleted" });

  } catch (error) {
    // Handle database or server errors
    res.status(500).json({ message: error.message });
  }
});


// Export router so it can be used in app.js
module.exports = router;
