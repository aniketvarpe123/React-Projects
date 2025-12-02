import './App.css';
import React, { useState } from 'react';

function App() {
  const [weight, setWeight] = useState('');
  const [height,setHeight]=useState('');
  const [bmi,setBmi]=useState('');
  const [message,setMessage]=useState('');
  
  const calculateBmi = (e) => {
    e.preventDefault();
    const weightKg = parseFloat(weight);
    const heightCm = parseFloat(height);
    if (isNaN(weightKg) || isNaN(heightCm) || weightKg <= 0 || heightCm <= 0) {
      setMessage('Please enter valid weight (kg) and height (cm)');
      setBmi('');
      return;
    }
    // height is provided in centimeters; convert to meters for the BMI formula
    const heightM = heightCm / 100;
    const bmiValue = weightKg / (heightM * heightM);
    const roundedBmi = bmiValue.toFixed(2);
    setBmi(roundedBmi);

    // set a message according to bmi
    if (bmiValue < 18.5) setMessage('Underweight');
    else if (bmiValue >= 18.5 && bmiValue < 24.9) setMessage('Normal weight');
    else if (bmiValue >= 24.9 && bmiValue < 29.9) setMessage('Overweight');
    else setMessage('Obese');
  };

  const resetForm = (e) => {
    // prevent form submission if triggered from a button with type='submit'
    if (e && e.preventDefault) e.preventDefault();
    setWeight('');
    setHeight('');
    setBmi('');
    setMessage('');
  };
  return (
    <div className="App">
      <div className='container'>
        <h2>BMI Calculator</h2>
        <form onSubmit={calculateBmi}>
          <div>
            <label>Weight (kg)</label>
            <input
              type="number"
              step="0.1"
              placeholder="Enter weight in kg"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>

          <div>
            <label>Height (cm)</label>
            <input
              type="number"
              step="0.1"
              placeholder="Enter height in centimeters"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
          </div>

          <div>
            <button className='btn' type='submit'>Calculate BMI</button>
            <button className='btn btn-outline' onClick={resetForm} type='button'>Reset</button>
          </div>

         <div className='center'>
           <h3>Your BMI is: {bmi} </h3> 
           <p>{message}</p>



         </div>



        </form>


      </div>


    </div>
  );
}

export default App;
