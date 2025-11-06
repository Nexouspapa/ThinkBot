import React, { useState, useEffect } from "react";
import Login from "./components/login";
import QuizGame from "./components/quiz";
import bgMusic from "./assests/background-music.mp3";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [avatar, setAvatar] = useState("");
  const [step, setStep] = useState("start");
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [loadingQuiz, setLoadingQuiz] = useState(false);

  // Background music
  useEffect(() => {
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
}, []);

  // Fetch quiz questions
  const fetchQuestions = async () => {
    setLoadingQuiz(true);
    try {
      const res = await fetch("http://127.0.0.1:8000/app/quiz");
      const data = await res.json();

      if (!Array.isArray(data)) throw new Error("Invalid quiz format");

      // Shuffle and select 10 questions
      const shuffled = data.sort(() => 0.5 - Math.random()).slice(0, 10);
      setQuestions(shuffled);
      setCurrentQuestion(0);
      setScore(0);
    } catch (err) {
      console.error("❌ Error fetching quiz questions:", err);
    } finally {
      setLoadingQuiz(false);
    }
  };

  const handleStart = () => {
    setStep("avatar");
  };

  const handleAvatarSelect = (avatarUrl) => {
    setAvatar(avatarUrl);
    fetchQuestions();
    setTimeout(() => setStep("quiz"), 1000); // Wait 1s before showing quiz
  };

  const handleAnswer = (index) => {
    if (showAnswer) return;
    setSelectedOption(index);

    if (index === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    setShowAnswer(true);
    setTimeout(() => {
      setSelectedOption(null);
      setShowAnswer(false);
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setStep("result");
      }
    }, 1000); // Wait 1s between questions
  };

  const handleRestart = () => {
    setName("");
    setDob("");
    setAvatar("");
    setStep("start");
    setQuestions([]);
    setCurrentQuestion(0);
    setScore(0);
  };

  return (
    <div className="app">
      {step === "start" && (
        <div className="start-screen">
          <h1>Welcome to Smart Quiz</h1>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
          />
          <button onClick={handleStart}>Start</button>
        </div>
      )}

      {step === "avatar" && (
        <div className="avatar-select">
          <h2>Select Your Avatar</h2>
          <div className="avatar-options">
            <div
              className="avatar-card"
              onClick={() => handleAvatarSelect("/avatar/boy.png")}
            >
              <img src="/avatar/boy.png" alt="Boy Avatar" />
            </div>
            <div
              className="avatar-card"
              onClick={() => handleAvatarSelect("/avatar/girl.png")}
            >
              <img src="/avatar/girl.png" alt="Girl Avatar" />
            </div>
          </div>
        </div>
      )}

      {step === "quiz" && (
        <div className="quiz-screen">
          {loadingQuiz || !questions[currentQuestion] ? (
            <h2>Loading your quiz... 🔄</h2>
          ) : (
            <>
              <h2>
                Question {currentQuestion + 1} / {questions.length}
              </h2>
              <p>{questions[currentQuestion].question}</p>
              <div className="options">
                {questions[currentQuestion].options.map((opt, idx) => (
                  <button
                    key={idx}
                    className={`option-btn ${
                      selectedOption === idx
                        ? idx === questions[currentQuestion].answer
                          ? "correct"
                          : "wrong"
                        : ""
                    }`}
                    onClick={() => handleAnswer(idx)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {step === "result" && (
        <div className="result-screen">
          <h2>Congratulations {name} 🎉</h2>
          <p>Your Score: {score} / {questions.length}</p>
          <button onClick={handleRestart}>Restart Quiz</button>
        </div>
      )}
    </div>
  );
}

export default App;



















