import { useState } from "react";
import "./App.css";

function App() {
  const originalCards = [
    {
      question: "What command shows the path of your current folder?",
      answer: "pwd",
    },
    {
      question: "What command lists the files inside your current folder?",
      answer: "ls",
    },
    {
      question: "What command changes into another folder?",
      answer: "cd",
    },
    {
      question: "What command makes a new folder?",
      answer: "mkdir",
    },
    {
      question: "What command creates a new file?",
      answer: "touch",
    },
    {
      question: "What command removes a file?",
      answer: "rm",
    },
    {
      question: "What command clears the terminal screen?",
      answer: "clear",
    },
    {
      question: "What command prints text to the terminal?",
      answer: "echo",
    },
  ];

  const [cards, setCards] = useState(originalCards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [guess, setGuess] = useState("");
  const [feedback, setFeedback] = useState("");
  const [feedbackClass, setFeedbackClass] = useState("");
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);

  const currentCard = cards[currentIndex];

  function cleanAnswer(text) {
    return text
      .toLowerCase()
      .trim()
      .replace(/[.,!?'"-]/g, "");
  }

  function checkGuess() {
    const userGuess = cleanAnswer(guess);
    const correctAnswer = cleanAnswer(currentCard.answer);

    if (userGuess === "") {
      setFeedback("Please type in a guess first.");
      setFeedbackClass("neutral");
      return;
    }

    if (
      userGuess === correctAnswer ||
      correctAnswer.includes(userGuess) ||
      userGuess.includes(correctAnswer)
    ) {
      setFeedback("Correct!");
      setFeedbackClass("correct");

      const newStreak = currentStreak + 1;
      setCurrentStreak(newStreak);

      if (newStreak > longestStreak) {
        setLongestStreak(newStreak);
      }
    } else {
      setFeedback("Incorrect. Try again or flip the card to see the answer.");
      setFeedbackClass("incorrect");
      setCurrentStreak(0);
    }
  }

  function resetCardState() {
    setIsFlipped(false);
    setGuess("");
    setFeedback("");
    setFeedbackClass("");
  }

  function goNext() {
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      resetCardState();
    }
  }

  function goBack() {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      resetCardState();
    }
  }

  function shuffleCards() {
    const shuffledCards = [...cards];

    for (let i = shuffledCards.length - 1; i > 0; i--) {
      const randomIndex = Math.floor(Math.random() * (i + 1));
      [shuffledCards[i], shuffledCards[randomIndex]] = [
        shuffledCards[randomIndex],
        shuffledCards[i],
      ];
    }

    setCards(shuffledCards);
    setCurrentIndex(0);
    resetCardState();
  }

  return (
    <div className="app">
      <h1>Terminal Command Flashcards</h1>

      <p className="description">
        Test your knowledge of basic terminal commands by guessing the answer
        before flipping the card.
      </p>

      <p className="card-count">
        Card {currentIndex + 1} of {cards.length}
      </p>

      <div className="streak-box">
        <p>Current Streak: {currentStreak}</p>
        <p>Longest Streak: {longestStreak}</p>
      </div>

      <div className="card" onClick={() => setIsFlipped(!isFlipped)}>
        <h2>{isFlipped ? currentCard.answer : currentCard.question}</h2>
        <p>{isFlipped ? "Answer" : "Question"}</p>
      </div>

      <div className="guess-section">
        <label htmlFor="guess">Enter your guess:</label>

        <input
          id="guess"
          type="text"
          value={guess}
          placeholder="Type your answer here..."
          onChange={(event) => setGuess(event.target.value)}
        />

        <button onClick={checkGuess}>Submit Guess</button>

        {feedback && <p className={`feedback ${feedbackClass}`}>{feedback}</p>}
      </div>

      <div className="buttons">
        <button
          onClick={goBack}
          disabled={currentIndex === 0}
          className={currentIndex === 0 ? "disabled" : ""}
        >
          Back
        </button>

        <button onClick={shuffleCards}>Shuffle</button>

        <button
          onClick={goNext}
          disabled={currentIndex === cards.length - 1}
          className={currentIndex === cards.length - 1 ? "disabled" : ""}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
