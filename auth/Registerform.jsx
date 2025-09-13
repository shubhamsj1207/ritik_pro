import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { registerUser, clearError, clearMessage } from "./authslice";
import './Registerform.css';  

const Registerform = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error, message } = useSelector(state => state.auth);

  const [registerformdata, setFromData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    gender: 'Male'
  });

  useEffect(() => {
    if (message === 'registration successful') {
      const timer = setTimeout(() => {
        dispatch(clearMessage());
        navigate('/login');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [message, dispatch, navigate]);


  useEffect(() => {
    if (message === 'registration successful') {
      const timer = setTimeout(() => {
        dispatch(clearMessage());
        navigate('/login');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [message, dispatch, navigate]);

  useEffect(() => {
    return () => {
      dispatch(clearError());
      dispatch(clearMessage());
    };
  }, [dispatch]);

  const handleChange = (e) => {
    setFromData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(registerUser(registerformdata));
  };

  return (
    <div className="register-container">
      <div className="register-card p-5">
        <h2 className="text-center mb-2 brand-name">Create Your Account</h2>
        <p className="text-center text-muted mb-4 small-text">
          Join us and take the first step toward something amazing.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="form-floating mb-3">
            <input
              type="text"
              name="name"
              className="form-control"
              id="floatingName"
              placeholder="Full Name"
              value={registerformdata.name}
              onChange={handleChange}
              required
            />
            <label htmlFor="floatingName">Full Name</label>
          </div>

          <div className="form-floating mb-3">
            <input
              type="tel"
              name="phone"
              className="form-control"
              id="floatingPhone"
              placeholder="Phone Number"
              value={registerformdata.phone}
              onChange={handleChange}
              required
            />
            <label htmlFor="floatingPhone">Phone Number</label>
          </div>

          <div className="form-floating mb-3">
            <input
              type="email"
              name="email"
              className="form-control"
              id="floatingEmail"
              placeholder="name@example.com"
              value={registerformdata.email}
              onChange={handleChange}
              required
            />
            <label htmlFor="floatingEmail">Email Address</label>
          </div>

          <div className="form-floating mb-3">
            <input
              type="password"
              name="password"
              className="form-control"
              id="floatingPassword"
              placeholder="Password"
              value={registerformdata.password}
              onChange={handleChange}
              required
            />
            <label htmlFor="floatingPassword">Password</label>
          </div>

          <div className="form-floating mb-4">
            <select
              className="form-select"
              name="gender"
              id="floatingGender"
              value={registerformdata.gender}
              onChange={handleChange}
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
            <label htmlFor="floatingGender">Gender</label>
          </div>

          <button type="submit" className="btn btn-decent w-100 py-2 rounded-pill shadow-sm">
            {loading ? 'Registering...' : 'Register'}
          </button>

          {message && (
            <div className="alert alert-success mt-3 text-center rounded-pill p-2">
              {message}
            </div>
          )}

          {error && (
            <div className="alert alert-danger mt-3 text-center rounded-pill p-2">
              {error}
            </div>
          )}

        </form>
      </div>
    </div>
  );
};

export default Registerform;
