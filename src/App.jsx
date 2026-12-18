import { useEffect, useState } from 'react';
import { getAuth, onAuthStateChanged, signOut } from 'firebase/auth';
import { getDatabase, onValue, ref } from 'firebase/database';
import Header from './components/Header.jsx';
import Reminders from './components/Reminders.jsx';
import ProfilePopup from './components/ProfilePopup.jsx';
import Sidebar from './components/Sidebar.jsx';
import Footer from './components/Footer.jsx';
import LoginPage from './pages/LoginPage.jsx';
import OverviewPage from './pages/OverviewPage.jsx';
import CheckInPage from './pages/CheckInPage.jsx';
import PomodoroPage from './pages/PomodoroPage.jsx';
import TasksPage, { TaskDetailsPage } from './pages/TasksPage.jsx';
import WeeklySummaryPage from './pages/WeeklySummaryPage.jsx';
import { Routes, Route, Navigate, Outlet } from 'react-router';
import NotFoundPage from './pages/NotFoundPage.jsx';
// Used until the user saves their profile
const EMPTY_PROFILE = { firstName: '', lastName: '' };
const DAY_MS = 24 * 60 * 60 * 1000;

// Builds the reminders from the tasks and check-ins saved in Firebase:
// unfinished tasks that are overdue or due in the next 7 days, plus the
// daily check-in if the user hasn't checked in today.
function buildReminders(tasks, checkins) {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const reminders = [];
  tasks.forEach((task) => {
    if (task.done || !task.dueDate) {
      return;
    }
    const parts = task.dueDate.split('-');
    const dueDate = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    const daysLeft = Math.round((dueDate - todayStart) / DAY_MS);
    if (daysLeft > 6) {
      return;
    }

    let dueText = 'Due ' + dueDate.toLocaleDateString('en-US', { weekday: 'long' });
    if (daysLeft < 0) {
      dueText = 'Overdue';
    } else if (daysLeft === 0) {
      dueText = 'Due today';
    } else if (daysLeft === 1) {
      dueText = 'Due tomorrow';
    }

    reminders.push({
      id: task.id,
      daysLeft: daysLeft,
      icon: '♧',
      title: task.title + ' · ' + dueText,
      text: task.course,
      linkText: 'View task →',
      linkTo: '/tasks/' + task.id
    });
  });

  // Soonest first
  reminders.sort((a, b) => a.daysLeft - b.daysLeft);

  const checkedInToday = checkins.some((checkin) => checkin.timestamp >= todayStart.getTime());
  if (!checkedInToday) {
    reminders.push({
      id: 'daily-checkin',
      icon: '♡',
      title: 'Daily check-in',
      text: "You haven't checked in today.",
      linkText: 'Check in now →',
      linkTo: '/check-in'
    });
  }

  return reminders;
}

function AppLayout(props) {
  const { user, profile, reminders } = props;
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState('');
  // Which pop-up is open: '', 'reminders' or 'profile'. Only one can be open at a time.
  const [openPopup, setOpenPopup] = useState('');

  const handleSignOut = async () => {
    setSigningOut(true);
    setSignOutError('');
    try {
      await signOut(getAuth());
    } catch {
      setSignOutError('Could not sign out. Please try again.');
      setSigningOut(false);
    }
  };

  const togglePopup = (name) => {
    if (openPopup === name) {
      setOpenPopup('');
    } else {
      setOpenPopup(name);
    }
  };
  const closePopup = () => setOpenPopup('');

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const today = new Date();

  // Use the saved profile name. Until the user saves one, use the start of their email.
  let fullName = (profile.firstName + ' ' + profile.lastName).trim();
  if (fullName === '') {
    fullName = user.email.split('@')[0];
  }
  const nameParts = fullName.split(' ');
  let initials = nameParts[0].charAt(0);
  if (nameParts.length > 1) {
    initials = initials + nameParts[nameParts.length - 1].charAt(0);
  }
  initials = initials.toUpperCase();

  const headerInfo = {
    dayName: today.toLocaleDateString('en-US', { weekday: 'long' }),
    dateText: today.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }),
    reminderCount: reminders.length,
    initials: initials,
    fullName: fullName,
  };
  const sidebarUser = { displayName: fullName, email: user.email };

  let popup = null;
  if (openPopup === 'reminders') {
    popup = <Reminders reminders={reminders} onClose={closePopup} />;
  } else if (openPopup === 'profile') {
    popup = (
      <ProfilePopup
        profile={profile}
        userId={user.uid}
        email={user.email}
        onClose={closePopup}
        onSignOut={handleSignOut}
        signingOut={signingOut}
        signOutError={signOutError}
      />
    );
  }

  return (
    <div className="app">
      <Sidebar user={sidebarUser} />
      <div className="main">
        <Header
          info={headerInfo}
          openPopup={openPopup}
          onRemindersClick={() => togglePopup('reminders')}
          onProfileClick={() => togglePopup('profile')}
        />
        {popup}
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  )

}

