import { useState, useEffect, useRef } from "react";
import passages from "./data/passages";
import TypingArea from "./components/TypingArea";
import Stats from "./components/Stats";
import ResultScreen from "./components/ResultScreen";

function App() {
  // ---- STATE ----
  const [passage, setPassage] = useState("");
  const [userInput, setUserInput] = useState("");
  const [gameState, setGameState] = useState("waiting"); // waiting, playing, finished
  const [startTime, setStartTime] = useState(null);
  const [elapsed, setElapsed] = useState(0);
  const [totalKeystrokes, setTotalKeystrokes] = useState(0);

  // useRef — like useState but does NOT trigger re-renders.
  // Perfect for the timer interval reference.
  const timerRef = useRef(null);

  // ---- PICK RANDOM PASSAGE ----
  useEffect(() => {
    pickNewPassage();
  }, []); // Empty array = run once when component first mounts

  function pickNewPassage() {
    const randomIndex = Math.floor(Math.random() * passages.length);
    setPassage(passages[randomIndex]);
  }

  // ---- TIMER ----
  useEffect(() => {
    if (gameState === "playing") {
      timerRef.current = setInterval(() => {
        setElapsed(Math.floor((Date.now() - startTime) / 1000));
      }, 200);
    }

    // Cleanup function — runs when the effect re-runs or component unmounts.
    // This prevents memory leaks from orphaned timers.
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameState, startTime]);

  // ---- KEYBOARD INPUT ----
  useEffect(() => {
    function handleKeyDown(e) {
      // Ignore modifier keys and special keys
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.key === "Tab" || e.key === "Escape") return;

      // Prevent page scrolling on space
      if (e.key === " ") e.preventDefault();

      if (gameState === "finished") return;

      // Backspace — remove last character
      if (e.key === "Backspace") {
        setUserInput((prev) => prev.slice(0, -1));
        return;
      }

      // Only accept printable characters
      if (e.key.length !== 1) return;

      // Start game on first keystroke
      if (gameState === "waiting") {
        setGameState("playing");
        setStartTime(Date.now());
      }

      // Track total keystrokes for stats
      setTotalKeystrokes((prev) => prev + 1);

      setUserInput((prev) => {
        const newInput = prev + e.key;

        // Check if passage is complete
        if (newInput.length === passage.length) {
          setGameState("finished");
          setElapsed(Math.floor((Date.now() - startTime) / 1000));
        }

        return newInput;
      });
    }

    window.addEventListener("keydown", handleKeyDown);

    // Cleanup — remove listener when effect re-runs
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [gameState, passage, startTime]);

  // ---- CALCULATED STATS ----
  const timeInMinutes = elapsed / 60 || 0;
  const wordsTyped = userInput.trim().split(/\s+/).filter(Boolean).length;
  const wpm = timeInMinutes > 0 ? Math.round(wordsTyped / timeInMinutes) : 0;
  // Calculate accuracy from what's currently typed vs the passage
  const correctChars = userInput.split("").filter((char, i) => char === passage[i]).length;
  const accuracy =
    userInput.length > 0
      ? Math.round((correctChars / userInput.length) * 100)
      : 100;

  // ---- RESTART ----
  function handleRestart() {
    pickNewPassage();
    setUserInput("");
    setGameState("waiting");
    setStartTime(null);
    setElapsed(0);
    setTotalKeystrokes(0);
  }

  // ---- RENDER ----
  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <h1 className="text-4xl font-bold text-center mb-2 bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
          Speed Typer
        </h1>
        <p className="text-slate-500 text-center mb-8 text-sm">
          Type the passage as fast and accurately as you can
        </p>

        {gameState === "finished" ? (
          <ResultScreen
            wpm={wpm}
            accuracy={accuracy}
            time={elapsed}
            onRestart={handleRestart}
          />
        ) : (
          <>
            <Stats wpm={wpm} accuracy={accuracy} time={elapsed} />
            <TypingArea passage={passage} userInput={userInput} />

            {/* Progress bar */}
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-sky-500 to-cyan-400 rounded-full transition-all duration-300"
                style={{
                  width: `${passage.length > 0 ? (userInput.length / passage.length) * 100 : 0}%`,
                }}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
