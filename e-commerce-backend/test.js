const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cors = require('cors');

require('dotenv').config();

const mongoURI = process.env.MONGO_URI||'mongodb://mongodb:27017/ecommerceDB'; // Access MongoDB URI from environment variable

const app = express();
const PORT = process.env.PORT || 5000;

// Replace this with your MongoDB Atlas connection string


//changes made
mongoose.connect(mongoURI,{
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => {
    console.log('MongoDB connected');
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });

// Middleware to parse JSON requests
app.use(express.json());

// Serve static files from the React app's build folder (in the public directory)
//app.use(express.static(path.join(__dirname, 'build')));
app.use(express.static(path.join(__dirname, '../e-commerce-frontend/build')));
// Import API routes
app.use(cors());
app.use(cors({
    origin: 'http://18.117.163.254',  // Frontend URL
    methods: ['GET', 'POST']  // Allow both GET and POST
}));
app.use('/api/products', require('./routes/products'));
app.use('/api', require('./routes/wishlist'));
app.use('/api', require('./routes/cart'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/user', require('./routes/user'));
app.use((req, res, next) => {
  console.log(`${req.method} request to ${req.url}`);
  next();
});
app.options('*', cors()); // This allows pre-flight requests


// Add more routes as needed

// Catch-all route to serve React's index.html for unknown routes
app.get('*', (req, res) => {
  //res.sendFile(path.join(__dirname, 'build', 'index.html'));
  res.sendFile(path.join(__dirname, '../e-commerce-frontend/build', 'index.html'));
});

// Start the Express server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

