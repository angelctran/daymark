import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { getDatabase, push, ref, runTransaction, serverTimestamp } from 'firebase/database';

const FILTERS = ['All', 'To do', 'Done'];

const EMPTY_FORM = { title: '', course: '', dueDate: '' };

// "2026-10-24" -> "Oct 24"
function formatDueDate(dateString) {
  if (dateString === '') {
    return '';
  }
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function matchesFilter(task, filter) {
  if (filter === 'To do') {
    return !task.done;
  }
  if (filter === 'Done') {
    return task.done;
  }
  return true;
}

function TaskItem(props) {

  const { task, onToggleDone, onTogglePin } = props;

  return (
    <div className="task-row">
      <button
        type="button"
        className={task.done ? 'task-check done' : 'task-check'}
        aria-label={task.done ? 'Mark ' + task.title + ' as not done' : 'Mark ' + task.title + ' as done'}
        onClick={() => onToggleDone(task.id)}
      >
        {task.done ? '✓' : ''}
      </button>
      <div>
        <Link className={task.done ? 'task-name done' : 'task-name'} to={'/tasks/' + task.id}>{task.title}</Link>
        {task.course && <p className="task-meta">{task.course}</p>}
      </div>
      <span className="task-actions">
        {task.dueDate && <time className="task-due soon" dateTime={task.dueDate}>{formatDueDate(task.dueDate)}</time>}
        <button
          type="button"
          className={task.pinned ? 'pin pin-button' : 'pin pin-button unpinned'}
          aria-label={task.pinned ? 'Unpin ' + task.title : 'Pin ' + task.title}
          aria-pressed={task.pinned}
          onClick={() => onTogglePin(task.id)}
        >
          {task.pinned ? '★' : '☆'}
        </button>
      </span>
    </div>
  )

}

export function TaskDetailsPage(props) {
  const { taskData } = props;
  const { taskId } = useParams();
  const task = taskData.tasks.find((item) => item.id === taskId);

  let content;
  if (taskData.loading) {
    content = <p role="status">Loading task…</p>;
  } else if (taskData.error) {
    content = <p role="alert">{taskData.error}</p>;
  } else if (!task) {
    content = <p>This task could not be found.</p>;
  } else {
    content = (
      <dl>
        <dt>Course</dt>
        <dd>{task.course || 'No course'}</dd>
        <dt>Due date</dt>
        <dd>{formatDueDate(task.dueDate || '') || 'No due date'}</dd>
        <dt>Status</dt>
        <dd>{task.done ? 'Done' : 'To do'}</dd>
      </dl>
    );
  }

  return (
    <section className="today" aria-labelledby="task-details-title">
      <div className="page-intro">
        <h1 id="task-details-title">{task ? task.title : 'Task details'}</h1>
      </div>
      <div className="panel panel-pad">{content}</div>
      <Link className="primary-link" to="/create-task">Back to all tasks</Link>
    </section>
  );
}

export default function TasksPage(props) {
  const { taskData, userId } = props;
  const { tasks } = taskData;
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState(EMPTY_FORM);
  const [filter, setFilter] = useState('All');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    const title = form.title.trim();
    if (!title || saving || taskData.loading || taskData.error) return;

    setSaving(true);
    setError('');
    try {
      await push(ref(getDatabase(), 'users/' + userId + '/tasks'), {
        title: title,
        course: form.course.trim(),
        dueDate: form.dueDate,
        done: false,
        pinned: false
      });
      setForm(EMPTY_FORM);
    } catch {
      setError('Could not save the task. Try again.');
    } finally {
      setSaving(false);
    }
  };

  const toggleTask = async (id, field) => {
    setError('');
    try {
      await runTransaction(ref(getDatabase(), 'users/' + userId + '/tasks/' + id), (task) => {
        if (!task) return;
        if (field === 'done') {
          return {
            ...task,
            done: !task.done,
            completedAt: task.done ? null : serverTimestamp()
          };
        }
        return { ...task, pinned: !task.pinned };
      });
    } catch {
      setError('Could not update the task. Try again.');
    }
  };

  // pinned tasks float to the top
  const visibleTasks = tasks
    .filter((task) => matchesFilter(task, filter))
    .sort((a, b) => Number(b.pinned) - Number(a.pinned));

  const filterButtons = FILTERS.map((name) => {
    return (
      <button
        key={name}
        type="button"
        className={filter === name ? 'filter selected' : 'filter'}
        aria-pressed={filter === name}
        onClick={() => setFilter(name)}
      >
        {name}
      </button>
    )
  });

  const taskItems = visibleTasks.map((task) => {
    return <TaskItem key={task.id} task={task} onToggleDone={(id) => toggleTask(id, 'done')} onTogglePin={(id) => toggleTask(id, 'pinned')} />
  });

  let taskListContent = null;
  if (taskItems.length > 0) {
    taskListContent = <div className="task-list no-top-margin">{taskItems}</div>;
  } else if (!taskData.loading && !taskData.error) {
    taskListContent = <p className="task-meta empty-note">No tasks match this filter.</p>;
  }

  return (
    <section className="today" aria-labelledby="tasks-title">
      <div className="page-intro">
        <p className="eyebrow">YOUR TASKS</p>
        <h1 id="tasks-title">One thing at a time</h1>
      </div>

      <form className="panel panel-pad add-task" onSubmit={handleSubmit} aria-label="Add a task">
        <div className="add-task-grid">
          <div className="field wide">
            <label htmlFor="task-title">What do you need to do?</label>
            <input id="task-title" name="title" type="text" placeholder="e.g. Finish reading response" required value={form.title} onChange={handleChange} />
          </div>
          <div className="field">
            <label htmlFor="task-course">Course (optional)</label>
            <input id="task-course" name="course" type="text" placeholder="INFO 340" value={form.course} onChange={handleChange} />
          </div>
          <div className="field">
            <label htmlFor="task-date">Due date (optional)</label>
            <input id="task-date" name="dueDate" type="date" value={form.dueDate} onChange={handleChange} />
          </div>
        </div>
        <button className="primary-link add-task-submit" type="submit" disabled={saving || taskData.loading || Boolean(taskData.error)}>
          <span aria-hidden="true">＋</span>
          Add task
        </button>
      </form>

      {taskData.loading && <p role="status">Loading tasks…</p>}
      {(taskData.error || error) && <p role="alert">{taskData.error || error}</p>}
      <div className="filter-row">
        {filterButtons}
      </div>

      <div className="panel panel-pad">
        {taskListContent}
      </div>
    </section>
  )

}