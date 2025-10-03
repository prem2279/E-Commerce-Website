// models/Wishlist.js
const mongoose = require('mongoose');

const WishlistSchema = new mongoose.Schema({
  userId: { type: String, required: true }, // Use user ID or session ID
  products: [{
    id :{type: Number, required: true},
    name: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, required: true }
  }], // Array of product IDs in the wishlist
});

module.exports = mongoose.model('Wishlist', WishlistSchema);
