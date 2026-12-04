import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/auth-context.js';

export default function LoginPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { login, notice } = useAuth();
  const registeredEmail = location.state?.registeredEmail;

  const [email, setEmail] = useState(registeredEmail ?? '');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (sending) return;
    if (!email.trim() || !password) {
      setError('Escribe tu correo y tu contraseña.');
      return;
    }
    setError('');
    setSending(true);
    try {
      await login(email.trim().toLowerCase(), password);
      navigate(location.state?.from ?? '/reportes', { replace: true });
    } catch (err) {
      setError(err.message); // 401: correo o contraseña incorrectos · 429: espera un minuto
      setSending(false);
    }
  }

  return (
    <section className="card">
      <h1>Iniciar sesión</h1>
      {registeredEmail && !error && (
        <div className="alert alert-ok" role="status">
          Cuenta creada para {registeredEmail}. Ahora inicia sesión.
        </div>
      )}
      {notice && !error && <div className="alert alert-error" role="status">{notice}</div>}
      {error && <div className="alert alert-error" role="alert">{error}</div>}
      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="login-email">Correo electrónico</label>
          <input id="login-email" type="email" autoComplete="email"
            value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="login-password">Contraseña</label>
          <input id="login-password" type="password" autoComplete="current-password"
            value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button type="submit" disabled={sending}>{sending ? 'Entrando…' : 'Iniciar sesión'}</button>
      </form>
      <p className="muted">¿No tienes cuenta? <Link to="/registro">Regístrate</Link></p>
    </section>
  );
}
