const express = require('express');
const router = express.Router();
const Product = require('../models/products');

// Get all products
router.get('/', async (req, res) => {
  try {
    console.log("called in Products")
    const products = await Product.find();
    res.json(products);
    //console.log(products,"ghfgh")
  } catch (err) {
    //console.log("called error")
    res.status(500).json({ message: err.message });
  }
});

// // Add a new product
// router.post('/', async (req, res) => {
//   const product = new Product({
//     name: req.body.name,
//     price: req.body.price,
//     description: req.body.description,
//     imageUrl: req.body.imageUrl
//   });

//   try {
//     const newProduct = await product.save();
//     res.status(201).json(newProduct);
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// });

module.exports = router;
