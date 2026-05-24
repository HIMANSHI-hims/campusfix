import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';

import Home from './pages/Home';
import AuthPage from './pages/AuthPage';
import StudentDashboard from './pages/StudentDashboard';
import StaffDashboard from './pages/StaffDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ReportPage from './pages/ReportPage';
import TrackPage from './pages/TrackPage';
import FeedbackPage from './pages/FeedbackPage';
import ContactPage from './pages/ContactPage';
import DashboardLayout from './components/DashboardLayout';

const ProtectedRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading-spinner" />;
  if (!user) return <Navigate to="/auth" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" />;
  return children;
};

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<AuthPage />} />

            {/* Student & Staff routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute roles={['student', 'staff']}>
                <DashboardLayout />
              </ProtectedRoute>
            }>
              <Route index element={<StudentStaffHome />} />
              <Route path="report" element={<ReportPage />} />
              <Route path="track" element={<TrackPage />} />
              <Route path="feedback" element={<FeedbackPage />} />
              <Route path="contact" element={<ContactPage />} />
            </Route>

            {/* Admin routes */}
            <Route path="/admin" element={
              <ProtectedRoute roles={['admin']}>
                <DashboardLayout isAdmin />
              </ProtectedRoute>
            }>
              <Route index element={<AdminDashboard />} />
              <Route path="feedback" element={<FeedbackPage />} />
              <Route path="contact" element={<ContactPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}

function StudentStaffHome() {
  const { user } = useAuth();
  if (user?.role === 'staff') return <StaffDashboard />;
  return <StudentDashboard />;
}

export default App;
