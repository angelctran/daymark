function Header() {
  return (
    <header className="topbar">
      <div className="topbar-date">
        <strong>Wednesday</strong>, October 21
      </div>
      <div className="topbar-right">
        <a className="icon-button" href="#reminders" aria-label="Open reminders">
          ♧
          <span className="reminder-badge">3</span>
        </a>
        <span className="avatar">AT</span>
      </div>
    </header>
  );
}

export default Header;
