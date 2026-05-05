/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from './lib/firebase';
import Layout from './components/Layout';
import MobileLayout from './components/MobileLayout';
import Dashboard from './components/Dashboard';
import MobileDashboard from './components/MobileDashboard';
import Tasks from './components/Tasks';
import Shopping from './components/Shopping';
import Habits from './components/Habits';
import Notes from './components/Notes';
import Budget from './components/Budget';
import DailyPlan from './components/DailyPlan';
import Calendar from './components/Calendar';
import Settings from './components/Settings';
import Login from './components/Login';
import Register from './components/Register';
import ForgotPassword from './components/ForgotPassword';

import { DeviceProvider, useDevice } from './context/DeviceContext';
import { ThemeProvider } from './context/ThemeContext';

import MealPlanner from './components/MealPlanner';
import MoodTracker from './components/MoodTracker';

function AppContent() {
  const [user, loading] = useAuthState(auth);
  const { deviceType } = useDevice();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-indigo-600">
        <div className="text-white text-xl font-bold animate-pulse">LifeFlow</div>
      </div>
    );
  }

  const LayoutComponent = deviceType === 'mobile' ? MobileLayout : Layout;
  const DashboardComponent = deviceType === 'mobile' ? MobileDashboard : Dashboard;

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        
        <Route 
          path="/" 
          element={user ? <LayoutComponent /> : <Navigate to="/login" />}
        >
          <Route index element={<DashboardComponent />} />
          <Route path="tasks" element={<Tasks />} />
          <Route path="shopping" element={<Shopping />} />
          <Route path="habits" element={<Habits />} />
          <Route path="notes" element={<Notes />} />
          <Route path="budget" element={<Budget />} />
          <Route path="plan" element={<DailyPlan />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="meals" element={<MealPlanner />} />
          <Route path="mood" element={<MoodTracker />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default function App() {
  return (
    <DeviceProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </DeviceProvider>
  );
}

