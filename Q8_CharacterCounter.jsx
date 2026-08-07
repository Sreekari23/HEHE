import { useState, memo } from 'react';

const Eight = () => {
  const [text, setText] = useState('');

  return (
    <div>
      <h2>Question 8: Character Counter</h2>
      <textarea value={text} onChange={(e) => setText(e.target.value)} />
      <p>Character count: {text.length}</p>
    </div>
  );
};

export default memo(Eight);
