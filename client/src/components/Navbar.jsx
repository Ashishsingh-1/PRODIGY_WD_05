import React from 'react';
import { FaBars } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ toggleSidebar }) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleMenuClick = () => {
    console.log("Navbar: Hamburger Button Clicked!"); // Console me check karein
    if (toggleSidebar) {
      toggleSidebar();
    } else {
      console.error("Error: toggleSidebar function App.js se pass nahi hua!");
    }
  };

  return (
    <div className="top-navbar">
      <div className="nav-left">
        {/* Menu Button */}
        <button 
          className="menu-btn" 
          onClick={handleMenuClick} 
          style={{ cursor: 'pointer', zIndex: 1001 }} // Z-index fix
        >
          <FaBars size={24} />
        </button>
        
        <h2 className="logo" onClick={() => navigate('/')} style={{ marginLeft: '15px' }}>
          SocialApp 🚀
        </h2>
      </div>

      <div className="nav-right">
        {user && (
          <span className="nav-username">
            Hi, {user.username} 👋
          </span>
        )}
      </div>
    </div>
  );
};

export default Navbar;