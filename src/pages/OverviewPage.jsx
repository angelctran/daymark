import Greeting from '../components/Greeting.jsx';
import TodayFocus from '../components/TodayFocus.jsx';
import Week from '../components/Week.jsx';

// Turns a Date into "YYYY-MM-DD", the format tasks use for dueDate
function dateKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return [date.getFullYear(), month, day].join('-');
}

export default function OverviewPage(props) {
  const { taskData, profile } = props;
  const today = new Date();
  const todayKey = dateKey(today);

  const focusTasks = taskData.tasks.filter((task) => {
    return task.pinned || task.dueDate === todayKey;
  });
  const tasks = focusTasks.map((task) => {
    let dueLabel = '';
    if (task.done) {
      dueLabel = 'Done';
    } else if (task.dueDate === todayKey) {
      dueLabel = 'Due today';
    }
    return {
      ...task,
      name: task.title,
      meta: task.course,
      dueLabel: dueLabel,
      dueSoon: !task.done && task.dueDate === todayKey
    };
  });
  const progress = { done: tasks.filter((task) => task.done).length, total: tasks.length };

  // Build Monday to Sunday of the current week, so the calendar moves forward every week
  const weekDays = [];
  const mondayOffset = (today.getDay() + 6) % 7;
  for (let day = 0; day < 7; day++) {
    const date = new Date(today);
    date.setDate(today.getDate() - mondayOffset + day);
    const key = dateKey(date);
    const hasTasks = taskData.tasks.some((task) => task.dueDate === key);
    weekDays.push({
      key: key,
      name: date.toLocaleDateString('en-US', { weekday: 'short' }),
      month: date.toLocaleDateString('en-US', { month: 'long' }),
      date: date.getDate(),
      dot: hasTasks ? 'green' : '',
      today: day === mondayOffset
    });
  }

  let focusContent = null;
  if (!taskData.loading && !taskData.error) {
    if (tasks.length > 0) {
      focusContent = <TodayFocus tasks={tasks} progress={progress} />;
    } else {
      focusContent = <p className="panel panel-pad">No tasks are pinned or due today.</p>;
    }
  }

  return (
    <>
      <Greeting firstName={profile.firstName} today={today} />

      {taskData.loading && <p role="status">Loading tasks…</p>}
      {taskData.error && <p role="alert">{taskData.error}</p>}
      {focusContent}

      <Week weekDays={weekDays} />
    </>
  );
}
