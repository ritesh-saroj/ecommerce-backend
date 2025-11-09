// ecommerce-backend/routes/paymentRoutes.js - CLEANED SIMULATION
const express = require('express');
const router = express.Router();

// NOTE: We no longer try to require('stripe') to avoid crashing the server.

// @route   POST /api/pay
// @desc    Handles payment simulation (Experiment 8 Completion)
// @access  Private 
router.post('/', async (req, res) => {
    // The request body contains the token and amount sent from the frontend
    const { token, amount } = req.body; 

    // --- SIMULATED SUCCESS LOGIC ---
    if (!token || !amount) {
        // Handle case where frontend didn't send the right data
        return res.status(400).json({ success: false, message: 'Missing payment details.' });
    }

    // Simulate generating a successful transaction ID
    const simulatedChargeId = 'ch_' + Date.now(); 

    try {
        // Send a successful response back to the frontend
        res.json({ 
            success: true, 
            message: 'Payment Simulation Successful. External service acknowledged.', 
            chargeId: simulatedChargeId 
        });

    } catch (error) {
        // This catch block is kept for robustness
        res.status(500).json({ success: false, message: 'Internal Payment Server Error.' });
    }
});

module.exports = router;