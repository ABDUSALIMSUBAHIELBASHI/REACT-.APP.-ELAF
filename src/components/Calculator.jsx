import React, { useState } from 'react';
import { motion } from 'framer-motion';

function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [newNumber, setNewNumber] = useState(true);

  const inputNumber = (num) => {
    if (newNumber) {
      setDisplay(String(num));
      setNewNumber(false);
    } else {
      setDisplay(display + num);
    }
  };

  const inputOperation = (op) => {
    const current = parseFloat(display);
    if (previousValue !== null) {
      calculate();
    } else {
      setPreviousValue(current);
    }
    setOperation(op);
    setNewNumber(true);
  };

  const calculate = () => {
    const current = parseFloat(display);
    let result = 0;
    switch (operation) {
      case '+': result = previousValue + current; break;
      case '-': result = previousValue - current; break;
      case '*': result = previousValue * current; break;
      case '/': result = previousValue / current; break;
      default: return;
    }
    setDisplay(String(result));
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const buttons = [
    ['7', '8', '9', '/'],
    ['4', '5', '6', '*'],
    ['1', '2', '3', '-'],
    ['0', '.', '=', '+']
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="page-content"
    >
      <h2 style={{ marginBottom: '20px', color: '#ffffff' }}>🧮 Calculator</h2>
      
      <div className="calculator-container">
        <div className="calculator-display">{display}</div>
        <button className="calculator-clear" onClick={clear}>C</button>
        <div className="calculator-buttons">
          {buttons.map((row, rowIndex) => (
            <div key={rowIndex} className="calculator-row">
              {row.map((btn, colIndex) => (
                <motion.button
                  key={colIndex}
                  className={`calculator-btn ${['+', '-', '*', '/'].includes(btn) ? 'operator' : ''} ${btn === '=' ? 'equals' : ''}`}
                  onClick={() => {
                    if (btn === '=') calculate();
                    else if (['+', '-', '*', '/'].includes(btn)) inputOperation(btn);
                    else inputNumber(btn);
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {btn}
                </motion.button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default Calculator;
