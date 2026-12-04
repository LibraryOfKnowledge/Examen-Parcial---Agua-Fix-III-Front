import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../auth/auth-context.js';

// Con sesión iniciada no tiene caso ver login ni registro.
export default function GuestRoute() {
  const { token } = useAuth();
  if (token) return <Navigate to="/reportes" replace />;
  return <Outlet />;
}
