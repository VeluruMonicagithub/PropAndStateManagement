import React, { useState } from 'react';
const Calculator = () => {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [operation, setOperation] = useState('Add');
  const [history, setHistory] = useState([]);
  const handleCalculation = () => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);
    if (isNaN(n1) || isNaN(n2)) {
      alert("Please enter valid numbers");
      return;
    }
    let result = 0;
    switch (operation) {
      case 'Add':
        result = n1 + n2;
        break;
      case 'Subtract':
        result = n1 - n2;
        break;
      case 'Multiply':
        result = n1 * n2;
        break;
      default:
        result = 0;
    }
    const calculationEntry = `${n1} ${operation === 'Add' ? '+' : operation === 'Subtract' ? '-' : '*'} ${n2} = ${result}`;
    setHistory([calculationEntry, ...history]);
    setNum1('');
    setNum2('');
  };
  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', maxWidth: '300px' }}>
      <h3>React Calculator</h3>
      <div style={{ marginBottom: '10px' }}>
        <input 
          type="number" 
          placeholder="First Number" 
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <input 
          type="number" 
          placeholder="Second Number" 
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <select value={operation} onChange={(e) => setOperation(e.target.value)}>
          <option value="Add">Add</option>
          <option value="Subtract">Subtract</option>
          <option value="Multiply">Multiply</option>
        </select>
      </div>
      <button onClick={handleCalculation}>Perform Action</button>
      <hr />
      <h4>Results History</h4>
      <ul>
        {history.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};
export default Calculator;