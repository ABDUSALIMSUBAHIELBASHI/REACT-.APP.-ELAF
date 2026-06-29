import React, { useState, useEffect } from 'react';
import { useNavigate, NavLink, Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaHome, FaCalendarAlt, FaCalculator, FaUser, FaBell, FaCog,
  FaSignOutAlt, FaBars, FaTimes, FaChartBar, FaPaperPlane
} from 'react-icons/fa';

function DashboardLayout() {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    navigate('/login');
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const navItems = [
    { id: 'home', icon: <FaHome />, label: 'Home', path: '/home' },
    { id: 'statistics', icon: <FaChartBar />, label: 'Statistics', path: '/statistics' },
    { id: 'sendsms', icon: <FaPaperPlane />, label: 'Send SMS', path: '/sendsms' },
    { id: 'calendar', icon: <FaCalendarAlt />, label: 'Calendar', path: '/calendar' },
    { id: 'calculator', icon: <FaCalculator />, label: 'Calculator', path: '/calculator' },
    { id: 'profile', icon: <FaUser />, label: 'Profile', path: '/profile' },
    { id: 'notifications', icon: <FaBell />, label: 'Notifications', path: '/notifications' },
    { id: 'settings', icon: <FaCog />, label: 'Settings', path: '/settings' },
  ];

  return (
    <div className="dashboard">
      <div className={`sidebar ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <span>📱</span>
          <span className="brand-text">MTN Hub</span>
        </div>
        
        {navItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) => 
              `sidebar-link ${isActive ? 'active' : ''}`
            }
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              className="sidebar-item"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span className="sidebar-label">{item.label}</span>
              {item.id === 'home' && (
                <span className="sidebar-badge">5G</span>
              )}
            </motion.div>
          </NavLink>
        ))}
        
        <div className="sidebar-footer">
          <button className="logout-btn-sidebar" onClick={handleLogout}>
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </div>

      <div className="main-content">
        <div className="dashboard-header">
          <div className="header-left">
            <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
              {mobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
            <div>
              <h1>📱 MTN SMS Hub · <span>5G</span></h1>
              <p className="header-time">{currentTime} • System Online</p>
            </div>
          </div>
          <div className="header-right">
            <span className="connection-status">
              <span className="status-dot on"></span>
              Connected
            </span>
            <button className="logout-btn" onClick={handleLogout}>
              <FaSignOutAlt /> Logout
            </button>
          </div>
        </div>

        <div className="page-content-wrapper">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout;
