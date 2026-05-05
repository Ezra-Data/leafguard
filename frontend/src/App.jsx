/**
 * LeafGuard - Main App Router
 * Built by Ezra
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar      from './components/Navbar';
import Footer      from './components/Footer';
import Home        from './pages/Home';
import Login       from './pages/Login';
import Register    from './pages/Register';
import SelectPlant from './pages/SelectPlant';
import Predict     from './pages/Predict';
import Results     from './pages/Results';
import Dashboard   from './pages/Dashboard';
import Community   from './pages/Community';

// Protected route wrapper
function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return (
    <div className="flex items-center justify-center min-h-screen bg-green-50">
      <div className="spinner" />
    </div>
  );
  return user ? children : <Navigate to="/login" replace />;
}

function AppRoutes() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/"           element={<Home />} />
          <Route path="/login"      element={<Login />} />
          <Route path="/register"   element={<Register />} />
          <Route path="/select"     element={<PrivateRoute><SelectPlant /></PrivateRoute>} />
          <Route path="/predict"    element={<PrivateRoute><Predict /></PrivateRoute>} />
          <Route path="/results"    element={<PrivateRoute><Results /></PrivateRoute>} />
          <Route path="/dashboard"  element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/community"  element={<Community />} />
          <Route path="*"           element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
