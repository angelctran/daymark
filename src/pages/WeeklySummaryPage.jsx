const MOOD_INFO = {
  "good": { face: "☻", label: "Pretty good" },
  "steady": { face: "☼", label: "Steady" },
  "tired": { face: "◡", label: "A little tired" },
  "a-lot": { face: "☹", label: "It's a lot" }
};

// Mood picked at each day's check-in last week (null = no check-in)
const WEEK_MOODS = [
  { name: "Mon", date: 12, mood: "steady" },
  { name: "Tue", date: 13, mood: "good" },
  { name: "Wed", date: 14, mood: "steady" },
  { name: "Thu", date: 15, mood: "a-lot" },
  { name: "Fri", date: 16, mood: "steady" },
  { name: "Sat", date: 17, mood: null },
  { name: "Sun", date: 18, mood: "tired" }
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

  const statArray = WEEK_STATS.map((stat) => {
    return (
      <div key={stat.label} className="panel panel-pad">
        <span className="stat-number">{stat.number}</span>
        <span className="stat-label">{stat.label}</span>
      </div>
    );
  });

  const moodDayArray = WEEK_MOODS.map((day) => {
    if (day.mood === null) {
      return (
        <div key={day.name} className="day mood-none">
          <span className="day-name">{day.name}</span>
          <span className="day-date">{day.date}</span>
          <span className="day-mood-face" aria-hidden="true">·</span>
          <span className="day-mood-label">No check-in</span>
        </div>
      );
    }

    const info = MOOD_INFO[day.mood];
    return (
      <div key={day.name} className={"day mood-" + day.mood}>
        <span className="day-name">{day.name}</span>
        <span className="day-date">{day.date}</span>
        <span className="day-mood-face" aria-hidden="true">{info.face}</span>
        <span className="day-mood-label">{info.label}</span>
      </div>
    );
  });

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
        </div>
        <div className="week-days" aria-label="Mood picked at each day's check-in">
          {moodDayArray}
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
