function DayReflection(props) {
  const { day, moodInfo } = props;

  let content = (
    <p className="day-reflection-empty">You didn't check in this day.</p>
  );
  if (moodInfo) {
    content = (
      <>
        <p className="day-reflection-mood">
          <span aria-hidden="true">{moodInfo.face}</span> Feeling: {moodInfo.label}
        </p>
        <blockquote className="day-reflection-note">{day.reflection}</blockquote>
      </>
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
