const WEEK_STATS = [
  { number: "14", label: "tasks completed" },
  { number: "5 / 7", label: "days checked in" },
  { number: "Steady", label: "most common mood" }
];

function WeeklySummaryPage() {

  const statArray = WEEK_STATS.map((stat) => {
    return (
      <div key={stat.label} className="panel panel-pad">
        <span className="stat-number">{stat.number}</span>
        <span className="stat-label">{stat.label}</span>
      </div>
    );
  });

  return (
    <section className="today" aria-labelledby="weekly-title">
      <div className="page-intro">
        <p className="eyebrow">POSTED SUNDAY · OCTOBER 12 – 18</p>
        <h1 id="weekly-title">Your week in review</h1>
        <p>A gentle look back at last week's check-ins and reflections. A new summary is posted every Sunday.</p>
      </div>
      <div className="summary-stats">
        {statArray}
      </div>
    </section>
  )

}

export default WeeklySummaryPage
