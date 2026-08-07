import { useRef, memo } from 'react';

const Seventeen = () => {
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const contactRef = useRef(null);

  const scrollTo = (ref) => ref.current.scrollIntoView({ behavior: 'smooth' });

  return (
    <div>
      <h2>Question 17: Smooth Scroll Navigation</h2>
      <button onClick={() => scrollTo(homeRef)}>Home</button>
      <button onClick={() => scrollTo(aboutRef)}>About</button>
      <button onClick={() => scrollTo(contactRef)}>Contact</button>

      <div ref={homeRef} style={{ height: '200px' }}><h3>Home Section</h3></div>
      <div ref={aboutRef} style={{ height: '200px' }}><h3>About Section</h3></div>
      <div ref={contactRef} style={{ height: '200px' }}><h3>Contact Section</h3></div>
    </div>
  );
};

export default memo(Seventeen);
