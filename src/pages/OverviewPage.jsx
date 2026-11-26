import TopBar from '../components/TopBar.jsx';
import TodayFocus from '../components/TodayFocus.jsx';
import Week from '../components/Week.jsx';
import Reminders from '../components/Reminders.jsx';

// Hard-coded data for now passed to the components as props
const TOPBAR = {
  dayName: 'Wednesday',
  dateText: 'October 21',
  reminderCount: 3,
  initials: 'AT',
  fullName: 'Angel Tran',
};

const tasks= [
  { id: 1, name: 'Read chapter 4', meta: 'INFO 340 - 25 min', done: true, dueLabel: 'Done', dueSoon: true },
  { id: 2, name: 'Finish wireframe sketches', meta: 'INFO 340 - Studio project', done: false, dueLabel: 'Due today' },
  { id: 3, name: 'Review biology notes', meta: 'BIO 180 - 20 min', done: false, pinned: true },
];

const progress= { done: 3, total: 5 };

const weekDays= [
  { name: 'Mon', date: 19, dot: 'green' },
  { name: 'Tue', date: 20, dot: '' },
  { name: 'Wed', date: 21, dot: 'yellow', today: true },
  { name: 'Thu', date: 22, dot: '' },
  { name: 'Fri', date: 23, dot: 'green' },
  { name: 'Sat', date: 24, dot: null },
  { name: 'Sun', date: 25, dot: 'yellow' },
];

const REMINDERS = [
  { id: 1, icon: '♧', title: 'Research summary · Due tomorrow', text: 'INFO 340.' },
  { id: 2, icon: '♧', title: 'Lab worksheet · Due Friday', text: 'CHEM 142. Questions 1-8, about 30 minutes.' },
  { id: 3, icon: '♡', title: 'Daily check-in', text: "You haven't checked in today.", linkText: 'Check in now →', linkTo: '/check-in' },
];

function OverviewPage() {

  return (
    <>
     {/* Greeting */}
      <section className="today" id="dashboard" aria-labelledby="dashboard-title">
        <div className="greeting-row">
          <div>
            <h1 id="dashboard-title">
              Good morning, Angel
              <img className="greeting-bunny" src="draft-1/img/bunny.png" alt="a brown bunny" />
            </h1>
          </div>
        </div>
      </section>

      {/* Today's focus */}
      <TodayFocus tasks={ tasks } progress={ progress } />

      {/* This week */}
      <Week weekDays={ weekDays } />
    </>
  )
}

export default OverviewPage