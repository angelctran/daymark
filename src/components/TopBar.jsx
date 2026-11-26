export default function TopBar(props) {
  const topBarData = props.info;

  return (
    <div className="topbar">
      <div className="topbar-date">
        <strong>{topBarData.dayName}</strong>, {topBarData.dateText}
      </div>
      <div className="topbar-right">
        <a className="icon-button" href="#reminders" aria-label="Open reminders">
          ♧
          <span className="reminder-badge">{topBarData.reminderCount}</span>
        </a>
        <span className="avatar" aria-label={topBarData.fullName}>{topBarData.initials}</span>
      </div>
    </div>
  )
}