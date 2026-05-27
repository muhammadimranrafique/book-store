import React, { useState, useEffect } from "react";
import { BsSunFill, BsMoonFill } from "react-icons/bs";

const DarkMode = () => {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light"
  );

  useEffect(() => {
    const element = document.documentElement;
    if (theme === "dark") {
      element.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      element.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className="rounded-full p-2 bg-gray-200 dark:bg-gray-700 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary"
    >
      {theme === "dark" ? (
        <BsSunFill className="text-xl text-yellow-400 transition-all duration-300 rotate-0 scale-100" />
      ) : (
        <BsMoonFill className="text-xl text-gray-700 transition-all duration-300 rotate-0 scale-100" />
      )}
    </button>
  );
};

export default DarkMode;
