// Pantalla de Jorge (ruta protegida: aquí siempre hay sesión).
// Lo que ya tienes listo para usar:
//   import { useAuth } from '../auth/auth-context.js';
//   import { listReports, createReport } from '../api/client.js';
//   const { token } = useAuth();
//   await listReports();                    // GET /reports
//   await createReport(formData, token);    // POST /reports (FormData con 'photo')
// Los errores llegan como ApiError con error.status y error.message ya en español.
// Un 401 cierra la sesión y manda a login solo; no tienes que manejarlo.
export default function ReportsPage() {
  return (
    <section className="card">
      <h1>Reportes de fugas</h1>
      <p>Próximamente.</p>
    </section>
  );
}
