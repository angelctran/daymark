import { Link } from 'react-router-dom';

function TodayFocus(props) {
    const taskList = props.tasks; 
    const rows = taskList.map((item) => {

    }
);
}

<section class="panel panel-pad" aria-labelledby="today-tasks-title">
        <div class="panel-heading">
          <h2 id="today-tasks-title">Today's focus</h2>
          <a class="text-link" href="tasks.html">See all tasks →</a>
        </div>
        <div class="progress-card">
          <div class="progress-top">
            <div>
              <p class="progress-title">You're making room to breathe</p>
              <p class="progress-copy">A steady pace is still progress.</p>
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
          <div class="task-row">
            <span class="task-check done" aria-label="Completed">✓</span>
            <div>
              <p class="task-name">Read chapter 4</p>
              <p class="task-meta">INFO 340 - 25 min</p>
            </div>
            <span class="task-due soon">Done</span>
          </div>
        </div>
      </section>

