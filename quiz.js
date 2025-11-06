import React, { useEffect, useState } from "react";
import bgMusic from "../assests/background-music.mp3";

const Quiz = () => {
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showScore, setShowScore] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hasStarted, setHasStarted] = useState(false);


  // 🎵 Background music effect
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


  // 🔄 Fetch quiz questions
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await fetch("http://localhost:8000/app/quiz");
        const data = await response.json();

        if (data.questions) {
          const parsedQuestions = JSON.parse(data.questions.replace(/'/g, '"'));
          setQuestions(parsedQuestions);
        } else {
          throw new Error("No questions found");
        }
      } catch (err) {
        setError("Failed to load quiz. Try again later.");
        console.error("Fetch error:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  // ✅ Handle option click
  const handleAnswer = (optionIndex) => {
    setSelected(optionIndex);
    const isCorrect = optionIndex === questions[index].answer;
    if (isCorrect) setScore(score + 1);

    setTimeout(() => {
      setSelected(null);
      if (index + 1 < questions.length) {
        setIndex(index + 1);
      } else {
        setShowScore(true);
      }
    }, 1000);
  };

  // 💡 Loading state
  if (isLoading) return <div>Loading your quiz... 🔄</div>;

  if (!hasStarted) {
  return (
    <div className="quiz-container">
      <h2>Welcome to Smart Quiz!</h2>
      <button onClick={() => setHasStarted(true)}>Start Quiz</button>
    </div>
  );
}



  // 💡 Error state
  if (error) {
    return (
      <div className="text-red-500 text-center mt-10 text-xl">
        {error}
      </div>
    );
  }

  // 🎯 Score page
  if (showScore) {
    return (
      <div className="quiz-container text-white text-center mt-10">
        <h2 className="text-3xl font-bold">Quiz Finished!</h2>
        <p className="text-xl mt-4">
          Your Score: {score} / {questions.length}
        </p>
      </div>
    );
  }

  // ❓ Current question
  const current = questions[index];

  return (
    <div className="quiz-container text-white text-center mt-10">
      <h2 className="text-2xl font-semibold mb-4">Question {index + 1}</h2>
      <p className="text-lg mb-4">{current.question}</p>
      <ul className="flex flex-col items-center gap-2">
        {current.options.map((option, i) => (
          <li
            key={i}
            onClick={() => handleAnswer(i)}
            className={`cursor-pointer px-4 py-2 rounded-lg w-2/3
              ${selected === i ? "bg-green-500 text-white" : "bg-gray-700 hover:bg-gray-600"}
            `}
          >
            {option}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Quiz;


