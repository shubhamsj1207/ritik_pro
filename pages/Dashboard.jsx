import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../auth/authslice';
import { NavLink, Routes, Route, useNavigate } from 'react-router-dom';
import UserProfile from './UserProfile';

import './Dashboard.css'; 
import DataList from './DataList';

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
        <div className="container-fluid">
          <span className="navbar-brand fw-bold">My React App</span>

          <div className="d-flex align-items-center">
            <span className="text-white me-3 fw-semibold">
              Welcome, {user?.name || 'User'}
            </span>
            <button onClick={handleLogout} className="btn btn-outline-light btn-sm">
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container-fluid py-4">

       
        <ul className="nav nav-pills justify-content-center mb-4">
          <li className="nav-item">
            <NavLink to="/dashboard/profile" className="nav-link" activeclassname="active">Profile</NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/dashboard/datalist" className="nav-link" activeclassname="active">Data List</NavLink>
          </li>
        </ul>

        {/* Routed Components in Card */}
        <div className="row justify-content-center">
          <div className="col-md-10 col-lg-8">
            <div className="card shadow rounded p-4 bg-white">
              <Routes>
                <Route path="profile" element={<UserProfile />} />
                <Route path="datalist" element={<DataList />} />
              </Routes>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
