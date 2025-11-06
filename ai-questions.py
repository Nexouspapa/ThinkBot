import React, { useEffect, useState } from "react";
import "../App.css";
import bgMusic from "./assests/background-music.mp3";

function Quiz({ questions }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!hasStarted) return;

    const audio = new Audio(bgMusic);
    audio.loop = true;
    audio.volume = 0.3;
    audio.play().catch((err) => {
      console.log("Autoplay blocked or failed", err);
    });

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, [hasStarted]);

  const handleAnswerOptionClick = (index) => {
    if (index === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowScore(true);
    }
  };

  if (!hasStarted) {
    return (
      <div className="quiz-container">
        <h2>🎮 Welcome to Smart Quiz!</h2>
        <button className="start-button" onClick={() => setHasStarted(true)}>
          Start Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      {showScore ? (
        <div className="score-section">
          🏁 You scored {score} out of {questions.length}
        </div>
      ) : (
        <>
          <div className="question-section">
            <div className="question-count">
              <span>Question {currentQuestion + 1}</span>/{questions.length}
            </div>
            <div className="question-text">
              {questions[currentQuestion].question}
            </div>
          </div>
          <div className="answer-section">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerOptionClick(index)}
              >
                {option}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Quiz;









