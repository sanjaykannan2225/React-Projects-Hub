// src/App.js

import React, { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="container">

      <div className="counter-card">
        <h1>React Counter App</h1>

        <p className="subtitle">
         
        </p>

        <div className="count-box">
          {count}
        </div>

        <div className="button-group">
          <button className="btn increment" onClick={increment}>
            Increment
          </button>

          <button className="btn decrement" onClick={decrement}>
            Decrement
          </button>

          <button className="btn reset" onClick={reset}>
            Reset
          </button>
        </div>
      </div>

      <div className="footer">
        <h3>Created by Sanjay k</h3>

        <p>
          React Counter App using Functional Component + useState
        </p>

        <div className="social-icons">
          🔵 ⚫ 💻 🚀
        </div>

        <p>
          © 2026 Sanjay k. All Rights Reserved.
        </p>
      </div>

    </div>
  );
}

export default App;