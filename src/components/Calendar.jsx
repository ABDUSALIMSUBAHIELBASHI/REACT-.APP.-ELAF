import React, { useState } from 'react';
import { motion } from 'framer-motion';

function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month, 1).getDay();
  };

  const days = [];
  const totalDays = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);

  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }
  for (let i = 1; i <= totalDays; i++) {
    days.push(i);
  }

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="page-content"
    >
      <h2 style={{ marginBottom: '20px', color: '#ffffff' }}>📅 Calendar</h2>
      
      <div className="calendar-header">
        <button onClick={prevMonth} className="calendar-nav">← Prev</button>
        <h3 style={{ color: '#00d4ff' }}>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h3>
        <button onClick={nextMonth} className="calendar-nav">Next →</button>
      </div>

      <div className="calendar-grid">
        {weekDays.map((day, index) => (
          <div key={index} className="calendar-weekday">{day}</div>
        ))}
        {days.map((day, index) => (
          <motion.div
            key={index}
            className={`calendar-day ${day === selectedDate ? 'selected' : ''} ${day ? '' : 'empty'}`}
            onClick={() => setSelectedDate(day)}
            whileHover={{ scale: day ? 1.05 : 1 }}
            transition={{ duration: 0.2 }}
          >
            {day}
          </motion.div>
        ))}
      </div>
      
      {selectedDate && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginTop: '20px', padding: '15px', background: 'rgba(0,212,255,0.1)', borderRadius: '10px' }}
        >
          <p style={{ color: '#00d4ff' }}>
            Selected: {monthNames[currentDate.getMonth()]} {selectedDate}, {currentDate.getFullYear()}
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}

export default Calendar;
