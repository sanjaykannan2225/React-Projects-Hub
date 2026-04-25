// Replace src/App.js with this (Footer added)

import React from "react";
import StudentList from "./StudentList";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>Student List App</h1>

      <p className="subtitle">
       BCAS | Face Prep Campus 
      </p>

      <StudentList />

      {/* Footer */}
      
      <footer className="footer">
        <h3>Created by Sanjay</h3>

        <p>
          React Student List using Components, Props and map() Function
        </p>

        <div className="social-icons">
          <span>💻</span>
          <span>📘</span>
          <span>🚀</span>
          <span>⚛️</span>
        </div>

        <p className="copyright">
          © 2026 Sanjay. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;