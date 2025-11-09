// ecommerce-backend/server.js - FINAL AND COMPLETE CODE
// This file connects MongoDB, defines middleware, and links all API routes.

// 1. Load environment variables first (MANDATORY for secrets like MONGO_URI)
require('dotenv').config(); 

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
// Use the port from .env or default to 5000
const PORT = process.env.PORT || 5000; 

// Middleware Setup
app.use(cors()); 
app.use(express.json()); // Allows the app to read incoming JSON data (for API body)

// 2. Import and use ALL API Routes (CRITICAL LINKING STEP for all functionality)
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');      
const paymentRoutes = require('./routes/paymentRoutes');
const chatRoutes = require('./routes/chatRoutes');      // <-- FINAL CHAT ROUTE IMPORT

app.use('/api/products', productRoutes); // Links products API (GET/POST)
app.use('/api/auth', authRoutes);       // Links authentication API (Login/Register)
app.use('/api/pay', paymentRoutes);     // Links payment simulation API (Checkout)
app.use('/api/chat', chatRoutes);       // <-- Links AI Chatbot API

// 3. MongoDB Connection (Experiment 5 Core)

// --- THIS IS THE NEW LINE FOR DEBUGGING ---
console.log("SERVER IS TRYING TO CONNECT TO:", process.env.MONGO_URI);
// ---

// The process.env.MONGO_URI is loaded from your .env file
mongoose.connect(process.env.MONGO_URI, { 
    useNewUrlParser: true, 
    useUnifiedTopology: true 
})
    .then(() => console.log('MongoDB connected successfully'))
    .catch(err => {
        console.error('MongoDB connection error:', err);
        // Exit process if connection fails
        process.exit(1); 
nbsp;  });

// 4. Simple test route (For initial server verification on port 5000)
app.get('/', (req, res) => {
    res.send('Server is running! Ready for API routes.');
});

// 5. Start the Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});