"use client";
import React from "react";
import { useDarkMood } from "../context/ThemeContext";

export default function DarkMoodToggler ()  {
  const { darkMood, setDarkMood } = useDarkMood();

  return (
    <button
      onClick={() => setDarkMood(!darkMood)}
      className="px-3 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg transition-all"
      title="Toggle theme"
    >
      {darkMood ? "☀️" : "🌙"}
    </button>
  );
};


