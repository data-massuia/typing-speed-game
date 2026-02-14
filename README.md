# Speed Typer

A typing speed test game built with React and Tailwind CSS. Type passages as fast as you can with real-time WPM, accuracy, and character highlighting.

**[Play the game live](https://data-massuia.github.io/typing-speed-game/)**

![Screenshot](screenshot.png)

## How to Play

1. Start typing — the timer begins on your first keystroke
2. Characters turn green (correct) or red (wrong) as you type
3. Backspace to fix mistakes
4. WPM and accuracy update in real time
5. Finish the passage to see your final results
6. Click "Try Again" for a new random passage

## Tech Stack

- **React 19** — component-based UI
- **Tailwind CSS 4** — utility-first styling (no separate CSS files!)
- **Vite** — build tool with hot module replacement

## What I Learned

- **Tailwind CSS** — utility-first styling directly in JSX (`text-sky-400`, `rounded-xl`, `hover:bg-sky-500`)
- **No CSS files needed** — all styling through Tailwind utility classes
- **`useEffect` hook** — managing side effects (keyboard listeners, timers) with cleanup functions
- **`useRef` hook** — storing mutable values that don't trigger re-renders
- **Derived state** — calculating values (WPM, accuracy) from existing state instead of separate tracking
- **Event cleanup** — preventing memory leaks by removing listeners in useEffect cleanup
- **Debugging state bugs** — fixing race conditions in React's state batching

## Run Locally

```bash
npm install
npm run dev
```

## Project 5 of 12

This is the fifth project in my [Vibe Coding Game Dev Course](https://github.com/data-massuia) — learning to code by building games with AI assistance.
