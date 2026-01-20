const mongoose = require('mongoose');
const router = require(('express'). Router()); // calling express router 
const product = require('../models/product'); // calling product model 


// get all products 
router.get('/products', async (req, res ) => {
    try {
        const  page  = 2;    // pagination
        const limit = 10;
        const products = await product.find() // fetching products from db
          .skip((page - 1) * limit)  
          .limit(limit);
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message});
    }
})

// add new product 
router.post('/products', async (req, res) => {  // adding new product
     try {
        const newProduct = await new product ({   // request body 
            name : req.body.name,
            price: req.body.price,
            quantity: req.body.quantity
        });
         const savedProduct = await newProduct.save(); // saving product  in db 
             res.json(savedProduct);
    } catch (error) {
        res.status(500).json({ message: error.message})  // error handling 
    }
})

 // update product  
 // Update an existing product by ID
 router.put('/product/:id', async (req, res) => {
    try {
             // Find a product by its ID and update it with data from req.body
    // req.params.id → gets the product ID from the URL
    // req.body → contains the new data sent by the client
    // { new: true } → returns the updated product instead of the old one

        const product
         = await product.findByIdAndUpdate (
            req.params.id,
            req.body,
            {new : true}
        );
         res.json(product)
    } catch(error)  {
        res.status(500).json({message: error.message});   /// error handling 
    }


 // delete 
     // Delete a product by ID
   router.delete( '/productI:d' , async (req, res) => {
     try {
        // Find the product by ID and delete it from the database
    // req.params.id → product ID from the URL
     await  Product . findByIdAndDelete(req. params.id);
      res.json ({message : "product succesfully deleted "}) ;

    } catch (error) {
    res.status(500).json({ message: error.message });
  }
}); 
 
module.exports = router; 
