import { useState } from 'react';
import './splash.css';

export const Splash = ({bestScores,setActiveComponent,handleQuestionAmount}) => {

const [selectedId, setSelectedId] = useState(null);
// Safely get best scores with fallbacks
  const getBestScore = (index) => {
    // Double safety check - array exists and item has value property
    return (bestScores[index] && bestScores[index].value) || 0;
  };

  const questionOptions = [
    { id: 10, label: "10 Questions", bestScore: getBestScore(0) },
    { id: 25, label: "25 Questions", bestScore: getBestScore(1) },
    { id: 50, label: "50 Questions", bestScore: getBestScore(2) },
    { id: 99, label: "99 Questions", bestScore: getBestScore(3) }
  ];
  const handleRadioChange = (e) => {
    setSelectedId(Number(e.target.value));
    handleQuestionAmount(e.target.value);

  };
  
  
  
  const submitQuestionAmount = (e) => {
    e.preventDefault();
    setActiveComponent('Countdown')
    // console.log('Selected question amount:', questionAmount);
    // Handle form submission
     
  };
  

  return (
    <div className="card" id="splash-page">
      <form onSubmit={submitQuestionAmount}>
        <div className="selection-container">
          {questionOptions.map((option) => (
            <div  className={selectedId === option.id ? 'selected-label radio-container' : 'radio-container'} key={option.id}>
              <label htmlFor={`value-${option.id}`}>{option.label}</label>
              <input
                type="radio"
                id={`value-${option.id}`}
                name="question"
                value={option.id}
                checked={selectedId === option.id}
                onChange={handleRadioChange}
              />
              <span className="best-score">
                <span>best Score</span>
                <span className="best-score-value"key={option.id}>{option.bestScore.toFixed(1)}s</span>
              </span>
            </div>
          ))}
        </div>
        <div className="selection-footer">
          <button className="start" type="submit">
            Start Round
          </button>
        </div>
      </form>
    </div>
  );
};