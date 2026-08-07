import { useState, memo } from 'react';

const TwentyTwo = () => {
  const [marks, setMarks] = useState({ s1: 0, s2: 0, s3: 0, s4: 0, s5: 0 });

  const handleChange = (e) => setMarks({ ...marks, [e.target.name]: Number(e.target.value) });

  const total = Object.values(marks).reduce((acc, curr) => acc + curr, 0);
  const average = total / 5;

  return (
    <div>
      <h2>Question 22: Marks Calculator</h2>
      {['s1', 's2', 's3', 's4', 's5'].map((sub, i) => (
        <div key={sub}>
          Subject {i + 1}: <input name={sub} type="number" value={marks[sub]} onChange={handleChange} />
        </div>
      ))}
      <p>Total Marks: {total}</p>
      <p>Average Marks: {average}</p>
    </div>
  );
};

export default memo(TwentyTwo);
