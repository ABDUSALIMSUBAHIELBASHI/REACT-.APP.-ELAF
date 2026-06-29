import React from 'react';
import { motion } from 'framer-motion';
import { FaWallet, FaUsers, FaImage, FaEnvelope, FaClock } from 'react-icons/fa';

function Home() {
  const stats = [
    { icon: <FaWallet />, value: "1.00", label: "Balance", color: "#00d4ff" },
    { icon: <FaUsers />, value: "0", label: "Persons", color: "#7b2ffc" },
    { icon: <FaImage />, value: "0", label: "Images", color: "#ff6b6b" },
    { icon: <FaEnvelope />, value: "0", label: "Messages", color: "#ffd93d" },
    { icon: <FaClock />, value: "0", label: "Due Today", color: "#6bcb77" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="page-content"
    >
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            className="stat-card"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileHover={{ y: -10, boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}
          >
            <div className="stat-icon" style={{ color: stat.color }}>{stat.icon}</div>
            <div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="welcome-section"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <h2>👋 Welcome to MTN SMS Hub</h2>
        <p>Your central dashboard for managing all your MTN services. Stay connected with 5G network.</p>
        <div className="network-status">
          <span className="status-dot on"></span>
          <span>5G Network Active • MTN Rwanda</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default Home;
