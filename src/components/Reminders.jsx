import { Link } from 'react-router';

export default function Reminders(props) {
  const { reminders, onClose } = props;

  const items = reminders.map((item) => {
    let link = null;
    if (item.linkText) {
      link = <Link className="text-link" to={item.linkTo} onClick={onClose}>{item.linkText}</Link>;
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

  let content = items;
  if (items.length === 0) {
    content = <p>You're all caught up. Nothing is due this week.</p>;
  }

  return (
    <section className="reminder-popup" id="reminders" aria-labelledby="reminders-title">
      <div className="panel-heading">
        <h2 id="reminders-title">Reminders</h2>
        <button className="text-link close-button" type="button" aria-label="Close reminders" onClick={onClose}>✕</button>
      </div>
      {content}
    </section>
  );
}