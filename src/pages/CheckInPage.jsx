import { useState } from 'react';

const WEEK_DAYS = [
  { name: "Mon", date: 19, done: 4 },
  { name: "Tue", date: 20, done: 2 },
  { name: "Wed", date: 21, done: 3, isToday: true },
  { name: "Thu", date: 22 },
  { name: "Fri", date: 23 },
  { name: "Sat", date: 24 },
  { name: "Sun", date: 25 }
];

const DONE_TODAY = [
  "Read chapter 4 · INFO 340",
  "Sent a note to my project group · INFO 340",
  "Took a real lunch break"
];

const MOODS = [
  { value: "good", face: "☻", label: "Pretty good" },
  { value: "steady", face: "☼", label: "Steady" },
  { value: "tired", face: "◡", label: "A little tired" },
  { value: "a-lot", face: "☹", label: "It's a lot" }
];

function CheckInPage() {

  const [mood, setMood] = useState('');
  const [reflection, setReflection] = useState('');
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  const handleMoodChange = (event) => {
    setMood(event.target.value);
    setSaved(false);
    setError('');
  }

  const handleReflectionChange = (event) => {
    setReflection(event.target.value);
    setSaved(false);
  }

  const handleSave = () => {
    if (mood === '') {
      setError('Pick a feeling before saving.');
      setSaved(false);
      return;
    }
    setError('');
    setSaved(true);
  }

  const dayArray = WEEK_DAYS.map((day) => {
    let className = "day";
    if (day.isToday) {
      className = "day today-day";
    }

    return (
      <div key={day.name} className={className}>
        <span className="day-name">{day.name}</span>
        <span className="day-date">{day.date}</span>
        {day.done !== undefined && <span className="day-count">{day.done} done</span>}
        {day.isToday && <span className="sr-only">Today</span>}
      </div>
    );
  });

  const doneArray = DONE_TODAY.map((task) => {
    return <li key={task}>{task}</li>;
  });

  const moodArray = MOODS.map((option) => {
    return (
      <label key={option.value} className="mood-option">
        <input
          type="radio"
          name="mood"
          value={option.value}
          checked={mood === option.value}
          onChange={handleMoodChange}
        />
        <span className="mood-face" aria-hidden="true">{option.face}</span>
        {option.label}
      </label>
    );
  });

  return (
    <section className="today" aria-labelledby="checkin-title">
      <div className="page-intro">
        <p className="eyebrow">DAILY CHECK-IN · WEDNESDAY, OCTOBER 21</p>
        <h1 id="checkin-title">How are you, really?</h1>
      </div>
      <div className="panel panel-pad checkin-panel">

        <div className="checkin-summary">
          <div className="panel-heading">
            <h2>Your week so far</h2>
            <span className="task-due soon">{DONE_TODAY.length} tasks done today</span>
          </div>
          <div className="week-days" aria-label="Tasks completed each day this week">
            {dayArray}
          </div>
          <p className="done-title">Completed today</p>
          <ul className="done-list">
            {doneArray}
          </ul>
        </div>

        <fieldset className="mood-fieldset">
          <legend>Pick the feeling that's closest</legend>
          <div className="mood-options">
            {moodArray}
          </div>
        </fieldset>

        <label className="reflection-field" htmlFor="reflection-note">
          What would make today feel more manageable?
        </label>
        <textarea
          className="reflection-box"
          id="reflection-note"
          rows="4"
          placeholder="A thought, a plan, or just a few words..."
          value={reflection}
          onChange={handleReflectionChange}
        />

        <div className="checkin-actions">
          <button className="primary-link" type="button" onClick={handleSave}>
            Save check-in
            <span aria-hidden="true">✓</span>
          </button>
        </div>

        {error && <p className="form-error" role="alert">{error}</p>}

        {saved && (
          <p className="saved-note show" role="status">
            <span aria-hidden="true">✓</span>
            Check-in saved.
          </p>
        )}
      </div>
    </section>
  )

}

export default CheckInPage
