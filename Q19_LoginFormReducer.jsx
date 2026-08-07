import { useReducer, memo } from 'react';

const initialState = { name: '', password: '', isLoggedIn: false };

const reducer = (state, action) => {
  switch (action.type) {
    case 'FIELD': return { ...state, [action.field]: action.value };
    case 'LOGIN': return { ...state, isLoggedIn: true };
    case 'LOGOUT': return { ...initialState };
    default: return state;
  }
};

const Nineteen = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  if (state.isLoggedIn) {
    return (
      <div>
        <h2>Question 19: Login Form</h2>
        <p>Welcome, {state.name}!</p>
        <button onClick={() => dispatch({ type: 'LOGOUT' })}>Logout</button>
      </div>
    );
  }

  return (
    <div>
      <h2>Question 19: Login Form</h2>
      <input placeholder="Name" value={state.name} onChange={(e) => dispatch({ type: 'FIELD', field: 'name', value: e.target.value })} /><br />
      <input type="password" placeholder="Password" value={state.password} onChange={(e) => dispatch({ type: 'FIELD', field: 'password', value: e.target.value })} /><br />
      <button onClick={() => dispatch({ type: 'LOGIN' })}>Login</button>
    </div>
  );
};

export default memo(Nineteen);
