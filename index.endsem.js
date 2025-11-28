body {
  margin: 0;
  font-family: Arial, sans-serif;
}

/* LIGHT THEME */
.light-theme {
  background: #f4f4f4;
  color: #222;
}

/* DARK THEME */
.dark-theme {
  background: #1e1e1e;
  color: #f5f5f5;
}

.app-container {
  text-align: center;
  padding: 20px;
  min-height: 100vh;
}

.toggle-btn {
  padding: 10px 20px;
  margin: 20px;
  cursor: pointer;
  border-radius: 6px;
  border: none;
  font-size: 16px;
}

.card {
  padding: 20px;
  margin: 10px auto;
  width: 300px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid #aaa;
  backdrop-filter: blur(4px);
}

// App.js
import React, { createContext, useState, useContext } from "react";
import "./theme.css";

// 1. Create Theme Context
const ThemeContext = createContext();

// 2. Create Provider
const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={theme === "light" ? "light-theme" : "dark-theme"}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

// Dashboard Component
const Dashboard = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className="card">
      <h2>Dashboard</h2>
      <p>Current Theme: {theme}</p>
    </div>
  );
};

// Profile Component
const Profile = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className="card">
      <h2>Student Profile</h2>
      <p>Theme across portal: {theme}</p>
    </div>
  );
};

// Inner App (this can safely use context)
const InnerApp = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="app-container">
      <h1>Student Portal</h1>

      <button className="toggle-btn" onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>

      <Dashboard />
      <Profile />
    </div>
  );
};

// Main App Component
export default function App() {
  return (
    <ThemeProvider>
      <InnerApp />
    </ThemeProvider>
  );
}

