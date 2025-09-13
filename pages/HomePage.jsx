import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';  // You’ll write custom CSS here

const HomePage = () => {
  return (
    <div className="hero-container">
      <div className="glass-content text-center">
        <h1 className="display-3 fw-bold mb-3">Welcome to CodeBetter 🚀</h1>
        <p className="lead mb-5">Simple. Fast. Secure. Start your journey with us today.</p>

        <div className="d-flex justify-content-center gap-4">
          <Link to="/login" className="btn btn-lg btn-primary rounded-pill px-5 shadow-sm">Login</Link>
          <Link to="/registeration" className="btn btn-lg btn-outline-light rounded-pill px-5 shadow-sm">Register</Link>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
