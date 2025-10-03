
import Navbar from "../Navbar/Navbar";
import './ProductList.css';
import { useNavigate } from 'react-router-dom';
import React, { useState, useEffect, useContext } from 'react';
import { setProductsData } from '../../data/datastore';
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';
import { AuthContext } from '../../context/AuthContext';
import api from '../../api';

function ProductList() {
  // used chat-gpt for this componet
  const { user } = useContext(AuthContext);  // Use AuthContext to check if the user is authenticated
  const apiURL = process.env.REACT_APP_API_URL;
  //console.log(${apiURL}); // Outputs the API URL defined in the .env file

  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState(''); // State for the search input
  const [wishlistItems, setWishlistItems] = useState([]);
  const [cartItems, setCartItems] = useState([])

  useEffect(() => {
    // Fetching products without authorization
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`${apiURL}/products`);
        setProducts(response.data);
        setProductsData(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    // Fetching the cart and wishlist items for the logged-in user
    const fetchUserLists = async () => {
      if (user) {
        try {
          const cartResponse = await api.get(`/cart`);
          setCartItems(cartResponse.data.products || []);

          const wishlistResponse = await api.get(`/wishlist`);
          setWishlistItems(wishlistResponse.data.products || []);
        } catch (error) {
          console.error('Error fetching cart/wishlist:', error);
        }
      }
    };

    fetchProducts();
    fetchUserLists();
  }, [user]);


  // Modified fetchCartlist to accept updatedCart as an argument
  const fetchCartlist = async (updatedCart) => {
    try {
      // Use the updated cart data to make the API call
      await api.post(`/cart`, updatedCart);
    } catch (error) {
      console.error('Error saving to cart:', error);
    }
  };

  const fetchWishlist = async (updatedWishlist) => {
    try {
      await api.post(`/wishlist`, updatedWishlist);
    } catch (error) {
      console.error('Error adding to wishlist:', error);
    }
  };

  // Add to Cart: Increment quantity for a product if it's already in the cart
  const addToCart = (product) => {

    if (!user) {
      alert('Please log in to add items to the cart');
      navigate('/login');
      return;
    }
    let updatedCart;
    updatedCart = [...cartItems, { ...product, quantity: 1 }]
    setCartItems(updatedCart);
    fetchCartlist(updatedCart);
    console.log(" else called", cartItems);

  };

  const increaseQuantity = (productId) => {

    let updatedCart
    updatedCart = cartItems.map((item) => {
      console.log(item);
      return item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
    }
    )
    setCartItems(updatedCart);
    fetchCartlist(updatedCart);
  };

  // Decrement quantity
  const decreaseQuantity = (productId) => {
    const updatedCart = cartItems.map((item) =>
      item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
    );
    // If the quantity becomes 0, remove the item from the cart
    setCartItems(updatedCart.filter((item) => item.quantity > 0));
    fetchCartlist(updatedCart);
  };
  // Prem need to check this function
  const addRemoveWishlist = (product) => {
    if (!user) {
      alert('Please log in to add items to the wishlist');
      navigate('/login');
      return;
    }

    let updatedWishlist;

    if (!wishlistItems.find((item) => item.id === product.id)) {
      updatedWishlist = [...wishlistItems, product];
    } else {
      updatedWishlist = wishlistItems.filter((item) => item.id !== product.id)
    }
    setWishlistItems(updatedWishlist); // Update the wishlist state
    fetchWishlist(updatedWishlist); // Save updated wishlist to the backend

  };

  useEffect(() => {

  }, []);

  // Products will be filtered by product name and price
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) || product.price.toString().toLowerCase().includes(searchTerm.toLowerCase())
  );

  // if(renderProducts&&renderCart&&renderWishlist){
  //   return <p>Loading......</p>
  // }

  return (

    <>
      <Navbar />
      <div className="products-page">
        <h2>Our Products</h2>
        <div className="search-container">
          <input
            type="text"
            placeholder="Search for products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <img
                  src={product.image}
                  alt={product.name}
                  onClick={() => navigate(`/products/${product.id}`)}
                  className="productlist-image"
                />
                <h3 onClick={() => navigate(`/products/${product.id}`)}>{product.name}</h3>
                <p>${product.price}</p>
                <div className="cart-wishlist-buttons">
                  <div>
                    {cartItems.find((item) => item.id === product.id) ? (
                      <div className="controls">
                        <button onClick={() => decreaseQuantity(product.id)}>-</button>
                        <span color="red">{cartItems.find((item) => item.id === product.id)?.quantity}</span>
                        <button onClick={() => increaseQuantity(product.id)}>+</button>
                      </div>
                    ) : (
                      <button onClick={() => addToCart(product)} className="add-to-cart">Add to Cart</button>
                    )}
                  </div>
                  <button onClick={() => addRemoveWishlist(product)} className="add-to-wishlist">
                    {wishlistItems.find((item) => item.id === product.id) ? ' Remove from Wishlist' : 'Add to Wishlist'}
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p>No products found.</p>
          )}
        </div>
      </div>
    </>
  );
};

export default ProductList;
