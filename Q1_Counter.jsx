import { useState, memo } from 'react';

const One = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Question 1: Counter</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
};

export default memo(One);
