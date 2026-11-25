import { Link } from 'react-router-dom';
import { useState } from 'react';
import TodayFocus from '../components/TodayFocus.jsx';
import Week from '../components/Week.jsx';

// Hard-coded data for now, passed to the components as props
const tasks= [
  { id: 1, name: 'Read chapter 4', meta: 'INFO 340 · 25 min', done: true, dueLabel: 'Done', dueSoon: true },
  { id: 2, name: 'Finish wireframe sketches', meta: 'INFO 340 · Studio project', done: false, dueLabel: 'Due today' },
  { id: 3, name: 'Review biology notes', meta: 'BIO 180 · 20 min', done: false, pinned: true },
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

function OverviewPage() {

  return (
    <>
      {/* Greeting */}
      <section className="today" id="dashboard" aria-labelledby="dashboard-title">
        <div className="greeting-row">
          <div>
            <p className="eyebrow">YOUR WEDNESDAY OVERVIEW</p>
            <h1 id="dashboard-title">
              Good morning, Angel
              <img className="greeting-bunny" src="/img/bunny.png" alt="a brown bunny" />
            </h1>
          </div>
          <Link className="primary-link" to="/create-task">
            <span aria-hidden="true">＋</span>
            Add a task
          </Link>
        </div>
      </section>

      {/* Today's focus */}
      <TodayFocus tasks={ tasks } progress={ progress } />

      {/* This week */}
      <Week days={ weekDays } />
    </>
  )

}

export default OverviewPage