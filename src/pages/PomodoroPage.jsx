import { useState, useEffect } from 'react';

const MODES = [
  { id: 'work', label: 'Focus', minutes: 25 },
  { id: 'short-break', label: 'Break', minutes: 5 },
  { id: 'long-break', label: 'Long Break', minutes: 15 },
];

const formatTime = (s) =>
  `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

function ModeButton({ mode, isActive, onSelect }) {
  return (
    <button
      type="button"
      className={'timer-mode-button' + (isActive ? ' is-active' : '')}
      onClick={() => onSelect(mode)}
    >
      {mode.label}
    </button>
  );
}

function PomodoroPage() {
  const [modeId, setModeId] = useState('work');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  const mode = MODES.find((m) => m.id === modeId);

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning]);

  const switchMode = (m) => {
    setModeId(m.id);
    setSecondsLeft(m.minutes * 60);
    setIsRunning(false);
  };

  const reset = () => {
    setSecondsLeft(mode.minutes * 60);
    setIsRunning(false);
  };


  
  return (
    <section className="today">
      <div className="page-intro">
        <p className="eyebrow">FOCUS TIME</p>
        <h1>Pomodoro timer</h1>
      </div>

      <div className="timer-box">
        <div className="timer-modes">
          {MODES.map((m) => (
            <ModeButton
              key={m.id}
              mode={m}
              isActive={m.id === modeId}
              onSelect={switchMode}
            />
          ))}
        </div>

        <p className="timer-display">{formatTime(secondsLeft)}</p>

        <div className="timer-controls">
          <button
            type="button"
            className="timer-button timer-button-start"
            onClick={() => setIsRunning(true)}
            disabled={isRunning || secondsLeft === 0}
          >
            Start
          </button>

          <div className="timer-secondary-controls">
            <button
              type="button"
              className="timer-button"
              onClick={() => setIsRunning(false)}
              disabled={!isRunning}>
              Pause
              <span className="material-symbols-outlined" aria-hidden="true">pause</span>
            </button>
            <button type="button" className="timer-button" onClick={reset}>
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