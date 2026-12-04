import { useState } from 'react';
import { REPORT_SEVERITIES } from '../report-severities.js';

const dateFormat = new Intl.DateTimeFormat('es-MX', { dateStyle: 'medium', timeStyle: 'short' });

function ReportDate({ value }) {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) return <span className="muted">Sin fecha</span>;
  return <time dateTime={value}>{dateFormat.format(date)}</time>;
}

function ReportPhoto({ url }) {
  const [failedUrl, setFailedUrl] = useState(null);
  if (!url) return <p className="muted">Sin imagen</p>;
  if (url === failedUrl) return <p className="muted">No se pudo cargar la imagen.</p>;

  return <img className="report-photo" src={url} alt="Foto de la fuga" loading="lazy" onError={() => setFailedUrl(url)} />;
}

export default function ReportList({ reports, loading, error, onRetry }) {
  return (
    <section className="card" aria-labelledby="report-list-title">
      <h2 id="report-list-title">Reportes registrados</h2>
      {loading && <p className="muted" role="status">Cargando reportes…</p>}
      {error && (
        <div className="alert alert-error">
          <div role="alert">{error}</div>
          <button type="button" className="secondary report-retry" onClick={onRetry}>Actualizar lista</button>
        </div>
      )}
      {!loading && !error && reports.length === 0 && <p className="muted">Todavía no hay reportes registrados.</p>}
      {reports.length > 0 && (
        <ul className="report-list" aria-busy={loading}>
          {reports.map((report) => (
            <li className="card report-item" key={report.id}>
              <h3>{report.address}</h3>
              <ReportPhoto url={report.photoUrl} />
              <p className="report-description">{report.description}</p>
              <dl className="report-details">
                <dt>Gravedad</dt>
                <dd>{REPORT_SEVERITIES.get(report.severity) ?? report.severity}</dd>
                <dt>Teléfono</dt>
                <dd>{report.reporterPhone}</dd>
                <dt>Fecha</dt>
                <dd><ReportDate value={report.createdAt} /></dd>
              </dl>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
