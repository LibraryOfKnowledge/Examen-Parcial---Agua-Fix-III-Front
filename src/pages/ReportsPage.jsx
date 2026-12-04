import { createReport } from '../api/client.js';
import { useAuth } from '../auth/auth-context.js';
import ReportForm from '../components/ReportForm.jsx';

export default function ReportsPage() {
  const { token } = useAuth();

  function submitReport(formData) {
    return createReport(formData, token);
  }

  return (
    <>
      <h1>Reportes de fugas</h1>
      <ReportForm onSubmitReport={submitReport} />
    </>
  );
}
