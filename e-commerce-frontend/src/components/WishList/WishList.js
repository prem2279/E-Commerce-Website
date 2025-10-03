import React, { useState, useEffect, useContext } from 'react';
import './WishList.css';
//import { useNavigate } from 'react-router-dom';
import Navbar from "../Navbar/Navbar";
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';
import { AuthContext } from '../../context/AuthContext';
import api from '../../api';
import { useNavigate } from 'react-router-dom';

function Wishlist() {
  // used chat-gpt for this componet
  //const navigate = useNavigate();

  // const [cartItems, setCartItems] = useState(() => {
  //   const storedCart = sessionStorage.getItem('myCart');
  //   return storedCart ? JSON.parse(storedCart) : []; // Initialize from sessionStorage
  // });
  // const [wishlistItems, setWishlistItems] = useState(() => {
  //   const storedWishlist = sessionStorage.getItem('myWishList');
  //   return storedWishlist ? JSON.parse(storedWishlist) : []; // Initialize from sessionStorage
  // });
//   const apiURL = process.env.REACT_APP_API_URL;
//   const [userId, setUserId] = useState('');
//   const [wishlistItems, setWishlistItems] = useState([]);
//   const [cartItems, setCartItems] = useState([])
//   const generateSessionId = () => {
//     return uuidv4(); // Generate a unique ID
//   };

//   let renderCart = false;
//   let renderWishlist = false;
//   const [initialrender, setinitialrender] = useState(false);
// // Prem neeed to work on adding or removing items from the wishlist that are coming from mongodb
//   useEffect(() => {
//     const sessionId = sessionStorage.getItem('userId') || generateSessionId();
//     if (!sessionStorage.getItem('userId')) {
//       sessionStorage.setItem('userId', sessionId);
//     }
//     setUserId(sessionId);

//     // // Fetch the wishlist items from the database
//     const fetchWishlist = async () => {
//       try {
//         const response = await axios.get(`${apiURL}/wishlist/${sessionId}`);
//         setWishlistItems(response.data.products || []);
//       } catch (error) {
//         console.error('Error fetching wishlist:', error);
//       }
//     };

//     const fetchCartlist = async () => {
//       try {
//         const response = await axios.get(`${apiURL}/cart/${sessionId}`);
//         setCartItems(response.data.products || []);
//       } catch (error) {
//         console.error('Error fetching wishlist:', error);
//       }
//     };
//     fetchCartlist();
//     fetchWishlist();
//     setinitialrender(true);
//   }, []);

//   // below use effect is to update cart and wishlist to session storage when ever there is chage in the cart items and wishlist items
//   // useEffect(() => {
//   //   //sessionStorage.setItem('myCart', JSON.stringify(cartItems));
//   //   //sessionStorage.setItem('myWishList', JSON.stringify(wishlistItems));
//   //   if(initialrender){
//   //     const fetchCartlist = async () => {
//   //       try {
//   //         await axios.post(`${apiURL}/cart/${userId}`, cartItems);
          
//   //       } catch (error) {
//   //         console.error('Error adding to cart:', error);
//   //       }
//   //     };
  
      
//   //     const fetchWishlist = async () => {
//   //       try {
//   //         await axios.post(`${apiURL}/wishlist/${userId}`, wishlistItems);
          
//   //       } catch (error) {
//   //         console.error('Error adding to cart:', error);
//   //       }
//   //     };
//   //     fetchCartlist()
//   //     fetchWishlist()
//   //   }
    
//   // }, [cartItems, wishlistItems]); // In this array if the objects are changed the useeffect will trigger

//   useEffect(() => {
//     const fetchCartlist = async () => {
//       try {
//         await axios.post(`${apiURL}/cart/${userId}`, cartItems);
//       } catch (error) {
//         console.error('Error adding to cart:', error);
//       }
//     };

//     // Call fetchCartlist only if initialRender is true
//     if (initialrender && cartItems.length>0) {
//       fetchCartlist();
//     }

//   }, [cartItems]); // Trigger if cartItems, userId, or initialRender changes

//   useEffect(() => {
//     const fetchWishlist = async () => {
//       try {
//         await axios.post(`${apiURL}/wishlist/${userId}`, wishlistItems);
//       } catch (error) {
//         console.error('Error adding to wishlist:', error);
//       }
//     };

//     // Call fetchWishlist only if initialRender is true
//     if (initialrender && wishlistItems.length>0) {
//       fetchWishlist();
//     }

//   }, [wishlistItems]); // Trigger if wishlistItems, userId, or initialRender changes

  // Remove item from the wishlist
  
  const { user } = useContext(AuthContext);  // Use AuthContext to check if the user is authenticated
  const apiURL = process.env.REACT_APP_API_URL;
  //console.log(${apiURL}); // Outputs the API URL defined in the .env file
  const navigate = useNavigate();
  const [wishlistItems, setWishlistItems] = useState([]);
  const [cartItems, setCartItems] = useState([])

  useEffect(() => {
  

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


  const removeFromWishlist = (product) => {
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

  // Move item from wishlist to cart
  
  const moveToCart = (product) => {
    let updatedCart;
  
    const existingProduct = cartItems.find((item) => item.id === product.id);
  
    if (existingProduct) {
      // Increase quantity if product already exists in the cart
      updatedCart = cartItems.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      // Add product to cart if it doesn't exist
      updatedCart = [...cartItems, { ...product, quantity: 1 }];
    }
  
    setCartItems(updatedCart); // Update the cart with the new or updated items
    fetchCartlist(updatedCart);
    removeFromWishlist(product);
  };
  


  return (
    <><Navbar />
    <div className="wishlist-page">
      <h2>Your Wishlist</h2>
      {wishlistItems.length === 0 ? (
        <p>Your wishlist is empty</p>
      ) : (
        <div className="wishlist-items">
          {wishlistItems.map((item) => (
            <div key={item.id} className="wishlist-item">
              <img src={item.image} alt={item.name} />
              <div className="item-details">
                <h3>{item.name}</h3>
                <p>${item.price}</p>
                <div className="wishlist-controls">
                  <button onClick={() => moveToCart(item)}>Move to Cart</button>
                  <button onClick={() => removeFromWishlist(item)}>Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div></>
  );
};

export default Wishlist;
