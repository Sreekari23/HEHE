import { useState, useReducer, memo } from 'react';

const todoReducer = (state, action) => {
  switch (action.type) {
    case 'ADD': return [...state, { id: Date.now(), text: action.payload, completed: false }];
    case 'TOGGLE': return state.map(t => t.id === action.payload ? { ...t, completed: !t.completed } : t);
    case 'DELETE': return state.filter(t => t.id !== action.payload);
    default: return state;
  }
};

const Twelve = () => {
  const [todos, dispatch] = useReducer(todoReducer, []);
  const [text, setText] = useState('');

  const handleAdd = () => {
    if (!text.trim()) return;
    dispatch({ type: 'ADD', payload: text });
    setText('');
  };

  return (
    <div>
      <h2>Question 12: Todo App with useReducer</h2>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={handleAdd}>Add Todo</button>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id} style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
            <span onClick={() => dispatch({ type: 'TOGGLE', payload: todo.id })}>{todo.text}</span>
            <button onClick={() => dispatch({ type: 'DELETE', payload: todo.id })}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default memo(Twelve);
