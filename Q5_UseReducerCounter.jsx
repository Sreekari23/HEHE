import { useReducer, memo } from 'react';

const reducer = (state, action) => {
  switch (action.type) {
    case 'INC1': return state + 1;
    case 'INC5': return state + 5;
    case 'DEC1': return state - 1;
    case 'RESET': return 0;
    default: return state;
  }
};

const Five = () => {
  const [count, dispatch] = useReducer(reducer, 0);

  return (
    <div>
      <h2>Question 5: useReducer Counter</h2>
      <p>Count: {count}</p>
      <button onClick={() => dispatch({ type: 'INC1' })}>+1</button>
      <button onClick={() => dispatch({ type: 'INC5' })}>+5</button>
      <button onClick={() => dispatch({ type: 'DEC1' })}>-1</button>
      <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
    </div>
  );
};

export default memo(Five);
