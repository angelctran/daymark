import { useState, useEffect } from 'react';
import { getDatabase, ref, onValue } from 'firebase/database';
import StatCard from '../components/StatCard.jsx';
import MoodDay from '../components/MoodDay.jsx';
import DayReflection from '../components/DayReflection.jsx';
import WinsGroup from '../components/WinsGroup.jsx';

const MOOD_INFO = {
  "good": { face: "☻", label: "Pretty good" },
  "steady": { face: "☼", label: "Steady" },
  "tired": { face: "◡", label: "A little tired" },
  "a-lot": { face: "☹", label: "It's a lot" }
};

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTH_NAMES = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"];

// Builds the last 7 days (ending today), filling in each day's check-in from the database.
// If there were several check-ins on one day, the most recent one is used.
function buildWeek(checkins) {
  const week = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    const checkinsThatDay = checkins.filter((checkin) => {
      return new Date(checkin.timestamp).toDateString() === date.toDateString();
    });
    const latest = checkinsThatDay.sort((a, b) => b.timestamp - a.timestamp)[0];

    week.push({
      name: DAY_NAMES[date.getDay()].slice(0, 3),
      fullName: DAY_NAMES[date.getDay()],
      monthName: MONTH_NAMES[date.getMonth()],
      date: date.getDate(),
      mood: latest ? latest.mood : null,
      reflection: latest ? latest.reflection : null
    });
  }
  return week;
}

// Finds the mood picked most often this week
function findMostCommonMood(week) {
  const counts = {};
  week.forEach((day) => {
    if (day.mood !== null) {
      counts[day.mood] = (counts[day.mood] || 0) + 1;
    }
  });
  const moods = Object.keys(counts);
  if (moods.length === 0) {
    return "—";
  }
  const topMood = moods.reduce((best, mood) => (counts[mood] > counts[best] ? mood : best));
  return MOOD_INFO[topMood].label;
}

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
function WeeklySummaryPage() {

  const [checkins, setCheckins] = useState([]);

  // Listen to the saved check-ins in the database; updates live when a new one is saved
  useEffect(() => {
    const db = getDatabase();
    const checkinsRef = ref(db, 'checkins');

    const unsubscribe = onValue(checkinsRef, (snapshot) => {
      const data = snapshot.val() || {};
      const list = Object.keys(data).map((key) => {
        return { id: key, ...data[key] };
      });
      setCheckins(list);
    });

    return () => unsubscribe();
  }, []);

  const week = buildWeek(checkins);
  const daysCheckedIn = week.filter((day) => day.mood !== null).length;

  const weekStats = [
    { number: String(totalTasks), label: "tasks completed" },
    { number: daysCheckedIn + " / 7", label: "days checked in" },
    { number: findMostCommonMood(week), label: "most common mood" }
  ];

  const [selectedDayName, setSelectedDayName] = useState(week[6].name);
  const selectedDay = week.find((day) => day.name === selectedDayName);

  const firstDay = week[0];
  const lastDay = week[6];

  const statArray = weekStats.map((stat) => {
    return <StatCard key={stat.label} number={stat.number} label={stat.label} />;
  });

  const moodDayArray = week.map((day) => {
    return (
      <MoodDay
        key={day.name}
        day={day}
        moodInfo={MOOD_INFO[day.mood]}
        isSelected={day.name === selectedDayName}
        onSelect={setSelectedDayName}
      />
    );
  });

  const winsArray = WINS_BY_COURSE.map((group) => {
    return <WinsGroup key={group.course} course={group.course} tasks={group.tasks} />;
  });

  return (
    <section className="today" aria-labelledby="weekly-title">
      <div className="page-intro">
        <p className="eyebrow">
          LAST 7 DAYS · {firstDay.monthName.toUpperCase()} {firstDay.date} – {lastDay.monthName.toUpperCase()} {lastDay.date}
        </p>
        <h1 id="weekly-title">Your week in review</h1>
        <p>A look back at your check-ins and reflections from the past seven days.</p>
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
        <DayReflection day={selectedDay} moodInfo={MOOD_INFO[selectedDay.mood]} />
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
