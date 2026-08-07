import { useEffect, useRef, memo } from 'react';

const Three = () => {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div>
      <h2>Question 3: Auto Focus Password Input</h2>
      <input ref={inputRef} type="password" placeholder="Enter password..." />
    </div>
  );
};

export default memo(Three);
