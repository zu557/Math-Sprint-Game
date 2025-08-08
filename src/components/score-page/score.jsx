import { useState,useEffect } from 'react'
import './score.css'
export const Score = ({handleBestScore,setActiveComponent,baseTime,penalityTime}) => {
   const [finalTime, setFinalTime] = useState(0);
    useEffect(() => {
        console.log('basetime', baseTime)
        console.log('penalityTime', penalityTime)
        const calculatedTime = baseTime + penalityTime;
        setFinalTime(calculatedTime);
        console.log('finaltime', calculatedTime)
    }, [baseTime, penalityTime,]); // Only run when these props change

    const playAgain = () => {
    handleBestScore(finalTime)

    setActiveComponent('Splash');
  };

    
      // Save to localStorage whenever bestScores changes
//     useEffect(() => {
//     localStorage.setItem('bestScores', JSON.stringify(bestScores));
//   }, [bestScores]);



  return (
      <div className="card" id="score-page" >
          <div className="score-container">
              <h1 className="title">Your Time</h1>
              <h1 className="final-time">{`${finalTime.toFixed(1)}s`}</h1>
              <h1 className="base-time">{`Base Time: ${baseTime.toFixed(1)}`}</h1>
              <h1 className="penalty-time">{`Penalty: ${penalityTime.toFixed(1)}`}</h1>
          </div>
          <div className="score-footer">
              <button className="play-again" onClick={playAgain}>Play Again</button>
          </div>
      </div> 
         )
}
