import { useState, useEffect, useRef, useCallback } from "react";
import "./game.css";
import { shuffle } from "./shuffle.jsx";

export const Game = ({
  baseTime,
  questionAmount,
  setActiveComponent,
  startTimer,
  setPenalityTime,
  stopTimer,
}) => {
  const initialized = useRef(false); //this is to prevent rerendering twice
  const [equations, setEquations] = useState([]);
  const [playerGuessArray, setPlayerGuessArray] = useState([]);
  const [scrollY, setScrollY] = useState(0);
  const itemContainerRef = useRef(null);
  const [penality, setPenality] = useState(0);

  const select = (guessedTrue) => {
    if (playerGuessArray.length < questionAmount - 1) {
      setPlayerGuessArray((prev) => [...prev, guessedTrue ? "true" : "false"]);
      console.log("now the base time is", baseTime);

      // If you need to use the updated array immediately:
      // const newGuessArray = [
      //   ...playerGuessArray,
      //   guessedTrue ? "true" : "false",
      // ];
      // console.log("Updated array:", newGuessArray);
      // Scroll 80 pixels
      // Add player guess to array
      const newScrollY = scrollY + 80;
      setScrollY(newScrollY);
      if (itemContainerRef.current) {
        itemContainerRef.current.scroll(0, newScrollY);
      }
    } else {
      let totalTime = 0;
      console.log("player guess array lenght", playerGuessArray.length);
      stopTimer();
      equations.forEach((equation, index) => {
        if (equation.evaluated !== playerGuessArray[index]) {
          totalTime += 0.5;
        }
      });
      console.log("totalTime", totalTime);
      setPenality(totalTime);
      setEquations([]);
      setPlayerGuessArray([]);
      setScrollY(0);

      if (itemContainerRef.current) {
        itemContainerRef.current.scrollTop = 0;
      }
      // stopTimer()
    }
  };
  useEffect(() => {
    if (penality > 0) {
      setActiveComponent("Score");
      setPenalityTime(penality);
      setPenality(0);
    }
  }, [penality, setPenalityTime, setActiveComponent]);

  const createEquations = useCallback(() => {
    const equationsArray = [];
    const wrongFormat = [];
    const correctEquations = getRandomInt(questionAmount);
    console.log("number of correct questions", correctEquations);
    const wrongEquations = questionAmount - correctEquations;
    console.log("number of wrong questions", wrongEquations);

    // Generate correct equations
    for (let i = 0; i < correctEquations; i++) {
      const first = getRandomInt(9);
      const second = getRandomInt(9);
      const equationValue = first * second;
      const equation = `${first} x ${second} = ${equationValue}`;
      equationsArray.push({ value: equation, evaluated: "true" });
    }

    // Generate wrong equations
    for (let i = 0; i < wrongEquations; i++) {
      const first = getRandomInt(9);
      const second = getRandomInt(9);
      const equationValue = first * second;

      wrongFormat[0] = `${first} x ${second + 1} = ${equationValue}`;
      wrongFormat[1] = `${first} x ${second} = ${equationValue - 1}`;
      wrongFormat[2] = `${first + 1} x ${second} = ${equationValue}`;

      const formatChoice = getRandomInt(3) - 1;
      const equation = wrongFormat[formatChoice];
      equationsArray.push({ value: equation, evaluated: "false" });
    }

    setEquations(shuffle(equationsArray));
    console.log("all equations array :", equationsArray);
  }, [questionAmount, setEquations]); // Include all dependencies

  // Initialize game
  useEffect(() => {
    if (questionAmount && !initialized.current) {
      // console.log('this this from game.jsx useEffect')
      initialized.current = true;
      createEquations();
      startTimer();
    }
  }, [questionAmount, createEquations, startTimer]);

  // Helper functions
  const getRandomInt = (max) => Math.floor(Math.random() * max) + 1;

  return (
    <div className="card">
      <div
        className="item-container"
        ref={itemContainerRef}
        style={{ overflowY: "auto", height: "300px)" }}
      >
        <div className="height-240" />
        {/* Selected Item - replaces selectedItem div */}
        <div className="selected-item" />
        {equations.map((equation, index) => (
          <div key={index} className="item">
            <h1>{equation.value}</h1>
          </div>
        ))}
        <div className="height-500" />
      </div>
      <div className="item-footer">
        <button className="right" onClick={() => select(true)}>
          True
        </button>
        <button className="wrong" onClick={() => select(false)}>
          False
        </button>
      </div>
    </div>
  );
};
