
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { GamificationProvider } from './contexts/GamificationContext';
import Login from './pages/Login';
import MemberLayout from './layouts/MemberLayout';
import AdminLayout from './layouts/AdminLayout';
import MemberHome from './pages/member/MemberHome';
import MemberCourses from './pages/member/MemberCourses';
import MemberSubscription from './pages/member/MemberSubscription';
import MemberCourseView from './pages/member/MemberCourseView';
import MemberGamification from './pages/member/MemberGamification';
import MemberSettings from './pages/member/MemberSettings';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminRoles from './pages/admin/AdminRoles';
import AdminEmails from './pages/admin/AdminEmails';
import AdminProducts from './pages/admin/AdminProducts';
import AdminCourseEditor from './pages/admin/AdminCourseEditor';
import AdminPayments from './pages/admin/AdminPayments';
import AdminAuditLogs from './pages/admin/AdminAuditLogs';
import { UserRole } from './types';

const AppRoutes: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to={user.role === UserRole.ADMIN ? "/admin/dashboard" : "/app/home"} /> : <Login />} />
      
      {/* Member Routes */}
      <Route 
        path="/app/*" 
        element={user?.role === UserRole.MEMBER ? <MemberLayout /> : <Navigate to="/login" />}
      >
        <Route path="home" element={<MemberHome />} />
        <Route path="play" element={<MemberSubscription />} />
        <Route path="my-courses" element={<MemberCourses />} />
        <Route path="course/:id" element={<MemberCourseView />} />
        <Route path="gamification" element={<MemberGamification />} />
        <Route path="settings" element={<MemberSettings />} />
        <Route path="*" element={<Navigate to="home" />} />
      </Route>

      {/* Admin Routes */}
      <Route 
        path="/admin/*" 
        element={user?.role === UserRole.ADMIN ? <AdminLayout /> : <Navigate to="/login" />}
      >
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="roles" element={<AdminRoles />} />
        <Route path="emails" element={<AdminEmails />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="products/:id/edit" element={<AdminCourseEditor />} />
        <Route path="payments" element={<AdminPayments />} />
        <Route path="logs" element={<AdminAuditLogs />} />
        <Route path="*" element={<Navigate to="dashboard" />} />
      </Route>

      <Route path="/" element={<Navigate to="/login" />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <GamificationProvider>
        <Router>
          <AppRoutes />
        </Router>
      </GamificationProvider>
    </AuthProvider>
  );
};

export default App;
