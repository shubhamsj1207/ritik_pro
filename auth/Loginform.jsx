import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {loginuser,clearError,clearMessage} from './authSlice'
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, message, token } = useSelector(state => state.auth);

  const [logindata, setdata] = useState({
    email: '',
    password: ''
  });

  const tokenStorage = token || localStorage.getItem('token');

  useEffect(() => {
    if (message === 'login successful' && tokenStorage) {
      localStorage.setItem('token', tokenStorage);
     console.log('token :',tokenStorage)
      navigate('/dashboard');
    }
  }, [message, tokenStorage, navigate]);

  useEffect(() => {
    return () => {
      dispatch(clearError());
      dispatch(clearMessage());
    };
  }, [dispatch]);

  const handlechange = (e) => {
    setdata(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handlesubmit = (e) => {
    e.preventDefault();
    dispatch(loginuser(logindata));
  };

  return (
    <div className="container d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="card shadow p-4" style={{ maxWidth: '400px', width: '100%' }}>
        <h3 className="text-center mb-4">Login</h3>
        <form onSubmit={handlesubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email address</label>
            <input
              name="email"
              type="email"
              className="form-control"
              id="email"
              value={logindata.email}
              placeholder="Enter your email"
              onChange={handlechange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              name="password"
              type="password"
              className="form-control"
              id="password"
              value={logindata.password}
              placeholder="Enter your password"
              onChange={handlechange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>

          {message && <div className="alert alert-success mt-3 p-2 text-center">{message}</div>}
          {error && <div className="alert alert-danger mt-3 p-2 text-center">{error}</div>}
        </form>
      </div>
    </div>
  );
};

export default LoginForm;

