// ecommerce-backend/routes/productRoutes.js
const express = require('express');
const router = express.Router();
const Product = require('../models/Product'); // Import the Product model

// @route   GET /api/products
// @desc    Get all products from the database
// @access  Public
router.get('/', async (req, res) => {
    try {
        // Find all documents in the Product collection
        const products = await Product.find();
        // Send the array of products as a JSON response
        res.json(products);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST /api/products
// @desc    Add a new product (Admin function)
// @access  Private (Needs auth, but open for testing)
router.post('/', async (req, res) => {
    try {
        // Create a new product document using the data sent in the request body
        const newProduct = new Product(req.body); 

        // Save the new product to the database
        const product = await newProduct.save(); 

        // Send back the newly created product object with a 201 status (Created)
        res.status(201).json(product); 
    } catch (err) {
        console.error(err.message);
        // This handles missing fields (validation error)
        res.status(500).send('Server Error: Product validation failed.'); 
    }
});

module.exports = router;