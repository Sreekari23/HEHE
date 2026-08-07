import { useState, createContext, useContext, memo } from 'react';

const CartContext = createContext();

const ProductList = () => {
  const { addToCart } = useContext(CartContext);
  const products = ['Laptop', 'Phone', 'Headphones'];
  return (
    <div>
      <h3>Products</h3>
      {products.map((p) => (
        <div key={p}>
          <span>{p}</span> <button onClick={() => addToCart(p)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
};

const Cart = () => {
  const { cart } = useContext(CartContext);
  return (
    <div>
      <h3>Cart Items</h3>
      <ul>{cart.map((item, index) => <li key={index}>{item}</li>)}</ul>
    </div>
  );
};

const Thirteen = () => {
  const [cart, setCart] = useState([]);
  const addToCart = (item) => setCart([...cart, item]);

  return (
    <CartContext.Provider value={{ cart, addToCart }}>
      <h2>Question 13: Shopping Cart Context</h2>
      <ProductList />
      <Cart />
    </CartContext.Provider>
  );
};

export default memo(Thirteen);
