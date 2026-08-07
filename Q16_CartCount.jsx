import { useState, memo } from 'react';

const Sixteen = () => {
  const [count, setCount] = useState(0);
  const products = ['Shirt', 'Pants', 'Shoes'];

  return (
    <div>
      <h2>Question 16: Product Cart Count</h2>
      <p>Cart Total Items: {count}</p>
      {products.map((item) => (
        <div key={item}>
          <span>{item} </span>
          <button onClick={() => setCount(count + 1)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
};

export default memo(Sixteen);
