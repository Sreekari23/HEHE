import { useState, createContext, useContext, memo } from 'react';

const ThemeContext = createContext();

const Header = () => {
  const { theme } = useContext(ThemeContext);
  return <h3>Header Mode: {theme}</h3>;
};

const Dashboard = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <div>
      <p>Dashboard is in {theme} mode.</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
};

const Six = () => {
  const [theme, setTheme] = useState('light');
  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <h2>Question 6: Light/Dark Theme Context</h2>
      <Header />
      <Dashboard />
    </ThemeContext.Provider>
  );
};

export default memo(Six);
