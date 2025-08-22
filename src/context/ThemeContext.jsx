"use client";
import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [darkMood, setDarkMood] = useState(false);

  // Apply theme on body
  useEffect(() => {
    if (darkMood) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMood]);

  return (
    <ThemeContext.Provider value={{ darkMood, setDarkMood }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useDarkMood = () => useContext(ThemeContext);
