
export default function TodayFocus(props) {
    const taskList = props.tasks;
    
    const rows = taskList.map((item) => {
        return (
            <div className="task-row" key={item.id}>
                <span className="task-check"></span>

                <div>
                    <p className="task-name">{item.name}</p>
                    <p className="task-meta">{item.meta}</p>
                </div>

                <span className="task-due">
                    {item.dueLabel}
                </span>
            </div>
        );
    });

    return (
        <section className="panel panel-pad" aria-labelledby="today-tasks-title">
            <div className="panel-heading">
                <h2 id="today-tasks-title">Today's focus</h2>
            </div>
            <div className="progress-card">
                <div className="progress-top">
                    <div>
                        <p className="progress-title">Completed Today</p>
                    </div>
                    <span className="progress-count">
                        3
                        <span className="progress-denominator">/ 5</span>
                    </span>
                </div>
                <div className="progress-track" role="img" aria-label="Three of five tasks complete">
                    <div className="progress-fill"></div>
                </div>
            </div>

            <div className="task-list">
               {rows}
            </div>
        </section>
    );
}