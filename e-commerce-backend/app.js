const mongoose = require('mongoose');
const Product = require('./models/products');
const bcrypt = require('bcryptjs');

// Replace this with your MongoDB Atlas connection string

const mongoURI = 'mongodb://mongodb:27017/ecommerceDB';
mongoose.connect(mongoURI)
  .then(() => {
    console.log('MongoDB connected');
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });

const products = [
  {
    "id":1,
    "name": "Bangle",
    "description": "This Two-Tone Chic Bangle, crafted in 22k yellow and white gold, offers a modern and stylish blend of contrasting tones. Weighing 8.5 grams, the bangle features a 2.35-inch opening, perfectly sized for 2.6 wrists. The yellow and white gold combination creates a striking look, enhancing the chic design with added sophistication. With its refined craftsmanship, this single bangle is ideal for those who appreciate elegant versatility in their jewelry, making it a great accessory for both everyday wear and special occasions.",
    "price": 29.99,
    "image": "https://andaazjewels.com/cdn/shop/files/IMG_8593-2_800x.jpg?v=1728252893"
  },
  {
    "id":2,
    "name": "Bracelet",
    "description": "This traditional 22k gold heirloom bracelet, weighing 9.6 grams, exudes timeless elegance with its radiant yellow gold finish. The 7-inch bracelet features 1-inch adjustable links for a comfortable fit and is secured with a reliable hook lock. Perfect for those who appreciate classic and refined jewelry, this bracelet adds a touch of sophistication to any ensemble. Its enduring design and exquisite craftsmanship make it ideal for both special occasions and daily wear, a truly cherished piece in any jewelry collection.",
    "price": 39.99,
    "image": "https://andaazjewels.com/cdn/shop/files/IMG_8584-2_800x.jpg?v=1727454850"
  },
  {
    "id":3,
    "name": "Pendant",
    "description": "This 22k yellow gold letter pendant, weighing 1.6 grams, features a sleek 0.75-inch design that exudes elegance and charm. The polished yellow gold finish adds a classic touch, making it a versatile accessory for both everyday wear and special occasions. The pendant does not come with a chain, allowing for customization with a chain of your choice to suit your style preferences.",
    "price": 49.99,
    "image": "https://andaazjewels.com/cdn/shop/files/IMG_E0130-2_800x.jpg?v=1727975609"
  },
  {
    "id":4,
    "name": "Ear Rings",
    "description": "Weighing an impressive 21.3 grams, these 22k yellow gold Bali earrings feature a stunning multi-chandelier design that exudes iconic elegance. With a 1.6-inch diameter and a 2.5-inch length, they create a bold and luxurious presence. The polished yellow gold finish enhances their lustrous appeal, making them ideal for special occasions or when you want to make a statement. These earrings are perfect for those who appreciate grandeur and opulence in their jewelry collection.",
    "price": 69.99,
    "image": "https://andaazjewels.com/cdn/shop/files/IMG_E1255-2_d7a58253-5e67-4c74-8590-38a4d7eaa041_800x.jpg?v=1727385767"
  },
  {
    "id":5,
    "name": "Necklace",
    "description": "Crafted in 22k gold with a weight of 27.9 grams, this chain showcases a fancy bold rope design. Featuring a Reflective yellow gold finish, it measures 24 inches in length and 2.5 mm in width. The chain is secured with a sturdy lobster lock, blending elegance with durability. Perfect for both formal and casual wear, this exquisite piece is an ideal accessory for those who value sophisticated and timeless jewelry designs.",
    "price": 79.99,
    "image": "https://as1.ftcdn.net/v2/jpg/01/10/64/00/1000_F_110640052_GPLZkjtGfgc0hm081thNUHO0V0YCi0ho.jpg"
  }
];

const seedDB = async () => {
  try {
    await Product.deleteMany(); // Clear the collection first
    await Product.insertMany(products); // Insert the new data
    console.log('Database seeded!');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    mongoose.connection.close();
  }
};

seedDB();

