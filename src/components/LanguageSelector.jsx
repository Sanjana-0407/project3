import React from "react";
import "./LanguageSelector.css";

export default function LanguageSelector({ language, setLanguage }) {
  return (
    <select
      className="language-selector"
      value={language}
      onChange={(e) => setLanguage(e.target.value)}
    >
      <option value="en">English</option>
      <option value="hi">Hindi</option>
      <option value="te">Telugu</option>
      <option value="ta">Tamil</option>
    </select>
  );
}
