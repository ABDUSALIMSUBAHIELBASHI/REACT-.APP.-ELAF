import React from 'react';
import { motion } from 'framer-motion';
import { FaUser, FaPhone, FaEnvelope, FaMapMarker } from 'react-icons/fa';

function Profile() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="page-content"
    >
      <h2 style={{ marginBottom: '20px', color: '#ffffff' }}>👤 Profile</h2>
      
      <div className="profile-container">
        <motion.div className="profile-header" whileHover={{ scale: 1.02 }}>
          <div className="profile-avatar">
            <FaUser size={80} />
          </div>
          <h2 style={{ color: '#ffffff' }}>ELAF</h2>
          <p style={{ color: '#8892b0' }}>MTN SMS Hub User</p>
        </motion.div>

        <div className="profile-details">
          <motion.div className="profile-item" whileHover={{ x: 5 }}>
            <FaPhone /> +250 739390715
          </motion.div>
          <motion.div className="profile-item" whileHover={{ x: 5 }}>
            <FaEnvelope /> user@mtn.com
          </motion.div>
          <motion.div className="profile-item" whileHover={{ x: 5 }}>
            <FaMapMarker /> Rwanda
          </motion.div>
        </div>

        <div className="profile-stats">
          <div className="profile-stat">
            <h3>0</h3>
            <p>Contacts</p>
          </div>
          <div className="profile-stat">
            <h3>0</h3>
            <p>Messages</p>
          </div>
          <div className="profile-stat">
            <h3>5G</h3>
            <p>Network</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default Profile;
