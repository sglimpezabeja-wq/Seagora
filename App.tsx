
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { UserRole } from './types';
import Layout from './components/Layout';
import Login from './pages/Login';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminSchedule from './pages/admin/Schedule';
import AdminFinance from './pages/admin/Finance';
import AdminUsers from './pages/admin/Users';
import AdminTimesheets from './pages/admin/Timesheets';
import AdminReports from './pages/admin/Reports';
import AdminDocuments from './pages/admin/Documents';
import AdminQuotes from './pages/admin/Quotes';
import SendDocument from './pages/admin/SendDocument';
import AdminNotes from './pages/admin/Notes';
import AdminAlojamentoLocal from './pages/admin/AlojamentoLocal';

// Client Pages
import ClientDashboard from './pages/client/ClientDashboard';
import QuoteRequestPage from './pages/client/QuoteRequestPage';
import AppointmentRequestPage from './pages/client/AppointmentRequestPage';

// Employee Pages
import EmployeeDashboard from './pages/employee/EmployeeDashboard';

// Shared Pages
import MyDocuments from './pages/shared/MyDocuments';
import Vacations from './pages/shared/Vacations';

const ProtectedRoute: React.FC<{ children: React.ReactNode; allowedRoles?: UserRole[] }> = ({ children, allowedRoles }) => {
  const { currentUser } = useApp();
  if (!currentUser) return <Navigate to="/" replace />;
  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    return <Navigate to="/dashboard" replace />;
  }
  return <Layout>{children}</Layout>;
};

const DashboardDispatcher = () => {
  const { currentUser } = useApp();
  if (currentUser?.role === UserRole.ADMIN) return <AdminDashboard />;
  if (currentUser?.role === UserRole.CLIENT) return <ClientDashboard />;
  if (currentUser?.role === UserRole.EMPLOYEE) return <EmployeeDashboard />;
  return <Navigate to="/" />;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<ProtectedRoute><DashboardDispatcher /></ProtectedRoute>} />
      <Route path="/schedule" element={<ProtectedRoute><AdminSchedule /></ProtectedRoute>} />
      <Route path="/appointments" element={<ProtectedRoute allowedRoles={[UserRole.ADMIN]}><AdminSchedule /></ProtectedRoute>} />
      <Route path="/users" element={<ProtectedRoute allowedRoles={[UserRole.ADMIN]}><AdminUsers /></ProtectedRoute>} />
      <Route path="/finance" element={<ProtectedRoute allowedRoles={[UserRole.ADMIN, UserRole.CLIENT]}><AdminFinance /></ProtectedRoute>} />
      <Route path="/timesheet" element={<ProtectedRoute allowedRoles={[UserRole.ADMIN, UserRole.EMPLOYEE]}><AdminTimesheets /></ProtectedRoute>} />
      <Route path="/reports" element={<ProtectedRoute allowedRoles={[UserRole.ADMIN]}><AdminReports /></ProtectedRoute>} />
      <Route path="/documents" element={<ProtectedRoute allowedRoles={[UserRole.ADMIN]}><AdminDocuments /></ProtectedRoute>} />
      <Route path="/quotes" element={<ProtectedRoute allowedRoles={[UserRole.ADMIN]}><AdminQuotes /></ProtectedRoute>} />
      <Route path="/notes" element={<ProtectedRoute allowedRoles={[UserRole.ADMIN]}><AdminNotes /></ProtectedRoute>} />
      <Route path="/alojamento-local" element={<ProtectedRoute allowedRoles={[UserRole.ADMIN]}><AdminAlojamentoLocal /></ProtectedRoute>} />
      <Route path="/send-document" element={<ProtectedRoute allowedRoles={[UserRole.ADMIN]}><SendDocument /></ProtectedRoute>} />
      <Route path="/vacations" element={<ProtectedRoute allowedRoles={[UserRole.ADMIN, UserRole.EMPLOYEE]}><Vacations /></ProtectedRoute>} />
      <Route path="/my-documents" element={<ProtectedRoute allowedRoles={[UserRole.CLIENT, UserRole.EMPLOYEE]}><MyDocuments /></ProtectedRoute>} />
      <Route path="/quote-request" element={<ProtectedRoute allowedRoles={[UserRole.CLIENT]}><QuoteRequestPage /></ProtectedRoute>} />
      <Route path="/request-appointment" element={<ProtectedRoute allowedRoles={[UserRole.CLIENT]}><AppointmentRequestPage /></ProtectedRoute>} />
      {/* Fallback route to prevent empty screens */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AppProvider>
  );
};

export default App;
