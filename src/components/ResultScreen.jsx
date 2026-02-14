function ResultScreen({ wpm, accuracy, time, onRestart }) {
  let message, emoji;
  if (wpm >= 60) {
    message = "Blazing fast! You're a typing machine!";
    emoji = "🔥";
  } else if (wpm >= 40) {
    message = "Great speed! Above average typing!";
    emoji = "⚡";
  } else if (wpm >= 25) {
    message = "Solid effort! Keep practicing!";
    emoji = "💪";
  } else {
    message = "Nice start! Practice makes perfect!";
    emoji = "🌱";
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700 text-center">
      <div className="text-6xl mb-4">{emoji}</div>
      <h2 className="text-2xl font-bold text-sky-400 mb-6">Test Complete!</h2>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div>
          <p className="text-3xl font-bold text-sky-400">{wpm}</p>
          <p className="text-xs uppercase tracking-widest text-slate-500 mt-1">WPM</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-emerald-400">{accuracy}%</p>
          <p className="text-xs uppercase tracking-widest text-slate-500 mt-1">Accuracy</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-violet-400">{formatTime(time)}</p>
          <p className="text-xs uppercase tracking-widest text-slate-500 mt-1">Time</p>
        </div>
      </div>

      <p className="text-slate-400 mb-6">{message}</p>

      <button
        onClick={onRestart}
        className="px-8 py-3 border-2 border-sky-500 text-sky-400 rounded-lg font-bold
                   hover:bg-sky-500 hover:text-slate-900 transition-all duration-200 cursor-pointer"
      >
        Try Again
      </button>
    </div>
  );
}

export default ResultScreen;
