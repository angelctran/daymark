function MoodDay(props) {
  const { day, moodInfo, isSelected, onSelect } = props;

  let className = "day mood-none";
  let face = "·";
  let label = "No check-in";
  if (moodInfo) {
    className = "day mood-" + day.mood;
    face = moodInfo.face;
    label = moodInfo.label;
  }
  if (isSelected) {
    className = className + " selected";
  }

  return (
    <button
      type="button"
      className={className}
      aria-pressed={isSelected}
      onClick={() => onSelect(day.name)}
    >
      <span className="day-name">{day.name}</span>
      <span className="day-date">{day.date}</span>
      <span className="day-mood-face" aria-hidden="true">{face}</span>
      <span className="day-mood-label">{label}</span>
    </button>
  );
}

export default MoodDay;