const INITIAL_TASK_DATA = { tasks: [], loading: true, error: '' };

function App() {
  const [authState, setAuthState] = useState({ user: null, loading: true });
  const [taskData, setTaskData] = useState(INITIAL_TASK_DATA);
  const [checkins, setCheckins] = useState([]);
  const [profile, setProfile] = useState(EMPTY_PROFILE);
  const { user, loading } = authState;

  useEffect(() => {
    const auth = getAuth();
    return onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        setTaskData(INITIAL_TASK_DATA);
        setCheckins([]);
        setProfile(EMPTY_PROFILE);
      }
      setAuthState({ user: currentUser, loading: false });
    });
  }, []);

  useEffect(() => {
    if (!user) return;

    const tasksRef = ref(getDatabase(), 'users/' + user.uid + '/tasks');
    return onValue(tasksRef, (snapshot) => {
      const tasks = [];
      snapshot.forEach((child) => {
        tasks.push({ ...child.val(), id: child.key });
      });
      setTaskData({ tasks: tasks.reverse(), loading: false, error: '' });
    }, () => {
      setTaskData({ tasks: [], loading: false, error: 'Could not load tasks.' });
    });
  }, [user]);

  // The user's own check-ins, so the reminders know if the user already checked in today
  useEffect(() => {
    if (!user) return;

    const checkinsRef = ref(getDatabase(), 'users/' + user.uid + '/checkins');
    return onValue(checkinsRef, (snapshot) => {
      const checkinList = [];
      snapshot.forEach((child) => {
        checkinList.push(child.val());
      });
      setCheckins(checkinList);
    });
  }, [user]);

  // Load the signed-in user's own profile
  useEffect(() => {
    if (!user) return;

    const profileRef = ref(getDatabase(), 'users/' + user.uid + '/profile');
    return onValue(profileRef, (snapshot) => {
      if (snapshot.exists()) {
        setProfile({ ...EMPTY_PROFILE, ...snapshot.val() });
      } else {
        setProfile(EMPTY_PROFILE);
      }
    });
  }, [user]);

  if (loading) {
    return <p role="status">Loading Daymark…</p>;
  }

  const reminders = buildReminders(taskData.tasks, checkins);

  const homePath = user ? '/overview' : '/login';
  const loginPage = user ? <Navigate to="/overview" replace /> : <LoginPage key="login" />;
  const signupPage = user ? <Navigate to="/overview" replace /> : <LoginPage key="signup" isSignup />;

  return (
    <Routes>
      <Route path="/" element={<Navigate to={homePath} replace />} />
      <Route path="/login" element={loginPage} />
      <Route path="/signup" element={signupPage} />
      <Route element={<AppLayout user={user} profile={profile} reminders={reminders} />}>
        <Route path="/overview" element={<OverviewPage taskData={taskData} profile={profile} />} />
        <Route path="/check-in" element={<CheckInPage userId={user?.uid} />} />
        <Route path="/timer" element={<PomodoroPage />} />
        <Route path="/create-task" element={<TasksPage taskData={taskData} userId={user?.uid} />} />
        <Route path="/tasks/:taskId" element={<TaskDetailsPage taskData={taskData} />} />
        <Route path="/weekly-summary" element={<WeeklySummaryPage userId={user?.uid} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route path="*" element={<Navigate to={homePath} replace />} />
    </Routes>
  )

}

export default App