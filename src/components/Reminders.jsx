import { Link } from 'react-router-dom';

function Reminders(props) {
  const reminderList = props.reminders;
  const items = reminderList.map((item) => {

    let link = null;
    if (item.linkText) {
      link = <Link className="text-link" to={item.linkTo}>{item.linkText}</Link>;
    }

    return (
      <div key={item.id} className="reminder">
        <span className="reminder-icon" aria-hidden="true">{item.icon}</span>
        <div>
          <strong>{item.title}</strong>
          <p>{item.text} {link}</p>
        </div>
      </div>
    );
  });

  return (
    <section className="reminder-popup" id="reminders" aria-labelledby="reminders-title">
      <div className="panel-heading">
        <h2 id="reminders-title">Reminders</h2>
        <a className="text-link" href="#" aria-label="Close reminders">✕</a>
      </div>
      {items}
    </section>
  )

}

export default Reminders