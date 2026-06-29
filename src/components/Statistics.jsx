import React from 'react';
import { motion } from 'framer-motion';
import { FaChartBar, FaChartLine, FaChartPie } from 'react-icons/fa';

function Statistics() {
  const statsCards = [
    { icon: <FaChartBar />, title: 'Total Messages', value: '72', change: '+12%', color: '#00d4ff' },
    { icon: <FaChartLine />, title: 'Active Users', value: '156', change: '+8%', color: '#7b2ffc' },
    { icon: <FaChartPie />, title: 'Network Usage', value: '5G', change: '+5%', color: '#ffd93d' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="page-content"
    >
      <h2 style={{ marginBottom: '20px', color: '#ffffff' }}>📊 Statistics Dashboard</h2>

      <div className="stats-grid" style={{ marginBottom: '30px' }}>
        {statsCards.map((stat, index) => (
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
              <div className="stat-label">{stat.title}</div>
              <div style={{ fontSize: '12px', color: '#00ff88' }}>{stat.change}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <div style={{ 
        background: 'rgba(255,255,255,0.03)', 
        padding: '30px', 
        borderRadius: '15px', 
        border: '1px solid rgba(255,255,255,0.05)',
        textAlign: 'center'
      }}>
        <p style={{ color: '#8892b0' }}>📈 Charts will appear here</p>
        <p style={{ color: '#8892b0', fontSize: '14px' }}>Install recharts for full charts</p>
      </div>
    </motion.div>
  );
}

export default Statistics;
