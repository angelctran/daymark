
export default function Week(props) {
    const daysOfWeek = props.weekDays;

    const firstDay = daysOfWeek[0].date;
    const lastDay = daysOfWeek[daysOfWeek.length - 1].date;

    const rows = daysOfWeek.map((day) => {
        return (
            <div className="day" key={day.date}>
                <span className="day-name">{day.name}</span>
                <span className="day-date">{day.date}</span>
                <span className={"day-dot " + day.dot}></span>

                {day.today && <span className="sr-only">Today</span>}
            </div>
        );

    });

    return (
    <section className="page-section" id="week" aria-labelledby="week-title">
        <div className="panel panel-pad">
            <div className="panel-heading">
                <div>
                    <p className="eyebrow compact-eyebrow">
                        OCTOBER {firstDay} - {lastDay}
                    </p>
                    <h2 id="week-title">A little look ahead</h2>
                </div>
            </div>
            <div className="week-days" aria-label="Weekly assignment overview">
                {rows}
            </div>
        </div>
    </section>
    ); 
}

