import React, { useState, useCallback } from "react";
import './../styles/App.css';

const SumCalculator = () => {
  const [inputValue, setInputValue] = useState('');
  const [sum, setSum] = useState(0);

  const calculateSumAsync = useCallback((number) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(number);
      }, 0);
    });
  }, []);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    
    const parsedNumber = parseInt(value, 10);
    
    if (!isNaN(parsedNumber) && value !== '') {
      calculateSumAsync(parsedNumber).then((newSum) => {
        setSum(prevSum => prevSum + newSum);
      });
    }
  };

  return (
    <div className="sum-calculator">
      <h2>Sum Calculator</h2>
      
      <div className="input-section">
        <input
          type="number"
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Enter a number"
          className="number-input"
        />
      </div>

      <div className="sum-section">
        <h3>Total Sum:</h3>
        <div className="sum-display">
          <span className="sum-value">{sum}</span>
        </div>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <div>
      <SumCalculator />
    </div>
  )
}

export default App;