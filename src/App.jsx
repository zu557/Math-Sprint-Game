import { useState, useRef, useCallback } from "react";
import "./App.css";
import { Splash } from "./components/splash-page/splash";
import { Game } from "./components/game-page/game";
import { Countdown } from "./components/countdown-page/countdown";
import { Score } from "./components/score-page/score";

function App() {
  const [activeComponent, setActiveComponent] = useState("Splash");
  const [questionAmount, setQuestionAmount] = useState("");
  // --- Base Time State and Timer ---
  const [baseTime, setBaseTime] = useState(0); // State to hold the elapsed time
  const timerIdRef = useRef(null); // Ref to store the ID of the setInterval

  const [penalityTime, setPenalityTime] = useState(0); // State to hold the elapsed time

  const [bestScores, setBestScores] = useState(() => {
    try {
      const saved = localStorage.getItem("bestScores");
      return saved
        ? JSON.parse(saved)
        : [
            { id: 10, value: 0 },
            { id: 25, value: 0 },
            { id: 50, value: 0 },
            { id: 99, value: 0 }, // Changed 100 to 99 to match your questionOptions
          ];
    } catch (error) {
      console.error("Failed to parse bestScores:", error);
      return [
        { id: 10, value: 0 },
        { id: 25, value: 0 },
        { id: 50, value: 0 },
        { id: 99, value: 0 },
      ];
    }
  });

  const handleBestScore = (finalTime) => {
    console.log("finalTime from app.jsx", finalTime);
    setBestScores((prevScores) => {
      // Ensure questionAmount matches one of the existing IDs
      const existingItem = prevScores.find(
        (item) => item.id === Number(questionAmount)
      );
      if (!existingItem) {
        console.warn(
          `No score entry found for questionAmount: ${questionAmount}`
        );
        return prevScores;
      }
      // this(creating array) is crucial b/c we haave to treate a state as immutable
      const updatedScores = prevScores.map((item) =>
        item.id === Number(questionAmount) && finalTime > item.value
          ? { ...item, value: finalTime } // Only save if better score
          : item
      );
      setBaseTime(0);
      setPenalityTime(0);
      // Double-check before saving
      try {
        localStorage.setItem("bestScores", JSON.stringify(updatedScores));
      } catch (error) {
        console.error("Failed to save to localStorage:", error);
      }

      return updatedScores;
    });
  };
  const startTimer = useCallback(() => {
    if (timerIdRef.current) {
      // Clear any existing timer first to prevent duplicates
      clearInterval(timerIdRef.current);
    }
    timerIdRef.current = setInterval(() => {
      setBaseTime((prevTime) => prevTime + 0.1); // Increment time by 0.1 seconds
    }, 100); // Update every 100 milliseconds
    // console.log("Timer Started."); // For debugging
  }, []);
  const stopTimer = useCallback(() => {
    if (timerIdRef.current) {
      clearInterval(timerIdRef.current);
      timerIdRef.current = null; // Clear the ref
    }

    // console.log("Timer Stopped."); // For debugging
  }, []); // No dependencies for stopTimer itself

  // Callback function to receive data from child
  const handleQuestionAmount = (data) => {
    setQuestionAmount(data);
    // console.log("Received from child:", data);
  };

  const renderActiveComponent = () => {
    switch (activeComponent) {
      case "Splash":
        return (
          <Splash
            bestScores={bestScores}
            handleQuestionAmount={handleQuestionAmount}
            setActiveComponent={setActiveComponent}
          />
        );
      case "Countdown":
        return <Countdown setActiveComponent={setActiveComponent} />;
      case "Game":
        return (
          <Game
            baseTime={baseTime}
            startTimer={startTimer}
            stopTimer={stopTimer}
            questionAmount={questionAmount}
            setPenalityTime={setPenalityTime}
            setActiveComponent={setActiveComponent}
          />
        );
      case "Score":
        return (
          <Score
            handleBestScore={handleBestScore}
            baseTime={baseTime}
            penalityTime={penalityTime}
            setActiveComponent={setActiveComponent}
          />
        );
      default:
        return <Splash setActiveComponent={setActiveComponent} />;
    }
  };
  return (
    <div className="game-container">
      <div className="header">
        <h1>Math Sprint Game</h1>
      </div>
      {/* Only render the active component */}
      {renderActiveComponent()}
    </div>
  );
}

export default App;
