import React, { useState } from 'react';
import api from '../../api';
import { useNavigate } from 'react-router-dom';
import './Register.css'
const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill in all fields.');
      return;
    }

    try {
      await api.post('/auth/register', formData);
      alert('Registration successful! Please login.');
      navigate('/login');  // Redirect to login page after registration
    } catch (error) {
      console.error('Registration error:', error);
      if(error.response.data.msg){
        alert(`Error registering. Error Msg: ${error.response.data.msg}`);
       }
      else if(error.response.data.errors[0].msg){
        alert(`Error registering. Error Msg: ${error.response.data.errors[0].msg}`);
      }else{
        alert(`Error registering`);
      }
      
    }
  };

  return (
    <div className="register-container">
      <form onSubmit={handleSubmit} className="register-form">
        <h2>Register</h2>

        {error && <p className="error-message">{error}</p>}

        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />
        <button type="submit" className="register-btn">
          Register
        </button>

        <div className="login-link">
          <p>Already have an account?</p>
          <a href="/login">Login</a>
        </div>
      </form>
    </div>
  );
};

export default Register;
