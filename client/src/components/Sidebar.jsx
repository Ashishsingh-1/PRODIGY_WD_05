// client/src/components/Sidebar.jsx

import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FaHome, FaCompass, FaBell, FaUser, FaSignOutAlt, FaTimes } from 'react-icons/fa';

const Sidebar = ({ isOpen, closeSidebar }) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!user) return null;

  return (
    <>
      {/* Sidebar Wrapper */}
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        
        {/* 1. Header */}
        <div className="sidebar-logo">
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <h2>VibeStream</h2>
            <button className="close-btn" onClick={closeSidebar}>
              <FaTimes />
            </button>
          </div>
        </div>

        {/* 2. Navigation */}
        <nav className="sidebar-nav">
          <NavLink to="/" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
            <FaHome size={20} /> <span>Home</span>
          </NavLink>
          <NavLink to="/explore" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
            <FaCompass size={20} /> <span>Explore</span>
          </NavLink>
          <NavLink to="/notifications" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
            <FaBell size={20} /> <span>Notifications</span>
          </NavLink>
          <NavLink to={`/profile/${user.username}`} className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
            <FaUser size={20} /> <span>Profile</span>
          </NavLink>
        </nav>

        {/* 3. Footer (Profile & Logout) - MAKE SURE THIS IS INSIDE THE SIDEBAR DIV */}
        <div className="sidebar-footer">
          <div className="user-mini-profile" onClick={() => navigate(`/profile/${user.username}`)}>
            <div className="mini-avatar">{user.username[0].toUpperCase()}</div>
            <div className="mini-details">
              <h4>{user.username}</h4>
              <span>@{user.username.toLowerCase()}</span>
            </div>
          </div>
          
          <button className="logout-btn-text" onClick={handleLogout}>
            <FaSignOutAlt /> <span>Logout</span>
          </button>
        </div>

      </div>

      {/* Backdrop for Mobile */}
      {isOpen && <div className="backdrop" onClick={closeSidebar}></div>}
    </>
  );
};

export default Sidebar;