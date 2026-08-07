import { useState, createContext, useContext, memo } from 'react';

const LanguageContext = createContext();

const textMap = {
  English: 'Welcome to our application!',
  Telugu: 'మా అప్లికేషన్‌కి స్వాగతం!',
  Hindi: 'हमारे एप्लिकेशन में आपका स्वागत है!'
};

const Content = () => {
  const { lang } = useContext(LanguageContext);
  return <h3>{textMap[lang]}</h3>;
};

const TwentySeven = () => {
  const [lang, setLang] = useState('English');

  return (
    <LanguageContext.Provider value={{ lang }}>
      <h2>Question 27: Language Switcher</h2>
      <select value={lang} onChange={(e) => setLang(e.target.value)}>
        <option value="English">English</option>
        <option value="Telugu">Telugu</option>
        <option value="Hindi">Hindi</option>
      </select>
      <Content />
    </LanguageContext.Provider>
  );
};

export default memo(TwentySeven);
