import { useState } from 'react';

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
        style={{ padding: 0, background: task.done ? undefined : 'transparent', cursor: 'pointer' }}
        aria-label={task.done ? 'Mark ' + task.title + ' as not done' : 'Mark ' + task.title + ' as done'}
        onClick={() => onToggleDone(task.id)}
      >
        {task.done ? '✓' : ''}
      </button>
      <div>
        <p className="task-name" style={{ textDecoration: task.done ? 'line-through' : 'none' }}>{task.title}</p>
        {task.course && <p className="task-meta">{task.course}</p>}
      </div>
      <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {task.due && <span className="task-due soon">{task.due}</span>}
        <button
          type="button"
          className="pin"
          style={{ padding: 0, border: 0, background: 'none', cursor: 'pointer', color: task.pinned ? undefined : '#c4cbc5' }}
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

function CreateTaskPage() {

  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [filter, setFilter] = useState('All');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  const handleSubmit = (event) => {
    event.preventDefault();

    if (form.title.trim() === '') {
      return;
    }

    const newTask = {
      id: Date.now(),
      title: form.title.trim(),
      course: form.course.trim(),
      due: formatDueDate(form.dueDate),
      done: false,
      pinned: false
    };

    setTasks([newTask, ...tasks]);
    setForm(EMPTY_FORM);
  }

  const toggleDone = (id) => {
    setTasks(tasks.map((task) => {
      return task.id === id ? { ...task, done: !task.done } : task;
    }));
  }

  const togglePin = (id) => {
    setTasks(tasks.map((task) => {
      return task.id === id ? { ...task, pinned: !task.pinned } : task;
    }));
  }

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
        style={{ cursor: 'pointer' }}
        aria-pressed={filter === name}
        onClick={() => setFilter(name)}
      >
        {name}
      </button>
    )
  });

  const taskItems = visibleTasks.map((task) => {
    return <TaskItem key={task.id} task={task} onToggleDone={toggleDone} onTogglePin={togglePin} />
  });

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
        <button className="primary-link add-task-submit" type="submit">
          <span aria-hidden="true">＋</span>
          Add task
        </button>
      </form>

      <div className="filter-row" aria-label="Task filters">
        {filterButtons}
      </div>

      <div className="panel panel-pad">
        {taskItems.length > 0
          ? <div className="task-list" style={{ marginTop: 0 }}>{taskItems}</div>
          : <p className="task-meta" style={{ margin: 0 }}>Nothing here yet. Add a task above.</p>}
      </div>
    </section>
  )

}

export default CreateTaskPage