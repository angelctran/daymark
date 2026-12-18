import { useState } from 'react';
import { getDatabase, ref, push } from 'firebase/database';

const MOODS = [
  { value: "good", face: "☻", label: "Pretty good" },
  { value: "steady", face: "☼", label: "Steady" },
  { value: "tired", face: "◡", label: "A little tired" },
  { value: "a-lot", face: "☹", label: "It's a lot" }
];

function CheckInPage(props) {

  const { userId } = props;
  const [mood, setMood] = useState('');
  const [reflection, setReflection] = useState('');
  const [saving, setSaving] = useState(false);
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
    setSaving(true);

    const db = getDatabase();
    const checkinsRef = ref(db, 'users/' + userId + '/checkins');
    push(checkinsRef, {
      mood: mood,
      reflection: reflection,
      timestamp: Date.now()
    })
      .then(() => {
        setSaving(false);
        setSaved(true);
      })
      .catch((err) => {
        setSaving(false);
        setError('Could not save check-in: ' + err.message);
        setSaved(false);
      });
  }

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

  const todayText = new Date()
    .toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
    .toUpperCase();

  return (
    <section className="today" aria-labelledby="checkin-title">
      <div className="page-intro">
        <p className="eyebrow">DAILY CHECK-IN · {todayText}</p>
        <h1 id="checkin-title">How are you, really?</h1>
      </div>
      <div className="panel panel-pad">

        <fieldset className="mood-fieldset">
          <legend>Pick the feeling that's closest</legend>
          <div className="mood-options">
            {moodArray}
          </div>
        </fieldset>

        <label className="reflection-field" htmlFor="reflection-note">
          What's your plan for today?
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
          <button className="primary-link" type="button" onClick={handleSave} disabled={saving}>
            {saving ? 'Saving…' : 'Save check-in'}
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
