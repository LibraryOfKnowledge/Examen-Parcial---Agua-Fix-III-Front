import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../api/client.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const byteLength = (text) => new TextEncoder().encode(text).length;

// Reglas del contrato: nombre 1-100, correo válido hasta 150, contraseña 6-72 bytes UTF-8.
function validateRegister({ name, email, password }) {
  const errors = {};
  const cleanName = name.trim();
  const cleanEmail = email.trim();
  if (!cleanName) errors.name = 'Escribe tu nombre.';
  else if (cleanName.length > 100) errors.name = 'El nombre debe tener máximo 100 caracteres.';

  if (!cleanEmail) errors.email = 'Escribe tu correo.';
  else if (cleanEmail.length > 150) errors.email = 'El correo debe tener máximo 150 caracteres.';
  else if (!EMAIL_RE.test(cleanEmail)) errors.email = 'Escribe un correo válido.';

  const bytes = byteLength(password);
  if (bytes < 6) errors.password = 'La contraseña debe tener al menos 6 caracteres.';
  else if (bytes > 72) errors.password = 'La contraseña es demasiado larga (máximo 72 caracteres).';
  return errors;
}

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [sending, setSending] = useState(false);

  const update = (field) => (event) => setForm({ ...form, [field]: event.target.value });

  async function handleSubmit(event) {
    event.preventDefault();
    if (sending) return;
    setServerError('');
    const found = validateRegister(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    setSending(true);
    try {
      const email = form.email.trim().toLowerCase();
      await register({ name: form.name.trim(), email, password: form.password });
      // El registro NO inicia sesión: se manda a login con el correo listo.
      navigate('/login', { state: { registeredEmail: email } });
    } catch (error) {
      setServerError(error.message);
      setSending(false);
    }
  }

  return (
    <section className="card">
      <h1>Crear cuenta</h1>
      {serverError && <div className="alert alert-error" role="alert">{serverError}</div>}
      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="reg-name">Nombre</label>
          <input id="reg-name" type="text" autoComplete="name" maxLength={100}
            value={form.name} onChange={update('name')}
            aria-invalid={!!errors.name} aria-describedby={errors.name ? 'reg-name-error' : undefined} />
          {errors.name && <span id="reg-name-error" className="field-error">{errors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor="reg-email">Correo electrónico</label>
          <input id="reg-email" type="email" autoComplete="email" maxLength={150}
            value={form.email} onChange={update('email')}
            aria-invalid={!!errors.email} aria-describedby={errors.email ? 'reg-email-error' : undefined} />
          {errors.email && <span id="reg-email-error" className="field-error">{errors.email}</span>}
        </div>
        <div className="field">
          <label htmlFor="reg-password">Contraseña</label>
          <input id="reg-password" type="password" autoComplete="new-password"
            value={form.password} onChange={update('password')}
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? 'reg-password-error' : 'reg-password-hint'} />
          {errors.password
            ? <span id="reg-password-error" className="field-error">{errors.password}</span>
            : <span id="reg-password-hint" className="muted">Entre 6 y 72 caracteres.</span>}
        </div>
        <button type="submit" disabled={sending}>{sending ? 'Creando cuenta…' : 'Crear cuenta'}</button>
      </form>
      <p className="muted">¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
    </section>
  );
}
