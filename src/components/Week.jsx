export default function Week(props) {
  const { weekDays } = props;

  // Label like "DECEMBER 14 – 20", or "DECEMBER 28 – JANUARY 3" when the week crosses months
  const firstDay = weekDays[0];
  const lastDay = weekDays[weekDays.length - 1];
  let rangeLabel = firstDay.month + ' ' + firstDay.date + ' – ' + lastDay.date;
  if (firstDay.month !== lastDay.month) {
    rangeLabel = firstDay.month + ' ' + firstDay.date + ' – ' + lastDay.month + ' ' + lastDay.date;
  }

  const days = weekDays.map((day) => {
    let dayClass = 'day';
    let todayText = null;
    if (day.today) {
      dayClass = 'day today-day';
      todayText = <span className="sr-only">Today</span>;
    }

    return (
      <div className={dayClass} key={day.key}>
        <span className="day-name">{day.name}</span>
        <span className="day-date">{day.date}</span>
        <span className={'day-dot ' + day.dot}></span>
        {todayText}
      </div>
    );
  });

  return (
    <section className="page-section" id="week" aria-labelledby="week-title">
      <div className="panel panel-pad">
        <div className="panel-heading">
          <div>
            <p className="eyebrow compact-eyebrow">{rangeLabel.toUpperCase()}</p>
            <h2 id="week-title">A little look ahead</h2>
          </div>
          <span className="stat-label">This week</span>
        </div>
        <div className="week-days">
          {days}
        </div>
      </div>
    </section>
  );
}