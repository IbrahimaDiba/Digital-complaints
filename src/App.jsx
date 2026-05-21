import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import DashboardLayout from './components/layout/DashboardLayout';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegistrationPage from './pages/RegistrationPage';
import CitizenDashboard from './pages/citizen/Dashboard';
import SubmitComplaint from './pages/citizen/SubmitComplaint';
import StaffDashboard from './pages/staff/Dashboard';
import AdminDashboard from './pages/admin/Dashboard';
import AdminRequests from './pages/admin/Requests';

function App() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegistrationPage />} />
        
        {/* Protected Dashboard Routes - Using a shared layout */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          {/* Citizen Routes */}
          <Route path="citizen" element={<CitizenDashboard />} />
          <Route path="citizen/submit" element={<SubmitComplaint />} />
          
          {/* Staff Routes */}
          <Route path="staff" element={<StaffDashboard />} />
          <Route path="staff/tasks" element={<StaffDashboard />} />
          
          {/* Admin Routes */}
          <Route path="admin" element={<AdminDashboard />} />
          <Route path="admin/requests" element={<AdminRequests />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
