const express = require('express');
const router = express.Router();
const User = require('../models/user');

// Registration route
router.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        console.log(req.body)
        
        // Check if the user already exists
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ msg: 'User already exists' });
        }
        
        // Create a new user
        user = new User({ username, email, password });
        await user.save();
        res.status(201).json({ msg: 'Registration successful' });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
});

// Login route
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log(req.body)
        
        // Find user by email
        const user = await User.findOne({ email });
        console.log(user);
        if (!user || user.password !== password) {
            return res.status(400).json({ msg: 'Invalid email or password' });
        }
        console.log("hello")
        res.status(200).json({ msg: 'Login successful',
            success:true
         });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
});

module.exports = router;
