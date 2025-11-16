const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');  // Add CORS
const userRoutes = require('./routes/userRoutes');

const app = express();

// CORS configuration options
const corsOptions = {
    origin: 'http://127.0.0.1:5500',  // Allow requests from this frontend
    optionsSuccessStatus: 200  // Some browsers (like IE11) choke on 204
};


// Middleware
app.use(cors(corsOptions));  // Enable CORS with specified options
app.use(express.json());  // Parse JSON bodies
app.use(express.static('public'));  // Serve static files

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/userAuthDB', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log('Connected to MongoDB');
}).catch(err => {
    console.error('Connection error', err);
});

// Routes
app.use('/api', userRoutes);

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
