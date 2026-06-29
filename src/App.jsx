import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import DashboardLayout from './components/DashboardLayout';
import Home from './components/Home';
import Calendar from './components/Calendar';
import Calculator from './components/Calculator';
import Profile from './components/Profile';
import Notifications from './components/Notifications';
import Settings from './components/Settings';
import Statistics from './components/Statistics';
import SendSMS from './components/SendSMS';
import { Toaster } from 'react-hot-toast';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <div className="App">
        <Toaster 
          position="top-right"
          toastOptions={{
            style: {
              background: '#1a1f35',
              color: '#ffffff',
              border: '1px solid rgba(255,255,255,0.1)',
            },
          }}
        />
        <Routes>
          <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="/" element={isLoggedIn ? <Navigate to="/home" /> : <Navigate to="/login" />} />
          
          <Route path="/" element={isLoggedIn ? <DashboardLayout /> : <Navigate to="/login" />}>
            <Route path="home" element={<Home />} />
            <Route path="statistics" element={<Statistics />} />
            <Route path="sendsms" element={<SendSMS />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="calculator" element={<Calculator />} />
            <Route path="profile" element={<Profile />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
