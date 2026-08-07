import { useState, memo } from 'react';

const names = ['Alice', 'Bob', 'Charlie', 'David', 'Eva', 'Frank'];

const Fourteen = () => {
  const [search, setSearch] = useState('');

  const filteredNames = names.filter((name) =>
    name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Question 14: Search Filter</h2>
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." />
      <ul>
        {filteredNames.map((name, index) => <li key={index}>{name}</li>)}
      </ul>
    </div>
  );
};

export default memo(Fourteen);
