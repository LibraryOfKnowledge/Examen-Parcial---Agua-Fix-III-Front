// Cliente único de la API de AguaFix III.
// Todos los fetch del front pasan por aquí. La URL base viene SIEMPRE de
// VITE_API_URL (desarrollo: /aguafix vía proxy de Vite; producción: la API real).

const API_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '');

if (!API_URL) {
  console.error('Falta VITE_API_URL: revisa .env.development o la variable del build.');
}

// Mensajes por código según el contrato (sección "Errores y CORS").
const DEFAULT_MESSAGES = {
  400: 'Revisa los datos enviados.',
  401: 'Tu sesión expiró o no es válida. Inicia sesión de nuevo.',
  403: 'Tu cuenta no tiene permiso para esta acción.',
  409: 'Ese correo ya está registrado.',
  413: 'La imagen es muy grande. Usa una de hasta 5 MB.',
  429: 'Demasiados intentos, espera un minuto.',
  500: 'Ocurrió un error en el servidor. Intenta de nuevo en un momento.',
  502: 'No se pudo subir la foto. Intenta de nuevo.',
};

export class ApiError extends Error {
  /**
   * @param {number} status  Código HTTP (0 si no hubo conexión).
   * @param {string} message Mensaje listo para mostrar al usuario.
   * @param {string[]} details Mensajes originales de la API (validaciones 400).
   */
  constructor(status, message, details = []) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

// La sesión (commit 4) registra aquí qué hacer ante un 401: borrar el token e ir a login.
let onUnauthorized = null;
export function setUnauthorizedHandler(handler) {
  onUnauthorized = handler;
}

function toList(message) {
  if (Array.isArray(message)) return message.map(String);
  if (typeof message === 'string' && message.trim()) return [message];
  return [];
}

function buildError(status, data, messages) {
  const details = toList(data?.message);
  const custom = messages?.[status];
  let text;
  if (custom) {
    text = custom;
  } else if (status === 400 && details.length) {
    text = details.join('. ');
  } else if (DEFAULT_MESSAGES[status]) {
    text = DEFAULT_MESSAGES[status];
  } else if (status >= 500) {
    text = DEFAULT_MESSAGES[500];
  } else {
    text = details[0] || `Error inesperado (${status}).`;
  }
  return new ApiError(status, text, details);
}

/**
 * Hace una petición a la API.
 * @param {string} path  Ruta del contrato, p. ej. '/auth/login'.
 * @param {object} [options]
 * @param {string} [options.method='GET']
 * @param {object|FormData} [options.body]  Objeto (se envía como JSON) o FormData.
 * @param {string} [options.token]          accessToken para Authorization: Bearer.
 * @param {Record<number,string>} [options.messages] Mensajes propios por código.
 * @param {boolean} [options.skipUnauthorizedHandler] true en login (401 = credenciales malas).
 */
export async function request(path, options = {}) {
  const { method = 'GET', body, token, messages, skipUnauthorizedHandler = false } = options;

  const headers = {};
  let payload;
  if (body instanceof FormData) {
    payload = body; // Sin Content-Type: el navegador pone el boundary multipart.
  } else if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
    payload = JSON.stringify(body);
  }
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, { method, headers, body: payload });
  } catch {
    throw new ApiError(0, 'No se pudo conectar con el servidor. Revisa tu conexión.');
  }

  const text = await response.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!response.ok) {
    if (response.status === 401 && !skipUnauthorizedHandler && onUnauthorized) {
      onUnauthorized();
    }
    throw buildError(response.status, data, messages);
  }
  return data;
}

// ---- Endpoints del contrato (no inventar otros) ----

export function register({ name, email, password }) {
  return request('/auth/register', { method: 'POST', body: { name, email, password } });
}

export function login({ email, password }) {
  return request('/auth/login', {
    method: 'POST',
    body: { email, password },
    skipUnauthorizedHandler: true,
    messages: { 401: 'Correo o contraseña incorrectos.' },
  });
}

export function getMe(token) {
  return request('/auth/me', { token });
}

// Para Jorge: listado (público) y alta de reporte con foto (FormData, requiere token).
export function listReports() {
  return request('/reports');
}

export function createReport(formData, token) {
  return request('/reports', { method: 'POST', body: formData, token });
}
