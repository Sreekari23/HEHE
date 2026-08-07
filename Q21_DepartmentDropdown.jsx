import { useState, memo } from 'react';

const TwentyOne = () => {
  const [dept, setDept] = useState('');

  const messages = {
    HR: 'Human Resources manages employee relations.',
    Engineering: 'Engineering designs and builds software products.',
    Sales: 'Sales brings in revenue and client deals.'
  };

  return (
    <div>
      <h2>Question 21: Department Selector</h2>
      <select value={dept} onChange={(e) => setDept(e.target.value)}>
        <option value="">Select Department</option>
        <option value="HR">HR</option>
        <option value="Engineering">Engineering</option>
        <option value="Sales">Sales</option>
      </select>
      {dept && <p>{messages[dept]}</p>}
    </div>
  );
};

export default memo(TwentyOne);
