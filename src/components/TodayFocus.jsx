
function TodayFocus(props) {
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
        <section class="panel panel-pad" aria-labelledby="today-tasks-title">
            <div class="panel-heading">
                <h2 id="today-tasks-title">Today's focus</h2>
            </div>
            <div class="progress-card">
                <div class="progress-top">
                    <div>
                        <p class="progress-title">Completed Today</p>
                    </div>
                    <span class="progress-count">
                        3
                        <span class="progress-denominator">/ 5</span>
                    </span>
                </div>
                <div class="progress-track" role="img" aria-label="Three of five tasks complete">
                    <div class="progress-fill"></div>
                </div>
            </div>

            <div class="task-list">
               {rows}
            </div>
        </section>
    );
}
