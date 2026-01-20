import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// --- COMPONENTS ---
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

// --- PAGES ---
import Home from './pages/Home';
import Login from './pages/Login'; 
import Profile from './pages/Profile';
// 👇 Yahan hum real pages import kar rahe hain
import Explore from './pages/Explore'; 
import Notifications from './pages/Notifications';

// --- STYLES ---
import './App.css';

// --- PROTECTED ROUTE COMPONENT ---
const ProtectedRoute = ({ children }) => {
  const user = localStorage.getItem('user');
  return user ? children : <Navigate to="/login" />;
};

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <Router>
      <Toaster position="top-center" />
      
      <div className="app-layout">
        <Routes>
          {/* LOGIN ROUTE */}
          <Route path="/login" element={<Login />} />
          
          {/* PROTECTED ROUTES */}
          <Route path="/*" element={
            <ProtectedRoute>
              {/* Desktop Sidebar & Mobile Drawer */}
              <Sidebar isOpen={isSidebarOpen} closeSidebar={closeSidebar} />
              
              {/* Main Content Area */}
              <div className="main-content">
                
                {/* Mobile Navbar */}
                <div className="mobile-nav-wrapper">
                    <Navbar toggleSidebar={toggleSidebar} />
                </div>

                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/explore" element={<Explore />} />
                  <Route path="/notifications" element={<Notifications />} />
                  <Route path="/profile/:username" element={<Profile />} />
                </Routes>
              </div>

            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;