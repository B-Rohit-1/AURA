// src/App.tsx
import React, { createContext, useState, ReactNode } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import VehiclesHealth from './pages/VehiclesHealth';
import Appointments from './pages/Appointments';
import VoiceAgent from './pages/VoiceAgent';
import RcaCapa from './pages/RcaCapa';
import AgentOrchestration from './pages/AgentOrchestration';
import SecurityUeba from './pages/SecurityUeba';
import SettingsAbout from './pages/SettingsAbout';

export type UserRole = 
  | 'Service Center Manager' 
  | 'Customer Support' 
  | 'Manufacturing Quality Engineer' 
  | 'Security Analyst';

interface UserContextType {
  email: string;
  role: UserRole;
  setEmail: (email: string) => void;
  setRole: (role: UserRole) => void;
}

export const UserContext = createContext<UserContextType>({
  email: '',
  role: 'Service Center Manager',
  setEmail: () => {},
  setRole: () => {},
});

const App: React.FC = () => {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('Service Center Manager');

  // Role-based route protection
  const ProtectedRoute: React.FC<{ children: ReactNode, allowedRoles: UserRole[] }> = ({ 
    children, 
    allowedRoles 
  }) => {
    if (!email) {
      return <Navigate to="/" replace />;
    }
    if (!allowedRoles.includes(role)) {
      return <Navigate to="/unauthorized" replace />;
    }
    return <>{children}</>;
  };

  return (
    <UserContext.Provider value={{ email, role, setEmail, setRole }}>
      <Router>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute allowedRoles={['Service Center Manager', 'Customer Support', 'Manufacturing Quality Engineer', 'Security Analyst']}>
                <Layout><Dashboard /></Layout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/vehicles" 
            element={
              <ProtectedRoute allowedRoles={['Service Center Manager', 'Customer Support']}>
                <Layout><VehiclesHealth /></Layout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/appointments" 
            element={
              <ProtectedRoute allowedRoles={['Service Center Manager', 'Customer Support']}>
                <Layout><Appointments /></Layout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/voice-agent" 
            element={
              <ProtectedRoute allowedRoles={['Customer Support']}>
                <Layout><VoiceAgent /></Layout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/rca-capa" 
            element={
              <ProtectedRoute allowedRoles={['Manufacturing Quality Engineer']}>
                <Layout><RcaCapa /></Layout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/agent-orchestration" 
            element={
              <ProtectedRoute allowedRoles={['Service Center Manager']}>
                <Layout><AgentOrchestration /></Layout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/security-ueba" 
            element={
              <ProtectedRoute allowedRoles={['Security Analyst']}>
                <Layout><SecurityUeba /></Layout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/settings" 
            element={
              <ProtectedRoute allowedRoles={['Service Center Manager', 'Customer Support', 'Manufacturing Quality Engineer', 'Security Analyst']}>
                <Layout><SettingsAbout /></Layout>
              </ProtectedRoute>
            } 
          />
          <Route path="/unauthorized" element={<div>Unauthorized access. You don't have permission to view this page.</div>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </UserContext.Provider>
  );
};

export default App;