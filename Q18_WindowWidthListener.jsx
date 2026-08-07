import { useState, useEffect, memo } from 'react';

const Eighteen = () => {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div>
      <h2>Question 18: Live Window Width</h2>
      <p>Current Window Width: {width}px</p>
    </div>
  );
};

export default memo(Eighteen);
