// /app/type-speed-game/page.jsx
"use client";

import { useState, useEffect, useRef } from "react";

// Sample sentences for the game
const sentences = [
  "The quick brown fox jumps over the lazy dog.",
  "Typing fast requires practice and focus.",
  "Next.js makes building React apps simple and fun."
];

export default function TypingGamePage() {
  const [text, setText] = useState(sentences[0]);
  const [input, setInput] = useState("");
  const [startTime, setStartTime] = useState(null);
  const [time, setTime] = useState(0);
  const [finished, setFinished] = useState(false);
  const inputRef = useRef(null);

  // Timer effect
  useEffect(() => {
    let timer;
    if (startTime && !finished) {
      timer = setInterval(() => {
        setTime((Date.now() - startTime) / 1000);
      }, 100);
    }
    return () => clearInterval(timer);
  }, [startTime, finished]);

  const handleChange = (e) => {
    if (!startTime) setStartTime(Date.now());
    const value = e.target.value;
    setInput(value);

    // Check if sentence completed
    if (value === text) {
      setFinished(true);
      setTime((Date.now() - startTime) / 1000);
    }
  };

  // WPM calculation
  const calculateWPM = () => {
    const minutes = time / 60;
    return Math.round((input.length / 5) / minutes || 0);
  };

  // Accuracy calculation
  const calculateAccuracy = () => {
    if (input.length === 0) return 100;

    let correct = 0;
    for (let i = 0; i < input.length; i++) {
      if (input[i] === text[i]) correct++;
    }

    return Math.round((correct / input.length) * 100);
  };

  const handleRestart = () => {
    const nextSentence = sentences[Math.floor(Math.random() * sentences.length)];
    setText(nextSentence);
    setInput("");
    setStartTime(null);
    setTime(0);
    setFinished(false);
    inputRef.current.focus();
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <p className="mb-4 text-gray-800 text-lg">{text}</p>
      <textarea
        ref={inputRef}
        value={input}
        onChange={handleChange}
        placeholder="Start typing here..."
        className="w-full border border-gray-300 rounded p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        rows={3}
        disabled={finished}
      />
      <div className="flex justify-between items-center mb-4 text-black">
        <p>Time: {time.toFixed(1)}s</p>
        <p>WPM: {calculateWPM()}</p>
        <p>Accuracy: {calculateAccuracy()}%</p>
      </div>
      {finished && (
        <button
          onClick={handleRestart}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Next Sentence
        </button>
      )}
    </div>
  );
}