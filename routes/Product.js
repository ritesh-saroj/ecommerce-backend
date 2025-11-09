// ecommerce-backend/models/Product.js
const mongoose = require('mongoose');

// Define the structure (Schema) for a Product document
const ProductSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true, 
        trim: true 
    },
    description: {
        type: String,
        required: true
    },
    // 🚨 NEW FIELD: Stores the URL for the product image
    imageUrl: { 
        type: String, 
        required: false // Not mandatory, so old products won't break 
    },
    price: {
        type: Number,
        required: true
    },
    quantity: {
        type: Number,
        default: 0
    },
    averageRating: {
        type: Number,
        default: 0
    }
}, {
    // Adds createdAt and updatedAt timestamps automatically
    timestamps: true 
});

module.exports = mongoose.model('Product', ProductSchema);