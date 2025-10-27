import React, { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(0);
  const [laps, setLaps] = useState(() => JSON.parse(localStorage.getItem("laps")) || []);
  const [isRunning, setIsRunning] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => setTime((prev) => prev + 10), 10);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning]);

  useEffect(() => {
    localStorage.setItem("laps", JSON.stringify(laps));
  }, [laps]);

  const formatTime = (ms) => {
    const hours = String(Math.floor(ms / 3600000)).padStart(2, "0");
    const minutes = String(Math.floor((ms % 3600000) / 60000)).padStart(2, "0");
    const seconds = String(Math.floor((ms % 60000) / 1000)).padStart(2, "0");
    const milliseconds = String(ms % 1000).padStart(3, "0");
    return `${hours}:${minutes}:${seconds}:${milliseconds}`;
  };

  const handleLap = () => setLaps([...laps, formatTime(time)]);
  const handleReset = () => {
    setTime(0);
    setLaps([]);
    localStorage.removeItem("laps");
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="stopwatch">
        <h1>⏱️Stopwatch</h1>
        <h2>{formatTime(time)}</h2>

        <div className="controls">
          <button onClick={() => setIsRunning(true)}>Start</button>
          <button onClick={() => setIsRunning(false)}>Pause</button>
          <button onClick={handleReset}>Reset</button>
          <button onClick={handleLap} disabled={!isRunning}>Lap</button>
          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "Light" : "Dark"} Mode
          </button>
        </div>

        <ul className="laps">
          {laps.map((lap, i) => (
            <li key={i}>Lap {i + 1}: {lap}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
