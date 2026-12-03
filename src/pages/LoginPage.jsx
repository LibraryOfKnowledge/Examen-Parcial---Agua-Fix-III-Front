import { Link, useLocation } from 'react-router-dom';

export default function LoginPage() {
  const location = useLocation();
  const registeredEmail = location.state?.registeredEmail;

  return (
    <section className="card">
      <h1>Iniciar sesión</h1>
      {registeredEmail && (
        <div className="alert alert-ok" role="status">
          Cuenta creada para {registeredEmail}. Ahora inicia sesión.
        </div>
      )}
      <p>Próximamente.</p>
      <p className="muted">¿No tienes cuenta? <Link to="/registro">Regístrate</Link></p>
    </section>
  );
}
