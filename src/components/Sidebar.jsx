import { Link, NavLink } from 'react-router-dom';

const NAV_LINKS = [
  { name: "Overview", to: "/overview", icon: "⌂" },
  { name: "All tasks", to: "/create-task", icon: "☷" },
  { name: "Daily check-in", to: "/check-in", icon: "♡" },
  { name: "Weekly summary", to: "/weekly-summary", icon: "✎" },
  { name: "Pomodoro timer", to: "/timer", icon: "⏱" }
];

function Sidebar() {

  const navLinkArray = NAV_LINKS.map((link) => {
    return (
      <NavLink
        key={link.name}
        to={link.to}
        className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
      >
        <span className="nav-icon" aria-hidden="true">{link.icon}</span>
        {link.name}
      </NavLink>
    );
  });

  return (
    <aside className="sidebar">
      <Link className="brand" to="/overview">
        <img src="/img/logo.png" alt="Daymark logo, a cat holding a green leaf" />
        Daymark
      </Link>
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
