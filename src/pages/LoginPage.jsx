import React, { useEffect, useState } from "react";
import "../App.css";

export default function LoginPage({ onLogin }) {
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [passwordMsg, setPasswordMsg] = useState("");

  // Captcha states
  const [captchaQuestion, setCaptchaQuestion] = useState("");
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [captchaError, setCaptchaError] = useState("");

  const STORAGE_KEY = "agriUsers";

  // Load users from localStorage once
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setUsers(JSON.parse(saved));
      } catch {
        setUsers([]);
      }
    }
  }, []);

  // Generate a simple math captcha
  const generateCaptcha = () => {
    const a = Math.floor(Math.random() * 9) + 1; // 1–9
    const b = Math.floor(Math.random() * 9) + 1;
    setCaptchaQuestion(`Solve: ${a} + ${b} = ?`);
    setCaptchaAnswer(String(a + b));
    setCaptchaInput("");
    setCaptchaError("");
  };

  // create first captcha on mount
  useEffect(() => {
    generateCaptcha();
  }, []);

  // Strong password check (for sign in)
  const isStrongPassword = (pwd) => {
    const strongRegex =
      /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return strongRegex.test(pwd);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setPasswordMsg("");
    setCaptchaError("");

    // Always read latest users from localStorage
    let currentUsers = users;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        currentUsers = JSON.parse(saved);
        setUsers(currentUsers);
      } catch {
        currentUsers = users;
      }
    }

    // ✅ Captcha must be correct for both login & signup
    if (captchaInput.trim() !== captchaAnswer) {
      setCaptchaError("Captcha is incorrect. Please try again.");
      generateCaptcha();
      return;
    }

    if (mode === "login") {
      // LOGIN flow
      const existingUser = currentUsers.find(
        (u) => u.username === username
      );

      if (!existingUser) {
        setError("User not found. Please use Sign In to register.");
        generateCaptcha();
        return;
      }

      if (existingUser.password !== password) {
        setError("Incorrect password.");
        generateCaptcha();
        return;
      }

      onLogin(existingUser.username);
      setUsername("");
      setPassword("");
      setCaptchaInput("");
      generateCaptcha();
    } else {
      // SIGN IN flow with strong password check
      if (!isStrongPassword(password)) {
        setPasswordMsg(
          "Password must be at least 8 characters long and include 1 uppercase letter, 1 number, and 1 special character."
        );
        return;
      }

      const existingUser = currentUsers.find(
        (u) => u.username === username
      );
      if (existingUser) {
        setError("User already exists. Please login.");
        setMode("login");
        generateCaptcha();
        return;
      }

      const newUser = { username, password };
      const updatedUsers = [...currentUsers, newUser];

      setUsers(updatedUsers);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUsers));

      onLogin(username);
      setUsername("");
      setPassword("");
      setCaptchaInput("");
      generateCaptcha();
    }
  };

  const isPasswordError = error === "Incorrect password.";

  return (
    <div className="login-page">
      <div className="login-card">
        <h1 className="login-title">AgriConnect</h1>
        <p className="login-caption">
          Empowering Farmers and Inspiring Society
        </p>

        {/* Login / Sign In toggle */}
        <div className="auth-toggle">
          <button
            type="button"
            className={mode === "login" ? "active" : ""}
            onClick={() => {
              setMode("login");
              setError("");
              setPasswordMsg("");
              setCaptchaError("");
            }}
          >
            Login
          </button>
          <button
            type="button"
            className={mode === "signup" ? "active" : ""}
            onClick={() => {
              setMode("signup");
              setError("");
              setPasswordMsg("");
              setCaptchaError("");
            }}
          >
            Sign In
          </button>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setError("");
            }}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
              setPasswordMsg("");
            }}
            className={isPasswordError ? "error" : ""}
            required
          />

          {/* Strong password hint & errors (Sign In mode only) */}
          {mode === "signup" && !passwordMsg && (
            <p className="password-hint">
              Use at least 8 characters, 1 uppercase, 1 number & 1 special
              character.
            </p>
          )}
          {passwordMsg && (
            <p className="strong-password-error">{passwordMsg}</p>
          )}

          {/* ✅ Captcha section */}
          <div className="captcha-row">
            <span className="captcha-question">{captchaQuestion}</span>
            <input
              type="text"
              placeholder="Answer"
              value={captchaInput}
              onChange={(e) => {
                setCaptchaInput(e.target.value);
                setCaptchaError("");
              }}
              required
            />
          </div>
          {captchaError && (
            <p className="captcha-error">{captchaError}</p>
          )}

          <button type="submit">
            {mode === "login" ? "Login" : "Sign In"}
          </button>

          {/* Login error messages */}
          {error && <p className="error-message">{error}</p>}
        </form>
      </div>
    </div>
  );
}
