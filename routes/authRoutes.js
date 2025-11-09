// ecommerce-backend/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const User = require('../models/User'); // Import the User model

// @route   POST /api/auth/register
// @desc    Register a new user (Creates a new profile in MongoDB)
router.post('/register', async (req, res) => {
    const { name, email, password } = req.body;

    try {
        // 1. Check if user already exists
        let user = await User.findOne({ email });

        if (user) {
            return res.status(400).json({ success: false, message: 'User already exists' });
        }

        // 2. Create and save new user profile
        user = new User({ name, email, password }); // Password would be hashed here
        await user.save();

        // 3. Simulated success response (In real app, a token would be returned)
        res.status(201).json({ success: true, message: 'Registration Successful. Profile Created.', userId: user._id });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error during registration');
    }
});

// @route   POST /api/auth/login
// @desc    Authenticate user and log in (Check profile credentials)
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        // 1. Check if user exists
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ success: false, message: 'Invalid Credentials: User not found' });
        }

        // 2. Check password (Simulated match)
        const isMatch = (user.password === password); // Simple string compare for lab

        if (!isMatch) {
            return res.status(400).json({ success: false, message: 'Invalid Credentials: Password incorrect' });
        }

        // 3. Simulated success response (In real app, a JWT/session token is given)
        res.json({ success: true, message: 'Login Successful. Welcome!', userName: user.name, userId: user._id });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error during login');
    }
});

module.exports = router;