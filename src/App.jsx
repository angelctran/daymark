import Header from './components/Header.jsx';
import Sidebar from './components/Sidebar.jsx';
import Footer from './components/Footer.jsx';
import LoginPage from './pages/LoginPage.jsx';
import OverviewPage from './pages/OverviewPage.jsx';
import CheckInPage from './pages/CheckInPage.jsx';
import PomodoroPage from './pages/PomodoroPage.jsx';
import CreateTaskPage from './pages/CreateTaskPage.jsx';
import WeeklySummaryPage from './pages/WeeklySummaryPage.jsx';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';

const TOPBAR = {
  dayName: 'Wednesday',
  dateText: 'October 21',
  reminderCount: 3,
  initials: 'AT',
  fullName: 'Angel Tran',
};

function AppLayout() {

  return (
    <div className="app">
      <Sidebar />
      <div className="main">
        <Header info={TOPBAR}/>
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  )

}

function App() {

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<AppLayout />}>
        <Route path="/overview" element={<OverviewPage />} />
        <Route path="/check-in" element={<CheckInPage />} />
        <Route path="/timer" element={<PomodoroPage />} />
        <Route path="/create-task" element={<CreateTaskPage />} />
        <Route path="/weekly-summary" element={<WeeklySummaryPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  )

}

export default App