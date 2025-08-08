Here is a `README.md` file for your Math Sprint Game's parent component code.

-----

# Math Sprint Game 🧠⏱️

A fast-paced web-based math game built with React. Test your arithmetic skills and speed against the clock\! This application is designed to be a state management hub, controlling the flow between different game screens and managing game-wide data.

## Features

  * **Four distinct game screens**: Splash, Countdown, Game, and Score.
  * **Persistent best scores**: Your best times for each game mode (10, 25, 50, and 99 questions) are saved in your browser's local storage.
  * **Precise timing**: The game tracks your time with a high-resolution timer (0.1-second increments) and adds penalty time for incorrect answers.
  * **Dynamic component rendering**: The application intelligently renders the correct screen based on the current game state, providing a seamless user experience.

## Technologies Used

  * **React**: The core library for building the user interface.
  * **React Hooks**: `useState`, `useRef`, and `useCallback` are used for managing component state, storing mutable values, and optimizing performance.
  * **Local Storage**: Used to save and retrieve the user's best scores, making them persistent across sessions.

## How It Works

The main `App.js` component acts as the central state manager for the entire game.

  * `activeComponent`: A state variable that determines which screen is currently visible to the user (`Splash`, `Countdown`, `Game`, or `Score`).
  * `questionAmount`: Stores the number of questions selected by the user (10, 25, 50, or 99).
  * `baseTime` and `penalityTime`: These states track the elapsed time and any added penalties.
  * `bestScores`: This state holds the best scores for each game mode. It is initialized from `localStorage` on first load and updated whenever a new best score is achieved.
  * `renderActiveComponent()`: A function that uses a `switch` statement to conditionally render the appropriate component based on the `activeComponent` state.
  * **Callbacks and Props**: Data and functions are passed down from `App.js` to its child components (`Splash`, `Game`, `Score`) as props, allowing the child components to update the parent's state and trigger actions (e.g., `startTimer`, `handleBestScore`).

## Pages

  * **Splash**: The initial screen where players choose the number of questions and see their best scores.
  * **Countdown**: A simple countdown screen before the game starts.
  * **Game**: The core gameplay component where math questions are presented. It receives the `startTimer` and `stopTimer` functions to control the game clock.
  * **Score**: Displays the final time, including any penalties, and saves the new best score to local storage if applicable.

-----

### Getting Started

To run this project, you will need to have Node.js and npm (or yarn) installed.

1.  Clone the repository:
    ```bash
    git clone [your-repository-url]
    cd [your-project-directory]
    ```
2.  Install dependencies:
    ```bash
    npm install
    # or
    yarn install
    ```
3.  Start the development server:
    ```bash
    npm start
    # or
    yarn start
    ```

The game should now be running 
