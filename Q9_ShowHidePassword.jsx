import { useState, memo } from 'react';

const Nine = () => {
  const [show, setShow] = useState(false);
  const [password, setPassword] = useState('');

  return (
    <div>
      <h2>Question 9: Show/Hide Password</h2>
      <input
        type={show ? 'text' : 'password'}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button>
    </div>
  );
};

export default memo(Nine);
