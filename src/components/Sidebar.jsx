const NAV_LINKS = [
  { name: "Overview", href: "/overview", icon: "⌂" },
  { name: "All tasks", href: "/tasks", icon: "☷" },
  { name: "Daily check-in", href: "/check-in", icon: "♡" },
  { name: "Weekly summary", href: "/weekly-summary", icon: "✎" },
  { name: "Pomodoro timer", href: "/pomodoro", icon: "⏱" }
];

function Sidebar(props) {
  const { currentPage } = props;

  const navLinkArray = NAV_LINKS.map((link) => {
    let className = "nav-link";
    if (link.name === currentPage) {
      className = "nav-link active";
    }

    return (
      <a key={link.name} className={className} href={link.href}>
        <span className="nav-icon" aria-hidden="true">{link.icon}</span>
        {link.name}
      </a>
    );
  });

  return (
    <aside className="sidebar">
      <a className="brand" href="/overview">
        <img src="/img/logo.png" alt="Daymark logo, a cat holding a green leaf" />
      </a>
      <p className="nav-label">YOUR SPACE</p>
      <nav className="nav-list">
        {navLinkArray}
      </nav>
      <div className="sidebar-bottom">
        <div className="streak">
          <span className="streak-icon" aria-hidden="true">✿</span>
          <strong>4 day streak</strong>
        </div>
        <div className="profile">
          <span className="avatar" aria-hidden="true">AT</span>
          <span className="profile-copy">
            <strong>Angel Tran</strong>
            <small>Student account</small>
          </span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
