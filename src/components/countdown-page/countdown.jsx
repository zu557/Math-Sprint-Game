import { useState, useEffect } from "react";
import './countdown.css';

export const Countdown = ({ setActiveComponent }) => {
  const [countdown, setCountdown] = useState('');

  useEffect(() => {
    // Start countdown when component mounts
    setCountdown('3');
    
    const timer1 = setTimeout(() => setCountdown('2'), 1000);
    const timer2 = setTimeout(() => setCountdown('1'), 2000);//2000 relative to ..?
    const timer3 = setTimeout(() => setCountdown('GO!'), 3000);
    const timer4 = setTimeout(() => setActiveComponent('Game'), 4000);

    // Cleanup timeouts if component unmounts
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      
    };
  }, [setActiveComponent]); // Dependency array

  return (
    <div className="card">
      <h1 className="countdown">{countdown}</h1>
    </div>
  );
};