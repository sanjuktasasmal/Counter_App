import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [count, setCount] = useState(0);
  const [dark, setDark] = useState(false);

  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count - 1);
  const reset = () => setCount(0);

  const getColor = () => {
    if (count > 0) return "green";
    if (count < 0) return "red";
    return "gray";
  };

  return (
    <div className="app">
      <div className={dark ? "counter-box dark" : "counter-box"}>
        <h1> Counter App</h1>

        <h2 className="count" style={{ color: getColor() }}>
          {count}
        </h2>

        <div className="btn-group">
          <button onClick={decrease}>−</button>
          <button className="reset" onClick={reset}>
            Reset
          </button>
          <button onClick={increase}>+</button>
        </div>

        <button className="theme-btn" onClick={() => setDark(!dark)}>
          {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>
    </div>
  );
};

export default App;
