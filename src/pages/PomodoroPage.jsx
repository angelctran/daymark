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

    
    if (minutes === 0 && seconds === 0) {
      setIsRunning(false);
      return;
    }

    const timeout = setTimeout(() => {
      if (seconds > 0) {
        setSeconds(seconds - 1);
      } else {
        
        setMinutes(minutes - 1);
        setSeconds(59);
      }
    }, 1000);

    return () => clearTimeout(timeout); 
  }, [isRunning, minutes, seconds]);

 
  function handleStart() {
  console.log('start clicked');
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


        <p className="timer-display">
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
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