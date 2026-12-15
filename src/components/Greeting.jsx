import { Link } from 'react-router';

export default function Greeting(props) {
  const { firstName, today } = props;

  // Pick the greeting from the current hour
  const hour = today.getHours();
  let timeOfDay = 'evening';
  if (hour < 12) {
    timeOfDay = 'morning';
  } else if (hour < 17) {
    timeOfDay = 'afternoon';
  }

  // Only add the name if the user has set one in their profile
  let greetingText = 'Good ' + timeOfDay;
  if (firstName) {
    greetingText = greetingText + ', ' + firstName;
  }

  const dayName = today.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();

  return (
    <section className="today" id="dashboard" aria-labelledby="dashboard-title">
      <div className="greeting-row">
        <div>
          <p className="eyebrow">YOUR {dayName} OVERVIEW</p>
          <h1 id="dashboard-title">
            {greetingText}
            <img className="greeting-bunny" src="/img/bunny.png" alt="a brown bunny" />
          </h1>
        </div>
        <Link className="primary-link" to="/create-task">
          <span aria-hidden="true">＋</span>
          Add a task
        </Link>
      </div>
    </section>
  );
}