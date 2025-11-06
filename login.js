import React, { useState } from "react";

const avatars = [
  { src: "/boy.png", label: "Boy" },
  { src: "/girl.png", label: "Girl" }
];

function Login({ onLogin }) {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [selected, setSelected] = useState(null);

  const handleStart = () => {
    if (name && dob && selected !== null) {
      onLogin({ name, dob, avatar: avatars[selected] });
    } else {
      alert("Please fill all fields and select avatar!");
    }
  };

  return (
    <div className="container">
      <h1>Welcome to Smart Quiz</h1>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      /><br />
      <input
        type="date"
        value={dob}
        onChange={(e) => setDob(e.target.value)}
      /><br />
      <div className="avatar-options">
        {avatars.map((avt, i) => (
          <div
            key={i}
            className={`avatar-card ${selected === i ? "selected" : ""}`}
            onClick={() => setSelected(i)}
          >
            <img src={avt.src} alt={avt.label} />
            <p>{avt.label}</p>
          </div>
        ))}
      </div>
      <button className="start-button" onClick={handleStart}>Start Game</button>
    </div>
  );
}

export default Login;

