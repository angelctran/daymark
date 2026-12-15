export default function Header(props) {
  const { info, openPopup, onRemindersClick, onProfileClick } = props;

  let badge = null;
  if (info.reminderCount > 0) {
    badge = <span className="reminder-badge" aria-hidden="true">{info.reminderCount}</span>;
  }

  return (
    <div className="topbar">
      <div className="topbar-date">
        <strong>{info.dayName}</strong>, {info.dateText}
      </div>
      <div className="topbar-right">
        <button
          className="icon-button"
          type="button"
          aria-label={'Open reminders, ' + info.reminderCount + ' new'}
          aria-expanded={openPopup === 'reminders'}
          onClick={onRemindersClick}
        >
          <img className="bell-icon" src="/img/stamp.png" alt="" />
          {badge}
        </button>
        <button
          className="avatar"
          type="button"
          aria-expanded={openPopup === 'profile'}
          onClick={onProfileClick}
        >
          <span aria-hidden="true">{info.initials}</span>
          <span className="sr-only">{'Edit profile for ' + info.fullName}</span>
        </button>
      </div>
    </div>
  )
}