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

const TOPBAR = {
  dayName: 'Wednesday',
  dateText: 'October 21',
  reminderCount: 3,
  initials: 'AT',
  fullName: 'Angel Tran',
};

const REMINDERS = [
  { id: 1, icon: '♧', title: 'Research summary · Due tomorrow', text: 'INFO 340.' },
  { id: 2, icon: '♧', title: 'Lab worksheet · Due Friday', text: 'CHEM 142. Questions 1-8, about 30 minutes.' },
  { id: 3, icon: '♡', title: 'Daily check-in', text: "You haven't checked in today.", linkText: 'Check in now →', linkTo: '/check-in' },
];

function AppLayout(props) {
  const { user } = props;
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState('');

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

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="app">
    <Sidebar user={user} />
      <div className="main">
        <Header info={TOPBAR} />
        <Reminders reminders={REMINDERS} />
        <div className="checkin-actions">
          <button className="primary-link" type="button" onClick={handleSignOut} disabled={signingOut}>
            {signingOut ? 'Signing out…' : 'Sign out'}
          </button>
          {signOutError && <p role="alert">{signOutError}</p>}
        </div>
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
  const { user, loading } = authState;

  useEffect(() => {
    const auth = getAuth();
    return onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) setTaskData(INITIAL_TASK_DATA);
      setAuthState({ user: currentUser, loading: false });
    });
  }, []);

  useEffect(() => {
    if (!user) return;

    const tasksRef = ref(getDatabase(), 'tasks');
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

  if (loading) {
    return <p role="status">Loading Daymark…</p>;
  }

  const homePath = user ? '/overview' : '/login';
  const loginPage = user ? <Navigate to="/overview" replace /> : <LoginPage key="login" />;
  const signupPage = user ? <Navigate to="/overview" replace /> : <LoginPage key="signup" isSignup />;

  return (
    <Routes>
      <Route path="/" element={<Navigate to={homePath} replace />} />
      <Route path="/login" element={loginPage} />
      <Route path="/signup" element={signupPage} />
      <Route element={<AppLayout user={user} />}>
        <Route path="/overview" element={<OverviewPage taskData={taskData} />} />
        <Route path="/check-in" element={<CheckInPage />} />
        <Route path="/timer" element={<PomodoroPage />} />
        <Route path="/create-task" element={<TasksPage taskData={taskData} />} />
        <Route path="/tasks/:taskId" element={<TaskDetailsPage taskData={taskData} />} />
        <Route path="/weekly-summary" element={<WeeklySummaryPage taskData={taskData} />} />
      </Route>
      <Route path="*" element={<Navigate to={homePath} replace />} />
    </Routes>
  )

}

export default App