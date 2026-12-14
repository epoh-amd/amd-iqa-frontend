import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ErrorBoundary from './components/ErrorBoundary';
import ProtectedRoute from './components/ProtectedRoute';
import { ToastProvider, ToastContainer } from './components/Toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Lazy load route components for better performance
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const StartBuild = React.lazy(() => import('./pages/StartBuild'));
const ContinueBuild = React.lazy(() => import('./pages/ContinueBuild'));
const EditBuildData = React.lazy(() => import('./pages/EditBuildData'));
const MasterBuild = React.lazy(() => import('./pages/MasterBuild'));
const Rma = React.lazy(() => import('./pages/RMA'));
const SearchRecords = React.lazy(() => import('./pages/SearchRecords'));
const CustomerEscalation = React.lazy(() => import('./pages/CustomerEscalation'));
const CustomerPortal = React.lazy(() => import('./pages/CustomerPortal'));
const WaiverForm = React.lazy(() => import('./pages/WaiverForm'));
const Login = React.lazy(() => import('./pages/Login'));
const AuthCallback = React.lazy(() => import('./pages/AuthCallback'));
const Profile = React.lazy(() => import('./pages/Profile'));
const AdminDashboard = React.lazy(() => import('./pages/Admin'));
const WaiverManagement = React.lazy(() => import('./pages/WaiverForm/waiverManagement'));
const WaiverView = React.lazy(() => import('./pages/WaiverForm/waiverView'));
const EscapeTracker = React.lazy(() => import('./pages/EscapeTracker'));




// Loading component
const LoadingSpinner = () => (
  <div style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '200px',
    fontSize: '16px',
    color: '#666'
  }}>
    Loading...
  </div>
);

// Waiver-only users have no dashboard access, so land them on the Waiver Form
const HomeRoute = () => {
  const { canAccessDashboard, canAccessWaiverForm } = useAuth();
  if (!canAccessDashboard() && canAccessWaiverForm()) {
    return <Navigate to="/waiver-form" replace />;
  }
  return (
    <ProtectedRoute requiredPermissions={['dashboard']}>
      <Dashboard />
    </ProtectedRoute>
  );
};

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <ErrorBoundary>
          <Router>
            <Suspense fallback={<LoadingSpinner />}>
              <Routes>
                {/* Public Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/auth/callback" element={<AuthCallback />} />

                {/* Protected Main Application Routes - With Layout */}
                <Route path="/*" element={
                  <ProtectedRoute>
                    <Layout>
                      <Routes>
                        <Route path="/" element={<HomeRoute />} />

                        <Route path="/profile" element={<Profile />} />

                        <Route path="/start-build" element={
                          <ProtectedRoute requiredPermissions={['start_build']}>
                            <StartBuild />
                          </ProtectedRoute>
                        } />

                        <Route path="/continue-build" element={
                          <ProtectedRoute requiredPermissions={['continue_build']}>
                            <ContinueBuild />
                          </ProtectedRoute>
                        } />

                        <Route path="/edit-build-data" element={
                          <ProtectedRoute requiredPermissions={['allocation']}>
                            <EditBuildData />
                          </ProtectedRoute>
                        } />

                        <Route path="/master-build" element={
                          <ProtectedRoute requiredPermissions={['allocation']}>
                            <MasterBuild />
                          </ProtectedRoute>
                        } />

                        <Route path="/rma" element={
                          <ProtectedRoute requiredPermissions={['allocation']}>
                            <Rma />
                          </ProtectedRoute>
                        } />

                        <Route path="/search-records" element={
                          <ProtectedRoute requiredPermissions={['search']}>
                            <SearchRecords />
                          </ProtectedRoute>
                        } />

                        <Route path="/customer-escalation" element={
                          <ProtectedRoute requiredPermissions={['clf']}>
                            <CustomerEscalation />
                          </ProtectedRoute>
                        } />

                        <Route path="/customer-portal" element={
                          <ProtectedRoute requiredPermissions={['customer_portal']}>
                            <CustomerPortal />
                          </ProtectedRoute>
                        } />


                        <Route
                          path="/waiver-form"
                          element={
                            <ProtectedRoute requiredPermissions={['customer_portal', 'start_build', 'continue_build', 'allocation', 'waiver_form']}>
                              <WaiverForm />
                            </ProtectedRoute>
                          }
                        />

                        <Route
                          path="/waiver-management"
                          element={
                            <ProtectedRoute requiredPermissions={['customer_portal', 'start_build', 'continue_build', 'allocation']}>
                              <WaiverManagement />
                            </ProtectedRoute>
                          }
                        />

                        <Route path="/waiver-view" element={
                          <ProtectedRoute requiredPermissions={['customer_portal', 'start_build', 'continue_build', 'allocation', 'waiver_form']}>
                            <WaiverView />
                          </ProtectedRoute>
                        } />




                        <Route path="/escape-tracker" element={
                          <ProtectedRoute requiredPermissions={['customer_portal', 'start_build', 'continue_build', 'allocation']}>
                            <EscapeTracker />
                          </ProtectedRoute>
                        } />

                        {/* Admin Routes */}
                        <Route path="/admin/*" element={
                          <ProtectedRoute requiredPermissions={['user_management']}>
                            <AdminDashboard />
                          </ProtectedRoute>
                        } />
                      </Routes>
                    </Layout>
                  </ProtectedRoute>
                } />
              </Routes>
            </Suspense>
            <ToastContainer />
          </Router>
        </ErrorBoundary>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;