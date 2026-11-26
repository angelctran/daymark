import { useState } from 'react';

const MOOD_INFO = {
  "good": { face: "☻", label: "Pretty good" },
  "steady": { face: "☼", label: "Steady" },
  "tired": { face: "◡", label: "A little tired" },
  "a-lot": { face: "☹", label: "It's a lot" }
};

// Mood and reflection from each day's check-in last week (null = no check-in)
const WEEK_MOODS = [
  { name: "Mon", fullName: "Monday", date: 12, mood: "steady",
    reflection: "Starting with the reading first so the rest of the day feels lighter." },
  { name: "Tue", fullName: "Tuesday", date: 13, mood: "good",
    reflection: "Finished the problem set before noon. Keeping the afternoon free for a walk." },
  { name: "Wed", fullName: "Wednesday", date: 14, mood: "steady",
    reflection: "Splitting the proposal into small parts and doing one at a time." },
  { name: "Thu", fullName: "Thursday", date: 15, mood: "a-lot",
    reflection: "Lab report is due tomorrow. Taking a short break, then doing just the methods section." },
  { name: "Fri", fullName: "Friday", date: 16, mood: "steady",
    reflection: "Lab is turned in. Planning to rest tonight and not open my laptop." },
  { name: "Sat", fullName: "Saturday", date: 17, mood: null, reflection: null },
  { name: "Sun", fullName: "Sunday", date: 18, mood: "tired",
    reflection: "Laundry and a call home today. Want to start next week's reading a day earlier." }
];

// Tasks finished last week, grouped by course
const WINS_BY_COURSE = [
  {
    course: "INFO 340",
    tasks: [
      "Read chapters 2 and 3",
      "Finished the problem set",
      "Met with project group",
      "Drafted the project proposal",
      "Turned in the project proposal",
      "Watched the React lecture"
    ]
  },
  {
    course: "CHEM 142",
    tasks: [
      "Pre-lab questions",
      "Lab report",
      "Online quiz",
      "Reviewed notes for the midterm"
    ]
  },
  {
    course: "Personal",
    tasks: [
      "Called home",
      "Did laundry",
      "Went for a walk",
      "Took a real lunch break"
    ]
  }
];

const totalTasks = WINS_BY_COURSE.reduce((total, group) => total + group.tasks.length, 0);
const daysCheckedIn = WEEK_MOODS.filter((day) => day.mood !== null).length;

const WEEK_STATS = [
  { number: String(totalTasks), label: "tasks completed" },
  { number: daysCheckedIn + " / 7", label: "days checked in" },
  { number: "Steady", label: "most common mood" }
];

function WeeklySummaryPage() {

  const [selectedDayName, setSelectedDayName] = useState("Sun");
  const selectedDay = WEEK_MOODS.find((day) => day.name === selectedDayName);

  const statArray = WEEK_STATS.map((stat) => {
    return (
      <div key={stat.label} className="panel panel-pad">
        <span className="stat-number">{stat.number}</span>
        <span className="stat-label">{stat.label}</span>
      </div>
    );
  });

  const moodDayArray = WEEK_MOODS.map((day) => {
    let className = "day mood-none";
    let face = "·";
    let label = "No check-in";
    if (day.mood !== null) {
      className = "day mood-" + day.mood;
      face = MOOD_INFO[day.mood].face;
      label = MOOD_INFO[day.mood].label;
    }
    if (day.name === selectedDayName) {
      className = className + " selected";
    }

    return (
      <button
        key={day.name}
        type="button"
        className={className}
        aria-pressed={day.name === selectedDayName}
        onClick={() => setSelectedDayName(day.name)}
      >
        <span className="day-name">{day.name}</span>
        <span className="day-date">{day.date}</span>
        <span className="day-mood-face" aria-hidden="true">{face}</span>
        <span className="day-mood-label">{label}</span>
      </button>
    );
  });

  let reflectionContent = (
    <p className="day-reflection-empty">You didn't check in this day, and that's okay.</p>
  );
  if (selectedDay.mood !== null) {
    const info = MOOD_INFO[selectedDay.mood];
    reflectionContent = (
      <>
        <p className="day-reflection-mood">
          <span aria-hidden="true">{info.face}</span> Feeling: {info.label}
        </p>
        <blockquote className="day-reflection-note">{selectedDay.reflection}</blockquote>
      </>
    );
  }

  const winsArray = WINS_BY_COURSE.map((group) => {
    const taskItems = group.tasks.map((task) => {
      return <li key={task}>{task}</li>;
    });

    return (
      <div key={group.course} className="wins-group">
        <p className="done-title">
          {group.course} <span className="wins-count">· {group.tasks.length} done</span>
        </p>
        <ul className="done-list">
          {taskItems}
        </ul>
      </div>
    );
  });

  return (
    <section className="today" aria-labelledby="weekly-title">
      <div className="page-intro">
        <p className="eyebrow">POSTED SUNDAY · OCTOBER 12 – 18</p>
        <h1 id="weekly-title">Your week in review</h1>
        <p>A look back at last week's check-ins and reflections. A new summary is posted every Sunday.</p>
      </div>

      <div className="summary-stats">
        {statArray}
      </div>

      <div className="panel panel-pad weekly-panel">
        <div className="panel-heading">
          <h2>Your mood across the week</h2>
          <span className="stat-label">Tap a day to see your reflection</span>
        </div>
        <div className="week-days" aria-label="Mood picked at each day's check-in">
          {moodDayArray}
        </div>
        <div className="day-reflection" aria-live="polite">
          <p className="done-title">
            {selectedDay.fullName}, October {selectedDay.date}
          </p>
          {reflectionContent}
        </div>
      </div>

      <div className="panel panel-pad weekly-panel">
        <div className="panel-heading">
          <h2>Wins this week</h2>
          <span className="task-due soon">{totalTasks} tasks done</span>
        </div>
        <div className="wins-groups">
          {winsArray}
        </div>
      </div>
    </section>
  )

}

export default WeeklySummaryPage
