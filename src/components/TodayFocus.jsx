import { Link } from 'react-router';

export default function TodayFocus(props) {
  const { tasks, progress } = props;

  const rows = tasks.map((item) => {
    let checkClass = 'task-check';
    let checkMark = '';
    if (item.done) {
      checkClass = 'task-check done';
      checkMark = '✓';
    }

    let pin = null;
    if (item.pinned) {
      pin = <span className="pin"><span aria-hidden="true">★</span><span className="sr-only">Pinned</span></span>;
    }

    let due = null;
    if (item.dueLabel) {
      let dueClass = 'task-due';
      if (item.dueSoon) {
        dueClass = 'task-due soon';
      }
      due = <span className={dueClass}>{item.dueLabel}</span>;
    }

    return (
      <div className="task-row" key={item.id}>
        <span className={checkClass}>{checkMark}</span>
        <div>
          <p className="task-name">{item.name}</p>
          <p className="task-meta">{item.meta}</p>
        </div>
        {pin}
        {due}
      </div>
    );
  });

  let progressMessage = 'A steady pace is still progress.';
  if (progress.done === 0) {
    progressMessage = 'Start with one small step.';
  } else if (progress.done === progress.total) {
    progressMessage = 'Everything is done for today. Nice work!';
  }

  return (
    <section className="panel panel-pad" aria-labelledby="today-tasks-title">
      <div className="panel-heading">
        <h2 id="today-tasks-title">Today's focus</h2>
        <Link className="text-link" to="/create-task">See all tasks →</Link>
      </div>
      <div className="progress-card">
        <div className="progress-top">
          <div>
            <p className="progress-title">Completed today</p>
            <p className="progress-copy">{progressMessage}</p>
          </div>
          <span className="progress-count">
            {progress.done}
            <span className="progress-denominator">/ {progress.total}</span>
          </span>
        </div>
        <progress
          className="progress-bar"
          value={progress.done}
          max={progress.total}
          aria-label={progress.done + ' of ' + progress.total + ' tasks complete'}
        ></progress>
      </div>

      <div className="task-list">
        {rows}
      </div>
    </section>
  );
}