import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../auth/auth-context.js';

export default function Layout() {
  const { user, logout } = useAuth();

  return (
    <>
      <header className="topbar">
        <span className="brand">AguaFix III</span>
        <nav aria-label="Principal">
          <NavLink to="/reportes">Reportes</NavLink>
          {user ? (
            <>
              <span className="user-name">Hola, {user.name}</span>
              <button type="button" className="secondary" onClick={logout}>Cerrar sesión</button>
            </>
          ) : (
            <>
              <NavLink to="/login">Iniciar sesión</NavLink>
              <NavLink to="/registro">Registrarse</NavLink>
            </>
          )}
        </nav>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}
