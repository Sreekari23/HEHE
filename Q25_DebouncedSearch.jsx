import { useState, useEffect, memo } from 'react';

const TwentyFive = () => {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedQuery(query), 500);
    return () => clearTimeout(handler);
  }, [query]);

  return (
    <div>
      <h2>Question 25: Debounced Search Input</h2>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Type to search..." />
      <p>Debounced Output: {debouncedQuery}</p>
    </div>
  );
};

export default memo(TwentyFive);
