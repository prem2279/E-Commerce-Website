import Navbar from "../Navbar/Navbar";

import React, { useState, useEffect,useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {getProductsData} from '../../data/datastore';
import './ProductDetails.css';
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';
import { AuthContext } from '../../context/AuthContext';
import api from '../../api';

function ProductDetails () {

  const { user } = useContext(AuthContext);  // Use AuthContext to check if the user is authenticated
  const apiURL = process.env.REACT_APP_API_URL;
  //console.log(${apiURL}); // Outputs the API URL defined in the .env file
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [cartItems, setCartItems] = useState([])
  useEffect(() => {
        // Fetch product based on the id from the URL
        const productDetail = getProductsData()?.find((item) => item.id === parseInt(id));
        console.log(id,"cgcgh",productDetail)
        setProduct(productDetail);
      }, [id]);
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
//   const { id } = useParams();
//   const [product, setProduct] = useState(null);
//   const navigate = useNavigate();
//   const apiURL = process.env.REACT_APP_API_URL;
// //   const [cartItems, setCartItems] = useState(() => {
// //     const storedCart = sessionStorage.getItem('myCart');
// //     return storedCart ? JSON.parse(storedCart) : []; 
// //   });

// //   const [wishlistItems, setWishlistItems] = useState(() => {
// //     const storedWishlist = sessionStorage.getItem('myWishList');
// //     return storedWishlist ? JSON.parse(storedWishlist) : []; 
// //   });

// //   // used chat-gpt for this componet
//   useEffect(() => {
//     // Fetch product based on the id from the URL
//     const productDetail = getProductsData()?.find((item) => item.id === parseInt(id));
//     console.log(id,"cgcgh",productDetail)
//     setProduct(productDetail);
//   }, [id]);
// //  // below use effect is to update cart and wishlist to session storage when ever there is chage in the cart items and wishlist items
// //   useEffect(() => {
// //     sessionStorage.setItem('myCart', JSON.stringify(cartItems));
// //     sessionStorage.setItem('myWishList', JSON.stringify(wishlistItems));
// //   }, [cartItems, wishlistItems]); // In this array if the objects are changed the useeffect will trigger
  
// const [userId, setUserId] = useState('');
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

//     // Fetch the wishlist items from the database
//     const fetchWishlist = async () => {
//       try {
//         const response = await axios.get(`${apiURL}/wishlist/${sessionId}`);
//         setWishlistItems(response.data.products || []);
//       } catch (error) {
//         console.error('Error fetching wishlist:', error);
//       }
//       renderCart = true;
//     };

//     const fetchCartlist = async () => {
//       try {
//         const response = await axios.get(`${apiURL}/cart/${sessionId}`);
//         setCartItems(response.data.products || []);
//       } catch (error) {
//         console.error('Error fetching wishlist:', error);
//       }
//       renderWishlist = true;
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


//   const addToCart = (product) => {
//     let updatedCart;
//     updatedCart = [...cartItems, { ...product, quantity: 1 }]
//     setCartItems(updatedCart);
//     console.log(" else called", cartItems);

//   };

//   const addRemoveWishlist = (product) => {
//     if (!wishlistItems.find((item) => item.id === product.id)) {
//       setWishlistItems([...wishlistItems, product]);
//     }else{
//       setWishlistItems(wishlistItems.filter((item)=>item.id !== product.id))
//     }
    
//   };

//   const increaseQuantity = (productId) => {

//     let updatedCart
//     updatedCart = cartItems.map((item) => {
//       console.log(item);
//       return item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
//     }
//     )
//     setCartItems(updatedCart);
//   };

//   // Decrement quantity
//   const decreaseQuantity = (productId) => {
//     const updatedCart = cartItems.map((item) =>
//       item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
//     );
//     // If the quantity becomes 0, remove the item from the cart
//     setCartItems(updatedCart.filter((item) => item.quantity > 0));
//   };

  if (!product) {
    return <div>Loading...</div>;
  }

  
  return (
    <>
    <Navbar/>
    <div className="product-details">
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="details-content">
        <h2>{product.name}</h2>
        <p className="price">${product.price}</p>
        <p className="description">{product.description}</p>
        <div className="action-buttons">
                  <div>
                    {cartItems?.find((item) => item.id === product.id) ? (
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
        <button onClick={() => navigate('/products')} className="back-button">
          Back to Products
        </button>
      </div>
    </div>
    </>
  );
};

export default ProductDetails;

