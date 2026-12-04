import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMe, login as apiLogin, setUnauthorizedHandler } from '../api/client.js';
import { AuthContext } from './auth-context.js';

// La sesión vive SOLO en memoria (estado de React): al recargar la página se pide login otra vez.
// Nada de localStorage, sessionStorage ni cookies.
export default function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [session, setSession] = useState(null); // { token, user }
  const [notice, setNotice] = useState('');
  const expiryTimer = useRef(null);

  const clearSession = useCallback(() => {
    clearTimeout(expiryTimer.current);
    setSession(null);
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setNotice('');
    navigate('/login', { replace: true });
  }, [clearSession, navigate]);

  // Cualquier 401 de una ruta protegida: borrar sesión y regresar a login.
  useEffect(() => {
    setUnauthorizedHandler(() => {
      clearSession();
      setNotice('Tu sesión expiró. Inicia sesión de nuevo.');
      navigate('/login', { replace: true });
    });
    return () => setUnauthorizedHandler(null);
  }, [clearSession, navigate]);

  useEffect(() => () => clearTimeout(expiryTimer.current), []);

  const login = useCallback(async (email, password) => {
    const data = await apiLogin({ email, password });
    const token = data.accessToken;
    const user = await getMe(token); // usuario actual según el token
    setNotice('');
    setSession({ token, user });

    // El token vence en expiresIn segundos; al vencer se limpia la sesión.
    clearTimeout(expiryTimer.current);
    if (data.expiresIn > 0) {
      expiryTimer.current = setTimeout(() => {
        setSession(null);
        setNotice('Tu sesión expiró. Inicia sesión de nuevo.');
        navigate('/login', { replace: true });
      }, data.expiresIn * 1000);
    }
    return user;
  }, [navigate]);

  const value = useMemo(() => ({
    token: session?.token ?? null,
    user: session?.user ?? null,
    login,
    logout,
    notice,
    clearNotice: () => setNotice(''),
  }), [session, login, logout, notice]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
