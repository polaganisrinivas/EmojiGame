// import React, { useState, useEffect } from "react";
// import Confetti from "react-confetti";
// import "./emoji.css";

// const initialEmojis = ["😀", "😂", "😍", "😎", "🤯", "😡", "😱", "😭", "😇", "😜"];

// const EmojiGame = () => {
//   const [emojis, setEmojis] = useState([...initialEmojis]);
//   const [clickedEmojis, setClickedEmojis] = useState([]);
//   const [score, setScore] = useState(0);
//   const [gameOver, setGameOver] = useState(false);
//   const [gameWon, setGameWon] = useState(false);
//   const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });

//   useEffect(() => {
//     const handleResize = () => {
//       setWindowSize({ width: window.innerWidth, height: window.innerHeight });
//     };
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

  
//   const shuffleEmojis = () => {
//     setEmojis([...emojis].sort(() => Math.random() - 0.5));
//   };

//   const handleEmojiClick = (emoji) => {
//     if (clickedEmojis.includes(emoji)) {
//       setGameOver(true); 
//     } else {
//       setClickedEmojis([...clickedEmojis, emoji]);
//       setScore(score + 1);
//       shuffleEmojis(); 

//       if (clickedEmojis.length + 1 === initialEmojis.length) {
//         setGameWon(true); 
//       }
//     }
//   };

//   const resetGame = () => {
//     setClickedEmojis([]);
//     setScore(0);
//     setGameOver(false);
//     setGameWon(false);
//     shuffleEmojis(); 
//   };

//   return (
//     <div className="game-container">
//         <h1>Emoji Game</h1>
//       {gameWon && <Confetti width={windowSize.width} height={windowSize.height} />}

//       {/* Popups for Winning and Losing */}
//       {(gameOver || gameWon) && (
//         <div className={`popup ${gameWon ? "win-popup" : ""}`}>
//           <img
//             src={gameWon ? "https://dx5683gi1tv0w.cloudfront.net/dtrjyhj9q/image/upload/w_1080,h_1080,c_pad,b_auto/s3/img0be16e8d8" : "https://dx5683gi1tv0w.cloudfront.net/dtrjyhj9q/image/upload/w_1080,h_1080,c_pad,b_auto/s3/img0be16e8d8"} 
//             alt={gameWon ? "You Won!" : "You Lost!"}
//             className="result-img"
//           />
//           <p className="popup-text">
//             {gameWon ? "🎉 Congrats! You Won! 🎉" : "😞 Try Again!"}
//           </p>
//           <p className="score-display">Score: {score} / {initialEmojis.length}</p>
//           <button className="play-again-btn" onClick={resetGame}>
//             Play Again
//           </button>
//         </div>
//       )}

//       {/* Emoji List */}
//       <div className="emoji-container">
//         {emojis.map((emoji, index) => (
//           <div key={index} className="emoji-box" onClick={() => handleEmojiClick(emoji)}>
//             {emoji}
//           </div>
//         ))}
//       </div>

//       {/* Score Display */}
//       <p className="score-text">Score: {score} / {initialEmojis.length}</p>
//     </div>
//   );
// };

// export default EmojiGame;


// import React, { useState, useEffect } from 'react';
// import Confetti from 'react-confetti';
// import './emoji.css';

// const initialEmojis = ["😀", "😂", "😍", "😎", "🤯", "😡", "😱", "😭", "😇", "😜"];

// const EmojiGame = () => {
//   const [emojis, setEmojis] = useState([...initialEmojis]);
//   const [clickedEmojis, setClickedEmojis] = useState([]);
//   const [score, setScore] = useState(0);
//   const [topScore, setTopScore] = useState(0);
//   const [gameOver, setGameOver] = useState(false);
//   const [gameWon, setGameWon] = useState(false);
//   const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });

