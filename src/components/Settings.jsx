import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaToggleOn, FaToggleOff, FaUser, FaGlobe } from 'react-icons/fa';

function Settings() {
  const [settings, setSettings] = useState({
    darkMode: true,
    notifications: true,
    autoUpdate: false,
  });

  const toggleSetting = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const settingsGroups = [
    {
      title: 'General',
      icon: <FaUser />,
      items: [
        { key: 'darkMode', label: 'Dark Mode', description: 'Enable dark theme' },
        { key: 'notifications', label: 'Notifications', description: 'Receive notifications' },
        { key: 'autoUpdate', label: 'Auto Update', description: 'Automatically update' },
      ]
    },
    {
      title: 'Preferences',
      icon: <FaGlobe />,
      items: [
        { key: 'language', label: 'Language', description: 'English', type: 'select' },
        { key: 'privacy', label: 'Privacy', description: 'Public', type: 'select' },
      ]
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="page-content"
    >
      <h2 style={{ marginBottom: '20px', color: '#ffffff' }}>⚙️ Settings</h2>

      {settingsGroups.map((group, groupIndex) => (
        <motion.div 
          key={groupIndex} 
          className="settings-group"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: groupIndex * 0.1 }}
        >
          <h3>{group.icon} {group.title}</h3>
          {group.items.map((item, itemIndex) => (
            <motion.div 
              key={itemIndex} 
              className="settings-item"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              <div className="settings-item-info">
                <span className="settings-label">{item.label}</span>
                <span className="settings-description">{item.description}</span>
              </div>
              <div className="settings-item-control">
                {item.type === 'select' ? (
                  <select className="settings-select">
                    <option>Option 1</option>
                    <option>Option 2</option>
                    <option>Option 3</option>
                  </select>
                ) : (
                  <button
                    className="settings-toggle"
                    onClick={() => toggleSetting(item.key)}
                  >
                    {settings[item.key] ? (
                      <FaToggleOn color="#00d4ff" size={30} />
                    ) : (
                      <FaToggleOff color="#8892b0" size={30} />
                    )}
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      ))}
    </motion.div>
  );
}

export default Settings;
