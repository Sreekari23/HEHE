import { useRef, memo } from 'react';

const TwentyFour = () => {
  const videoRef = useRef(null);

  return (
    <div>
      <h2>Question 24: Video Controls with useRef</h2>
      <video ref={videoRef} width="300" src="https://www.w3schools.com/html/mov_bbb.mp4" />
      <br />
      <button onClick={() => videoRef.current.play()}>Play</button>
      <button onClick={() => videoRef.current.pause()}>Pause</button>
    </div>
  );
};

export default memo(TwentyFour);
