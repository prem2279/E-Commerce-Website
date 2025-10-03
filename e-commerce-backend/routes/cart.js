
const express = require('express');
const router = express.Router();
const Cartlist = require('../models/cart');
const auth = require('../middleware/auth');


// Cartlist Routes
router.post('/cart', auth, async (req, res) => {
    const  userId  = req.user;
    const products  = req.body;
    //console.log(req.params,"hkjh", req.body,"called from whishlist api")
  console.log(products,"ff")
    try {
      let cart = await Cartlist.findOne({ userId });
      console.log(cart,"called in try")
      if (!cart) {

        cart = new Cartlist({ userId, products});
        console.log(cart,"called in try if")
        //await Cartlist.insertMany(cart); // Insert the new data
      }else{
        console.log(products,"called in try else")
        cart.products = products
      }

      await cart.save();
      res.status(200).json(cart);
    } catch (error) {
        console.log(error,"vxcvfxdcf")
      res.status(500).json({ message: 'Error saving to cart', error });
    }
  });
  
  // Fetch Cartlist Items
  router.get('/cart', auth ,async (req, res) => {

    const userId = req.user;
  
    try {
      const cart = await Cartlist.findOne({ userId });
      res.status(200).json(cart || { products: [] });
    } catch (error) {
      res.status(500).json({ message: 'Error fetching cart', error });
    }
  });

  
module.exports = router;