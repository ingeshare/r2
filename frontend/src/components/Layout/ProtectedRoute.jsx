import { Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Loading } from '../Common/Loading';

export const ProtectedRoute = ({ children }) => {
  const { autenticado, cargando } = useAuth();

  if (cargando) {
    return <Loading />;
  }

  if (!autenticado) {
    return <Navigate to="/login" replace />;
  }

  return children;
};