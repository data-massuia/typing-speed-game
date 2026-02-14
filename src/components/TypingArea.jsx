function TypingArea({ passage, userInput }) {
  return (
    <div className="bg-slate-800/50 rounded-2xl p-6 mb-6 border border-slate-700">
      {/* The passage — each character is individually colored */}
      <div className="font-mono text-lg leading-relaxed tracking-wide mb-6 select-none">
        {passage.split("").map((char, index) => {
          let colorClass;

          if (index < userInput.length) {
            // Character has been typed — green if correct, red if wrong
            colorClass =
              userInput[index] === char
                ? "text-emerald-400"
                : "text-red-400 bg-red-400/20 rounded";
          } else if (index === userInput.length) {
            // Current character to type — highlighted cursor
            colorClass = "text-white bg-sky-500/30 rounded border-b-2 border-sky-400";
          } else {
            // Not yet typed
            colorClass = "text-slate-500";
          }

          return (
            <span key={index} className={colorClass}>
              {char}
            </span>
          );
        })}
      </div>

      {/* Hidden input that captures keystrokes */}
      <p className="text-slate-500 text-sm text-center">
        {userInput.length === 0
          ? "Start typing to begin..."
          : `${passage.length - userInput.length} characters remaining`}
      </p>
    </div>
  );
}

export default TypingArea;
