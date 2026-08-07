import { useReducer, memo } from 'react';

const initialState = { theme: 'light', unreadCount: 5 };

const reducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_THEME': return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };
    case 'CLEAR_NOTIFICATIONS': return { ...state, unreadCount: 0 };
    default: return state;
  }
};

const TwentySix = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <h2>Question 26: Combined useReducer</h2>
      <p>Theme: {state.theme}</p>
      <p>Unread Count: {state.unreadCount}</p>
      <button onClick={() => dispatch({ type: 'TOGGLE_THEME' })}>Toggle Theme</button>
      <button onClick={() => dispatch({ type: 'CLEAR_NOTIFICATIONS' })}>Clear Notifications</button>
    </div>
  );
};

export default memo(TwentySix);
