import { useState, memo } from 'react';

const Two = () => {
  const [text, setText] = useState('');
  const [list, setList] = useState([]);

  const handleAdd = () => {
    if (text.trim() === '') return;
    setList([...list, text]);
    setText('');
  };

  return (
    <div>
      <h2>Question 2: Add to List</h2>
      <input type="text" value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={handleAdd}>Add</button>
      <ul>
        {list.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default memo(Two);
