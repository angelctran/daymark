import { useState, useEffect } from 'react';

const MODES = [
  { id: 'work', label: 'Focus', minutes: 25 },
  { id: 'short-break', label: 'Break', minutes: 5 },
  { id: 'long-break', label: 'Long Break', minutes: 15 },
];

function PomodoroPage() {
 
  const [mode, setMode] = useState(MODES[0]);   
  const [minutes, setMinutes] = useState(25);   
  const [seconds, setSeconds] = useState(0);    
  const [isRunning, setIsRunning] = useState(false); 

 
  useEffect(() => {
    if (!isRunning) return;

    const timeout = setTimeout(() => {
      if (seconds > 0) {
        setSeconds(seconds - 1);
      } else {
        setMinutes(minutes - 1);
        setSeconds(59);
      }

      if (minutes === 0 && seconds === 1) {
        setIsRunning(false);
      }
    }, 1000);

    return () => clearTimeout(timeout);
  }, [isRunning, minutes, seconds]);

 
  function handleStart() {
  setIsRunning(true);
}

 
  function handlePause() {
    setIsRunning(false);
  }

  
  function handleReset() {
    setMinutes(mode.minutes);
    setSeconds(0);
    setIsRunning(false);
  }

  function resetTimer(timerMode) {
  setMinutes(timerMode.minutes);
  setSeconds(0);
  setIsRunning(false);
}

function handleModeClick(event) {
  const newMode = MODES.find((timerMode) => timerMode.id === event.currentTarget.value);
  setMode(newMode);
  resetTimer(newMode);   
}

  function renderModeButton(timerMode) {
    let buttonClass = 'timer-mode-button';
    if (timerMode.id === mode.id) {
      buttonClass += ' is-active';
    }

    return (
      <button
        key={timerMode.id}
        type="button"
        value={timerMode.id}
        className={buttonClass}
        onClick={handleModeClick}
      >
        {timerMode.label}
      </button>
    );
  }

  const modeButtons = MODES.map(renderModeButton);
  const timeIsUp = minutes === 0 && seconds === 0;
  const timeText = String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');

  return (
    <section className="today">
      <title>Pomodoro Timer</title>
      <div className="page-intro">
        <p className="eyebrow">FOCUS TIME</p>
        <h1>Pomodoro Timer</h1>
      </div>

      <div className="timer-box">

    
        <div className="timer-modes">
          {modeButtons}
        </div>


        <p className="timer-display">
          {timeText}
        </p>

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