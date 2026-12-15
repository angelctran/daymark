import { useEffect, useState } from 'react';
import { getDatabase, onValue, ref } from 'firebase/database';
import Header from './components/Header.jsx';
import Reminders from './components/Reminders.jsx';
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

function AppLayout() {

  return (
    <div className="app">
      <Sidebar />
      <div className="main">
        <Header info={TOPBAR}/>
        <Reminders reminders={REMINDERS}/>
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  )

}

function App() {
  const [taskData, setTaskData] = useState({ tasks: [], loading: true, error: '' });

  useEffect(() => {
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
  }, []);

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<AppLayout />}>
        <Route index element={<OverviewPage taskData={taskData} />} />
        <Route path="/overview" element={<OverviewPage taskData={taskData} />} />
        <Route path="/check-in" element={<CheckInPage />} />
        <Route path="/timer" element={<PomodoroPage />} />
        <Route path="/create-task" element={<TasksPage taskData={taskData} />} />
        <Route path="/tasks/:taskId" element={<TaskDetailsPage taskData={taskData} />} />
        <Route path="/weekly-summary" element={<WeeklySummaryPage taskData={taskData} />} />
      </Route>
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  )

}

export default App