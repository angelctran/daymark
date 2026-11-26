function WinsGroup(props) {
  const { course, tasks } = props;

  const taskItems = tasks.map((task) => {
    return <li key={task}>{task}</li>;
  });

  return (
    <div className="wins-group">
      <p className="done-title">
        {course} <span className="wins-count">· {tasks.length} done</span>
      </p>
      <ul className="done-list">
        {taskItems}
      </ul>
    </div>
  );
}

export default WinsGroup;
