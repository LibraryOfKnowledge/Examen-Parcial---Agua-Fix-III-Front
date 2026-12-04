import { useState } from 'react';
import { REPORT_SEVERITIES } from '../report-severities.js';

const MAX_ADDRESS = 255;
const MAX_PHONE = 30;

function validateReport(data) {
  const errors = {};
  const address = data.get('address');
  const phone = data.get('reporterPhone');

  if (!address) errors.address = 'Escribe la dirección de la fuga.';
  else if (address.length > MAX_ADDRESS) errors.address = 'La dirección debe tener hasta 255 caracteres.';
  if (!data.get('description')) errors.description = 'Describe la fuga.';
  if (!REPORT_SEVERITIES.has(data.get('severity'))) errors.severity = 'Selecciona la gravedad.';
  if (!phone) errors.reporterPhone = 'Escribe un teléfono de contacto.';
  else if (phone.length > MAX_PHONE) errors.reporterPhone = 'El teléfono debe tener hasta 30 caracteres.';

  return errors;
}

function ReportField({ name, label, error, hint, as: Control = 'input', ...props }) {
  const id = `report-${name}`;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Control
        {...props}
        id={id} name={name} required
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : hint && `${id}-hint`}
      />
      {error
        ? <span className="field-error" id={`${id}-error`}>{error}</span>
        : hint && <span className="muted" id={`${id}-hint`}>{hint}</span>}
    </div>
  );
}

export default function ReportForm() {
  const [errors, setErrors] = useState({});
  const [validated, setValidated] = useState(false);

  function handleChange(event) {
    const { name } = event.target;
    setValidated(false);
    if (errors[name]) setErrors((previous) => ({ ...previous, [name]: '' }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    for (const name of ['address', 'description', 'reporterPhone']) {
      data.set(name, data.get(name).trim());
    }
    const validation = validateReport(data);
    setErrors(validation);
    const firstError = Object.keys(validation)[0];
    setValidated(!firstError);
    if (firstError) form.elements.namedItem(firstError).focus();
  }

  return (
    <section className="card" aria-labelledby="report-form-title">
      <h2 id="report-form-title">Reportar una fuga</h2>
      {validated && <p className="alert alert-ok" role="status">Los datos del reporte son válidos.</p>}
      <form className="form" onSubmit={handleSubmit} onChange={handleChange} noValidate>
        <ReportField name="address" label="Dirección" maxLength={MAX_ADDRESS} error={errors.address} />
        <ReportField name="description" label="Descripción" as="textarea" rows={3} error={errors.description} />
        <ReportField name="severity" label="Gravedad" as="select" defaultValue="" error={errors.severity}>
          <option value="" disabled>Selecciona la gravedad</option>
          {Array.from(REPORT_SEVERITIES, ([value, label]) => <option key={value} value={value}>{label}</option>)}
        </ReportField>
        <ReportField name="reporterPhone" label="Teléfono de contacto" type="tel"
          autoComplete="tel" maxLength={MAX_PHONE} error={errors.reporterPhone} />
        <button type="submit">Validar datos</button>
      </form>
    </section>
  );
}
