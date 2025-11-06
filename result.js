import React from "react";

const Result = ({ score, total, name }) => {
  return (
    <div>
      <h2>Quiz Completed!</h2>
      <h3>Well done, {name} 🎉</h3>
      <p>Your Score: {score} / {total}</p>
    </div>
  );
};

export default Result;
