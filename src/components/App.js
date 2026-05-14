import React, { useState, useCallback } from "react";
import './../styles/App.css';

const SumCalculator = () => {
  const [inputValue, setInputValue] = useState('');
  const [sum, setSum] = useState(0);
  const [lastValue, setLastValue] = useState(0);
  const [lastAction, setLastAction] = useState('');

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
    
    const newNumber = parseInt(value, 10) || 0;
    
    // Up arrow or increase - add to sum
    if (newNumber > lastValue) {
      const difference = newNumber - lastValue;
      calculateSumAsync(newNumber).then((num) => {
        setSum(prevSum => prevSum + num);
        setLastAction(`Added +${num}`);
        setTimeout(() => setLastAction(''), 1000);
      });
    } 
    // Down arrow or decrease - subtract from sum
    else if (newNumber < lastValue) {
      const difference = lastValue - newNumber;
      calculateSumAsync(lastValue).then((num) => {
        setSum(prevSum => prevSum - num);
        setLastAction(`Subtracted -${num}`);
        setTimeout(() => setLastAction(''), 1000);
      });
    }
    
    setLastValue(newNumber);
  };

  return (
    <div className="sum-calculator" style={{ padding: "20px" }}>
      <h2>Sum Calculator</h2>
      
      <div className="input-section">
        <input
          type="number"
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Enter a number"
          className="number-input"
          style={{ padding: "10px", fontSize: "16px" }}
        />
    
      </div>

      <div className="sum-section">
        <h3>Total Sum:</h3>
        <div className="sum-display">
          <span className="sum-value">
            {sum}
          </span>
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
  );
};

export default App;