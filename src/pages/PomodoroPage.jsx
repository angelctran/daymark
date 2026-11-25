import { useState, useEffect } from 'react';

import { useState, useEffect } from 'react';

// The three modes and how many minutes each one lasts
const MODES = [
  { id: 'work', label: 'Focus', minutes: 25 },
  { id: 'short-break', label: 'Break', minutes: 5 },
  { id: 'long-break', label: 'Long Break', minutes: 15 },
];

function PomodoroPage() {
  // Things the page needs to remember
  const [mode, setMode] = useState(MODES[0]);   // which mode is picked
  const [minutes, setMinutes] = useState(25);   // minutes left
  const [seconds, setSeconds] = useState(0);    // seconds left
  const [isRunning, setIsRunning] = useState(false); // is the timer going?

  // Runs whenever the time or running status changes.
  // While running, wait 1 second, then take 1 second off.
  useEffect(() => {
    if (!isRunning) return;

    // Reached 00:00, so stop
    if (minutes === 0 && seconds === 0) {
      setIsRunning(false);
      return;
    }

    const timeout = setTimeout(() => {
      if (seconds > 0) {
        setSeconds(seconds - 1);
      } else {
        // seconds ran out, so take 1 minute and start again at 59
        setMinutes(minutes - 1);
        setSeconds(59);
      }
    }, 1000);

    return () => clearTimeout(timeout); // clean up the old countdown
  }, [isRunning, minutes, seconds]);

  // Start: turn the timer on
  function handleStart() {
    setIsRunning(true);
  }

  // Pause: turn the timer off (the time left stays the same)
  function handlePause() {
    setIsRunning(false);
  }

  // Reset: put the time back to the full time and stop
  function handleReset() {
    setMinutes(mode.minutes);
    setSeconds(0);
    setIsRunning(false);
  }

  // Switch mode: pick the new mode, set its time, and stop
  function handleSwitchMode(newMode) {
    setMode(newMode);
    setMinutes(newMode.minutes);
    setSeconds(0);
    setIsRunning(false);
  }

  const timeIsUp = minutes === 0 && seconds === 0;

  return (
    <section className="today">
      <div className="page-intro">
        <p className="eyebrow">FOCUS TIME</p>
        <h1>Pomodoro timer</h1>
      </div>

      <div className="timer-box">
        {/* One button for each mode */}
        <div className="timer-modes">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              className={'timer-mode-button' + (m.id === mode.id ? ' is-active' : '')}
              onClick={() => handleSwitchMode(m)}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* The time, with a leading 0 when needed (5 becomes 05) */}
        <p className="timer-display">
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </p>

        {/* The buttons */}
        <div className="timer-controls">
          <button
            type="button"
            className="timer-button timer-button-start"
            onClick={handleStart}
            disabled={isRunning || timeIsUp}
          >
            Start
          </button>

          <div className="timer-secondary-controls">
            <button
              type="button"
              className="timer-button"
              onClick={handlePause}
              disabled={!isRunning}
            >
              Pause
              <span className="material-symbols-outlined" aria-hidden="true">pause</span>
            </button>

            <button type="button" className="timer-button" onClick={handleReset}>
              Reset
              <span className="material-symbols-outlined" aria-hidden="true">refresh</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PomodoroPage;