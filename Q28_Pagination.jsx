import { useState, memo } from 'react';

const items = Array.from({ length: 20 }, (_, i) => `Item ${i + 1}`);

const TwentyEight = () => {
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  const startIndex = (page - 1) * itemsPerPage;
  const currentItems = items.slice(startIndex, startIndex + itemsPerPage);
  const totalPages = Math.ceil(items.length / itemsPerPage);

  return (
    <div>
      <h2>Question 28: Pagination</h2>
      <ul>
        {currentItems.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
      <button onClick={() => setPage(page - 1)} disabled={page === 1}>Previous</button>
      <span> Page {page} of {totalPages} </span>
      <button onClick={() => setPage(page + 1)} disabled={page === totalPages}>Next</button>
    </div>
  );
};

export default memo(TwentyEight);