//   useEffect(() => {
//     const handleResize = () => {
//       setWindowSize({ width: window.innerWidth, height: window.innerHeight });
//     };
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   useEffect(() => {
//     if (score > topScore) {
//       setTopScore(score);
//     }
//   }, [score, topScore]);

//   const shuffleEmojis = () => {
//     setEmojis([...emojis].sort(() => Math.random() - 0.5));
//   };

//   const handleEmojiClick = (emoji) => {
//     if (clickedEmojis.includes(emoji)) {
//       setGameOver(true);
//     } else {
//       setClickedEmojis([...clickedEmojis, emoji]);
//       setScore(score + 1);
//       shuffleEmojis();
//       if (clickedEmojis.length + 1 === initialEmojis.length) {
//         setGameWon(true);
//       }
//     }
//   };

//   const resetGame = () => {
//     setClickedEmojis([]);
//     setScore(0);
//     setGameOver(false);
//     setGameWon(false);
//     shuffleEmojis();
//   };

//   const getBalloonCount = () => {
//     const maxBalloons = 20;
//     return Math.min(Math.floor((score / initialEmojis.length) * maxBalloons), maxBalloons);
//   };

//   return (
//     <div className="game-container">
//       {gameWon && <Confetti width={windowSize.width} height={windowSize.height} />}
//       <div className="header">
//         <div className="logo">🤖 Emoji Game</div>
//         <div className="score-text">
//           Score: {score} / {initialEmojis.length} | Top Score: {topScore}
//         </div>
//       </div>
//       <div className="emoji-container">
//         {emojis.map((emoji, index) => (
//           <div key={index} className="emoji-box" onClick={() => handleEmojiClick(emoji)}>
//             {emoji}
//           </div>
//         ))}
//       </div>
//       {(gameOver || gameWon) && (
//         <>
//           <div className="popup-overlay"></div>
//           <div className={`popup ${gameWon ? "win-popup" : ""}`}>
//             <button className="cancel-btn" onClick={resetGame}>×</button>
//             <div className="balloon-display">
//               {Array.from({ length: getBalloonCount() }, (_, i) => (
//                 <span key={i} className="balloon">{`🎈${initialEmojis[i % initialEmojis.length]}`}</span>
//               ))}
//             </div>
//             <p className="score-display">Score: {score} / {initialEmojis.length}</p>
//             <button className="play-again-btn" onClick={resetGame}>
//               Play Again
//             </button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// export default EmojiGame;

import React, { useState, useEffect } from 'react';
import Confetti from 'react-confetti';
import './emoji.css';

const initialEmojis = ["😀", "😂", "😍", "😎", "🤯", "😡", "😱", "😭", "😇", "😜"];

const EmojiGame = () => {
  const [emojis, setEmojis] = useState([...initialEmojis]);
  const [clickedEmojis, setClickedEmojis] = useState([]);
  const [score, setScore] = useState(0);
  const [topScore, setTopScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (score > topScore) {
      setTopScore(score);
    }
  }, [score, topScore]);

  const shuffleEmojis = () => {
    setEmojis([...emojis].sort(() => Math.random() - 0.5));
  };

  const handleEmojiClick = (emoji) => {
    if (clickedEmojis.includes(emoji)) {
      setGameOver(true);
    } else {
      setClickedEmojis([...clickedEmojis, emoji]);
      setScore(score + 1);
      shuffleEmojis();
      if (clickedEmojis.length + 1 === initialEmojis.length) {
        setGameWon(true);
      }
    }
  };

  const resetGame = () => {
    setClickedEmojis([]);
    setScore(0);
    setGameOver(false);
    setGameWon(false);
    shuffleEmojis();
  };

  const getBalloonCount = () => {
    const maxBalloons = 6; // Match the image's balloon cluster size
    return Math.min(Math.floor((score / initialEmojis.length) * maxBalloons), maxBalloons);
  };

  const getBalloonEmoji = () => {
    return initialEmojis[Math.floor(Math.random() * initialEmojis.length)];
  };

  return (
    <div className="game-container">
      {gameWon && <Confetti width={windowSize.width} height={windowSize.height} />}
      <div className="header">
        <div className="logo">Emoji Game</div>
        <div className="score-text">
          Score: {score} / {initialEmojis.length} | Top Score: {topScore}
        </div>
      </div>
      <div className="emoji-container">
        {emojis.map((emoji, index) => (
          <div key={index} className="emoji-box" onClick={() => handleEmojiClick(emoji)}>
            {emoji}
          </div>
        ))}
      </div>
      {(gameOver || gameWon) && (
        <>
          <div className="popup-overlay"></div>
          <div className={`popup ${gameWon ? "win-popup" : ""}`}>
            <button className="cancel-btn" onClick={resetGame}>×</button>
            <h2 className="popup-message">{gameWon ? "You Win" : "You Lose"}</h2>
            {/* <div className="balloon-display">
  {Array.from({ length: getBalloonCount() }, (_, i) => {
    const isHappy = Math.random() > 0.3;
    const imgSrc = isHappy
      ? "https://emojicdn.elk.sh/"//happy baloom
      : "https://emojicdn.elk.sh"; // sad balloon

    return (
      <img
        key={i}
        src={imgSrc}
        alt={isHappy ? "Happy Balloon" : "Sad Balloon"}
        className="balloon-img"
      />
    );
  })}
            </div> */}
            <div className="balloon-display">
  {Array.from({ length: getBalloonCount() }, (_, i) => (
    <span key={i} className="balloon">🎈</span>
  ))}
</div>
            <p className="score-display">Best Score: {score} / {initialEmojis.length}</p>
            <button className="play-again-btn" onClick={resetGame}>
              Play Again
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default EmojiGame;