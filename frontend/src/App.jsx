import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/Layout/ProtectedRoute';

// Pages
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { CrearEmpresa } from './pages/CrearEmpresa';
import { Diagnostico } from './pages/Diagnostico';
import { Resultados } from './pages/Resultados';
import { Historico } from './pages/Historico';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/empresas/crear"
            element={
              <ProtectedRoute>
                <CrearEmpresa />
              </ProtectedRoute>
            }
          />

          <Route
            path="/diagnostico/:empresaId"
            element={
              <ProtectedRoute>
                <Diagnostico />
              </ProtectedRoute>
            }
          />

          <Route
            path="/resultados/:diagnosticoId"
            element={
              <ProtectedRoute>
                <Resultados />
              </ProtectedRoute>
            }
          />

          <Route
            path="/historico"
            element={
              <ProtectedRoute>
                <Historico />
              </ProtectedRoute>
            }
          />

          {/* Redirect */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;