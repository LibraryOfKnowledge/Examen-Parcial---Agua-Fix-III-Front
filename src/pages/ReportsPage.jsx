import { useCallback, useEffect, useRef, useState } from 'react';
import { ApiError, createReport, listReports } from '../api/client.js';
import { useAuth } from '../auth/auth-context.js';
import ReportForm from '../components/ReportForm.jsx';
import ReportList from '../components/ReportList.jsx';

export default function ReportsPage() {
  const { token } = useAuth();
  const [list, setList] = useState({ reports: [], loading: true, error: '' });
  const latestLoad = useRef(0);

  const loadReports = useCallback(() => {
    const load = ++latestLoad.current;
    listReports()
      .then((reports) => {
        if (load !== latestLoad.current) return;
        if (!Array.isArray(reports)) throw new Error('Respuesta de listado inválida.');
        setList({ reports, loading: false, error: '' });
      })
      .catch((error) => {
        if (load !== latestLoad.current || error.status === 401) return;
        const message = error instanceof ApiError ? error.message : 'No se pudieron cargar los reportes.';
        setList((previous) => ({ ...previous, loading: false, error: message }));
      });
  }, []);

  useEffect(() => {
    loadReports();
    return () => { latestLoad.current += 1; };
  }, [loadReports]);

  function refreshReports() {
    setList((previous) => ({ ...previous, loading: true, error: '' }));
    loadReports();
  }

  async function submitReport(formData) {
    const report = await createReport(formData, token);

    setList((previous) => ({
      ...previous,
      reports: [report, ...previous.reports.filter(({ id }) => id !== report.id)],
    }));
    refreshReports();
  }

  return (
    <>
      <h1>Reportes de fugas</h1>
      <ReportForm onSubmitReport={submitReport} />
      <ReportList {...list} />
    </>
  );
}
