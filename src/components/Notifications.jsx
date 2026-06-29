import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBell, FaCheck, FaTrash } from 'react-icons/fa';

function Notifications() {
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New Message', message: 'You have a new SMS message', time: '5 min ago', read: false },
    { id: 2, title: 'Network Update', message: '5G network is now available', time: '1 hour ago', read: false },
    { id: 3, title: 'Account Alert', message: 'Your account has been verified', time: '2 hours ago', read: true },
  ]);

  const markAsRead = (id) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(notif => notif.id !== id));
  };

  const markAllRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="page-content"
    >
      <div className="notifications-header">
        <h2 style={{ color: '#ffffff' }}>🔔 Notifications</h2>
        <button onClick={markAllRead} className="mark-all-btn">
          <FaCheck /> Mark All Read
        </button>
      </div>

      <div className="notifications-list">
        <AnimatePresence>
          {notifications.length === 0 ? (
            <motion.div 
              className="no-notifications"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <FaBell size={50} />
              <p>No notifications</p>
            </motion.div>
          ) : (
            notifications.map((notif) => (
              <motion.div
                key={notif.id}
                className={`notification-item ${notif.read ? 'read' : 'unread'}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                whileHover={{ x: 5 }}
              >
                <div className="notification-content">
                  <h4>{notif.title}</h4>
                  <p>{notif.message}</p>
                  <span className="notification-time">{notif.time}</span>
                </div>
                <div className="notification-actions">
                  {!notif.read && (
                    <button onClick={() => markAsRead(notif.id)} className="read-btn">
                      <FaCheck />
                    </button>
                  )}
                  <button onClick={() => deleteNotification(notif.id)} className="delete-btn">
                    <FaTrash />
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default Notifications;
