function Stats({ wpm, accuracy, time }) {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 text-center">
        <p className="text-xs uppercase tracking-widest text-slate-500 mb-1">WPM</p>
        <p className="text-2xl font-bold text-sky-400">{wpm}</p>
      </div>
      <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 text-center">
        <p className="text-xs uppercase tracking-widest text-slate-500 mb-1">Accuracy</p>
        <p className="text-2xl font-bold text-emerald-400">{accuracy}%</p>
      </div>
      <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 text-center">
        <p className="text-xs uppercase tracking-widest text-slate-500 mb-1">Time</p>
        <p className="text-2xl font-bold text-violet-400">{formatTime(time)}</p>
      </div>
    </div>
  );
}

export default Stats;
