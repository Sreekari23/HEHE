import { useState, createContext, useContext, memo } from 'react';

const AuthContext = createContext();

const Navbar = () => {
  const { user } = useContext(AuthContext);
  return <nav>Navbar - Logged in as: {user || 'Guest'}</nav>;
};

const Profile = () => {
  const { user } = useContext(AuthContext);
  return <div>Profile Page - User: {user}</div>;
};

const Twenty = () => {
  const [user, setUser] = useState('');
  const [input, setInput] = useState('');

  return (
    <AuthContext.Provider value={{ user }}>
      <h2>Question 20: Global Auth Context</h2>
      <Navbar />
      {!user ? (
        <div>
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Username" />
          <button onClick={() => setUser(input)}>Login</button>
        </div>
      ) : (
        <Profile />
      )}
    </AuthContext.Provider>
  );
};

export default memo(Twenty);
