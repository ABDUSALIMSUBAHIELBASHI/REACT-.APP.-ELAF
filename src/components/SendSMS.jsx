import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaPaperPlane, FaUser } from 'react-icons/fa';

function SendSMS() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');
  const [charCount, setCharCount] = useState(0);
  const [isSending, setIsSending] = useState(false);

  const handleSend = () => {
    if (!phoneNumber || !message) {
      alert('Please fill in all fields');
      return;
    }
    
    setIsSending(true);
    setTimeout(() => {
      alert(`✅ SMS sent to ${phoneNumber}!`);
      setMessage('');
      setCharCount(0);
      setIsSending(false);
    }, 1500);
  };

  const contacts = [
    { id: 1, name: 'John Doe', phone: '+250 788123456' },
    { id: 2, name: 'Jane Smith', phone: '+250 788654321' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="page-content"
    >
      <h2 style={{ marginBottom: '20px', color: '#ffffff' }}>📤 Send SMS</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ 
            background: 'rgba(255,255,255,0.03)', 
            padding: '30px', 
            borderRadius: '15px', 
            border: '1px solid rgba(255,255,255,0.05)'
          }}
        >
          <div style={{ marginBottom: '20px' }}>
            <label style={{ color: '#8892b0', display: 'block', marginBottom: '8px' }}>
              <FaPhone /> Phone Number
            </label>
            <input
              type="text"
              placeholder="+250 788 123 456"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              style={{
                width: '100%',
                padding: '12px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                color: 'white',
                fontSize: '16px'
              }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ color: '#8892b0', display: 'block', marginBottom: '8px' }}>
              <FaEnvelope /> Message
            </label>
            <textarea
              placeholder="Type your message..."
              maxLength="160"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setCharCount(e.target.value.length);
              }}
              style={{
                width: '100%',
                padding: '12px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                color: 'white',
                fontSize: '16px',
                minHeight: '120px',
                resize: 'vertical'
              }}
            />
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              marginTop: '8px',
              color: charCount > 140 ? '#ff6b6b' : '#8892b0'
            }}>
              <span>{charCount}/160 characters</span>
            </div>
          </div>

          <button
            onClick={handleSend}
            disabled={isSending}
            style={{
              width: '100%',
              padding: '15px',
              background: isSending ? '#8892b0' : 'linear-gradient(135deg, #00d4ff, #7b2ffc)',
              border: 'none',
              borderRadius: '10px',
              color: 'white',
              fontSize: '16px',
              fontWeight: '600',
              cursor: isSending ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s'
            }}
          >
            {isSending ? 'Sending...' : <><FaPaperPlane /> Send SMS</>}
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{ 
            background: 'rgba(255,255,255,0.03)', 
            padding: '20px', 
            borderRadius: '15px', 
            border: '1px solid rgba(255,255,255,0.05)'
          }}
        >
          <h4 style={{ color: '#8892b0', marginBottom: '15px' }}><FaUser /> Contacts</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {contacts.map(contact => (
              <motion.div
                key={contact.id}
                whileHover={{ x: 5 }}
                style={{
                  padding: '12px',
                  background: 'rgba(255,255,255,0.03)',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
                onClick={() => setPhoneNumber(contact.phone)}
              >
                <div style={{ fontWeight: '500' }}>{contact.name}</div>
                <div style={{ color: '#8892b0', fontSize: '14px' }}>{contact.phone}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default SendSMS;
