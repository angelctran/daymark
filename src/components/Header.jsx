export default function Header(props) {
  const headerData = props.info;

  return (
    <div className="topbar">
      <div className="topbar-date">
        <strong>{headerData.dayName}</strong>, {headerData.dateText}
      </div>
      <div className="topbar-right">
        <a
          className="icon-button"
          href="#reminders"
          aria-label={"Open reminders, " + headerData.reminderCount + " new"}
        >
          ♧
          <span className="reminder-badge">{headerData.reminderCount}</span>
        </a>
        <span className="avatar">
          <span aria-hidden="true">{headerData.initials}</span>
          <span className="sr-only">{headerData.fullName}</span>
        </span>
      </div>
    </div>
  )
}
