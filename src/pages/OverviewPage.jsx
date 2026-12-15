import TodayFocus from '../components/TodayFocus.jsx';
import Week from '../components/Week.jsx';

function OverviewPage(props) {
  const { taskData } = props;
  const today = new Date();
  const dateKey = (date) => {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return [date.getFullYear(), month, day].join('-');
  };

  const focusTasks = taskData.tasks.filter((task) => {
    return task.pinned || task.dueDate === dateKey(today);
  });
  const tasks = focusTasks.map((task) => {
    return {
      ...task,
      name: task.title,
      meta: task.course,
      dueLabel: task.done ? 'Done' : task.dueDate === dateKey(today) ? 'Due today' : '',
      dueSoon: !task.done && task.dueDate === dateKey(today)
    };
  });
  const progress = { done: tasks.filter((task) => task.done).length, total: tasks.length };

  const weekDays = [];
  const mondayOffset = (today.getDay() + 6) % 7;
  for (let day = 0; day < 7; day++) {
    const date = new Date(today);
    date.setDate(today.getDate() - mondayOffset + day);
    const hasTasks = taskData.tasks.some((task) => task.dueDate === dateKey(date));
    weekDays.push({
      name: date.toLocaleDateString('en-US', { weekday: 'short' }),
      date: date.getDate(),
      dot: hasTasks ? 'green' : '',
      today: day === mondayOffset
    });
  }

  return (
    <>
     {/* Greeting */}
      <section className="today" id="dashboard" aria-labelledby="dashboard-title">
        <div className="greeting-row">
          <div>
            <h1 id="dashboard-title">
              Good morning, Angel
              <img className="greeting-bunny" src="/img/bunny.png" alt="a brown bunny" />
            </h1>
          </div>
        </div>
      </section>

      {taskData.loading && <p role="status">Loading tasks…</p>}
      {taskData.error && <p role="alert">{taskData.error}</p>}
      {!taskData.loading && !taskData.error && (
        tasks.length > 0
          ? <TodayFocus tasks={tasks} progress={progress} />
          : <p className="panel panel-pad">No tasks are pinned or due today.</p>
      )}
      
      <Week weekDays={ weekDays } />
    </>
  )
}

export default OverviewPage