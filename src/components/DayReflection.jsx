function DayReflection(props) {
  const { day, moodInfo } = props;

  let content = (
    <p className="day-reflection-empty">You didn't check in this day.</p>
  );
  if (moodInfo && day.reflection) {
    content = <p className="day-reflection-note">{day.reflection}</p>;
  } else if (moodInfo) {
    content = (
      <p className="day-reflection-empty">You checked in but didn't write a message.</p>
    );
  }

  return (
    <div className="day-reflection" aria-live="polite">
      <p className="done-title">
        {day.fullName}, {day.monthName} {day.date}
      </p>
      {content}
    </div>
  );
}

export default DayReflection;
