import { NavLink, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <>
      <header className="topbar">
        <span className="brand">AguaFix III</span>
        <nav aria-label="Principal">
          <NavLink to="/reportes">Reportes</NavLink>
          <NavLink to="/login">Iniciar sesión</NavLink>
          <NavLink to="/registro">Registrarse</NavLink>
        </nav>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}
