// ecommerce-backend/routes/chatRoutes.js
const express = require('express');
const router = express.Router();

// @route   POST /api/chat
// @desc    Handles user queries and simulates AI response
router.post('/', async (req, res) => {
    const { message } = req.body;
    
    // --- Simulated AI Response Logic ---
    let aiResponse = "I'm sorry, I can only answer questions about our catalog and policies. ";
    
    if (message.toLowerCase().includes('stock')) {
        aiResponse = "Yes, we have plenty of stock! The Wireless Mechanical Keyboard has 150 units remaining.";
    } else if (message.toLowerCase().includes('price')) {
        aiResponse = "Prices are clearly listed on the product page. The Noise Cancelling Headphones are $199.99.";
    } else if (message.toLowerCase().includes('hello')) {
        aiResponse = "Hello! I am your AI assistant, ready to help you shop.";
    }
    
    // Simulate network delay for realism
    await new Promise(resolve => setTimeout(resolve, 800)); 

    res.json({ success: true, response: aiResponse });
});

module.exports = router;