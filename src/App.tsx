import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DocumentProvider } from './context/DocumentContext';
import { AuditProvider } from './context/AuditContext';
import { SupplyChainProvider } from './context/SupplyChainContext';

import Navbar from './components/Navbar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import DocumentList from './pages/DocumentList';
import DocumentDetail from './pages/DocumentDetail';
import NewDocument from './pages/NewDocument';
import SupplyChainList from './pages/SupplyChainList';
import SupplyChainDetail from './pages/SupplyChainDetail';
import NewSupplyChainItem from './pages/NewSupplyChainItem';
import AuditTrail from './pages/AuditTrail';

// Protected route component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};

function App() {
  return (
    <AuthProvider>
      <DocumentProvider>
        <AuditProvider>
          <SupplyChainProvider>
            <Router>
              <div className="min-h-screen bg-gray-50">
                <Navbar />
                <Routes>
                  <Route path="/login" element={<Login />} />
                  
                  <Route path="/" element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/documents" element={
                    <ProtectedRoute>
                      <DocumentList />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/documents/new" element={
                    <ProtectedRoute>
                      <NewDocument />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/documents/:id" element={
                    <ProtectedRoute>
                      <DocumentDetail />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/supply-chain" element={
                    <ProtectedRoute>
                      <SupplyChainList />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/supply-chain/new" element={
                    <ProtectedRoute>
                      <NewSupplyChainItem />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/supply-chain/:id" element={
                    <ProtectedRoute>
                      <SupplyChainDetail />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/audit" element={
                    <ProtectedRoute>
                      <AuditTrail />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </div>
            </Router>
          </SupplyChainProvider>
        </AuditProvider>
      </DocumentProvider>
    </AuthProvider>
  );
}

export default App;