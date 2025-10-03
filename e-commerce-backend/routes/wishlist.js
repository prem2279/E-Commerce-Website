
const express = require('express');
const router = express.Router();
const Wishlist = require('../models/wishlist');

const auth = require('../middleware/auth');

// Wishlist Routes
router.post('/wishlist',auth, async (req, res) => {
    const userId  = req.user;
    const products  = req.body;
    //console.log(req.params,"hkjh", req.body,"called from whishlist api")
  console.log(products,"ff")
    try {
      let wishlist = await Wishlist.findOne({ userId });
      console.log(wishlist,"called in try")
      if (!wishlist) {

        wishlist = new Wishlist({ userId, products});
        console.log(wishlist,"called in try if")
        //await Wishlist.insertMany(wishlist); // Insert the new data
      }else{
        console.log(products,"called in try else")
        wishlist.products = products
      }

      await wishlist.save();
      res.status(200).json(wishlist);
    } catch (error) {
        console.log(error,"vxcvfxdcf")
      res.status(500).json({ message: 'Error saving to wishlist', error });
    }
  });
  
  // Fetch Wishlist Items
  router.get('/wishlist',auth, async (req, res) => {

    const userId  = req.user;

    try {
      const wishlist = await Wishlist.findOne({ userId });
      res.status(200).json(wishlist || { products: [] });
    } catch (error) {
      res.status(500).json({ message: 'Error fetching wishlist', error });
    }
  });

  
module.exports = router;