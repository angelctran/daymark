function StatCard(props) {
  const { number, label } = props;

  return (
    <div className="panel panel-pad">
      <span className="stat-number">{number}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

export default StatCard;
