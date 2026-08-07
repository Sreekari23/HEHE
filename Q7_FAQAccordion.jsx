import { useState, memo } from 'react';

const faqs = [
  { id: 1, q: 'What is React?', a: 'React is a JavaScript library for building user interfaces.' },
  { id: 2, q: 'What is state?', a: 'State is an object that holds data for a component.' },
  { id: 3, q: 'What is hook?', a: 'Hooks let you use state without writing a class.' }
];

const Seven = () => {
  const [openId, setOpenId] = useState(null);

  return (
    <div>
      <h2>Question 7: FAQ Accordion</h2>
      {faqs.map((faq) => (
        <div key={faq.id}>
          <h4 onClick={() => setOpenId(openId === faq.id ? null : faq.id)} style={{ cursor: 'pointer' }}>
            {faq.q}
          </h4>
          {openId === faq.id && <p>{faq.a}</p>}
        </div>
      ))}
    </div>
  );
};

export default memo(Seven);
