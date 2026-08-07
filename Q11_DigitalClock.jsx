import { useState, useEffect, memo } from 'react';

const Eleven = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <h2>Question 11: Digital Clock</h2>
      <h3>{time}</h3>
    </div>
  );
};

export default memo(Eleven);
