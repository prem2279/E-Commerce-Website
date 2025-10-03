import './Navbar.css';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';  // Import AuthContext
import { useNavigate } from 'react-router-dom';  // For navigation

export default function Navbar() {
    const { user } = useContext(AuthContext);  // Get the user from AuthContext
    const navigate = useNavigate();  // For navigation

    const handleLoginClick = () => {
        if (user) {
            // If user is logged in, navigate to profile
            navigate('/profile');
        } else {
            // If not logged in, navigate to login page
            navigate('/login');
        }
    };

    const handleNavLinkClick = (e, path) => {
        if (!user) {
            // If not logged in, show alert and navigate to login page
            e.preventDefault();
            alert('Please log in to access this page');
            navigate('/login');
        }
    };

    return (
        <div>
            <nav className="navbar">
                <h1>PK Gold Ornaments</h1>
                <ul className="links">
                    <li><a href="/products">Products</a></li>
                    <li><a href="/cart" onClick={(e) => handleNavLinkClick(e, '/cart')}>Cart</a></li>
                    <li><a href="/wishlist" onClick={(e) => handleNavLinkClick(e, '/wishlist')}>Wishlist</a></li>
                    <li>
                        {/* Conditionally render Login/Profile */}
                        <button onClick={handleLoginClick}>
                            {user ? 'Profile' : 'Login'}
                        </button>
                    </li>
                </ul>
            </nav>
        </div>
    );
}