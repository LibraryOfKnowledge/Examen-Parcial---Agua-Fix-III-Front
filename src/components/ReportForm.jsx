import { useEffect, useRef, useState } from 'react';
import { ApiError } from '../api/client.js';
import { REPORT_SEVERITIES } from '../report-severities.js';

const MAX_ADDRESS = 255;
const MAX_PHONE = 30;
const MAX_PHOTO_SIZE = 5 * 1024 * 1024;
const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

function validatePhoto(photo) {
  if (!photo?.name) return 'Selecciona una foto de la fuga.';
  if (!PHOTO_TYPES.includes(photo.type)) return 'Elige una imagen JPEG, PNG o WebP.';
  if (photo.size === 0) return 'La imagen está vacía.';
  if (photo.size > MAX_PHOTO_SIZE) return 'La imagen debe pesar como máximo 5 MiB.';
  return '';
}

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

  const photoError = validatePhoto(data.get('photo'));
  if (photoError) errors.photo = photoError;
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

export default function ReportForm({ onSubmitReport, waitingForList }) {
  const [errors, setErrors] = useState({});
  const [previewUrl, setPreviewUrl] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [sending, setSending] = useState(false);
  const submitting = useRef(false);

  useEffect(() => () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  function handleChange(event) {
    const { name, files } = event.target;
    if (feedback?.ok) setFeedback(null);

    if (name === 'photo') {
      const photo = files?.[0];
      const error = photo ? validatePhoto(photo) : '';
      setErrors((previous) => ({ ...previous, photo: error }));
      setPreviewUrl(photo && !error ? URL.createObjectURL(photo) : '');
    } else if (errors[name]) {
      setErrors((previous) => ({ ...previous, [name]: '' }));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting.current || waitingForList) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    for (const name of ['address', 'description', 'reporterPhone']) {
      data.set(name, data.get(name).trim());
    }

    setFeedback(null);
    const validation = validateReport(data);
    setErrors(validation);
    const firstError = Object.keys(validation)[0];
    if (firstError) {
      form.elements.namedItem(firstError).focus();
      return;
    }

    submitting.current = true;
    setSending(true);
    try {
      await onSubmitReport(data);
      form.reset();
      setPreviewUrl('');
      setFeedback({ ok: true, message: 'Reporte enviado correctamente.' });
    } catch (error) {
      if (error.status === 500) {
        setFeedback({ message: 'El servidor devolvió un error y el reporte pudo haberse guardado. Revisa la lista antes de volver a enviarlo.' });
      } else if (error.status !== 401) {
        setFeedback({ message: error instanceof ApiError ? error.message : 'No se pudo enviar el reporte.' });
      }
    } finally {
      submitting.current = false;
      setSending(false);
    }
  }

  return (
    <section className="card" aria-labelledby="report-form-title">
      <h2 id="report-form-title">Reportar una fuga</h2>
      {feedback && (
        <p className={`alert ${feedback.ok ? 'alert-ok' : 'alert-error'}`} role={feedback.ok ? 'status' : 'alert'}>
          {feedback.message}
        </p>
      )}
      <form className="form" onSubmit={handleSubmit} onChange={handleChange} noValidate>
        <fieldset className="report-fields" aria-labelledby="report-form-title" disabled={sending}>
          <ReportField name="address" label="Dirección" maxLength={MAX_ADDRESS} error={errors.address} />
          <ReportField name="description" label="Descripción" as="textarea" rows={3} error={errors.description} />
          <ReportField name="severity" label="Gravedad" as="select" defaultValue="" error={errors.severity}>
            <option value="" disabled>Selecciona la gravedad</option>
            {Array.from(REPORT_SEVERITIES, ([value, label]) => <option key={value} value={value}>{label}</option>)}
          </ReportField>
          <ReportField name="reporterPhone" label="Teléfono de contacto" type="tel"
            autoComplete="tel" maxLength={MAX_PHONE} error={errors.reporterPhone} />
          <ReportField name="photo" label="Foto de la fuga" type="file" accept={PHOTO_TYPES.join(',')}
            hint="JPEG, PNG o WebP, hasta 5 MiB." error={errors.photo} />
          {previewUrl && <img className="report-preview" src={previewUrl} alt="Vista previa de la foto de la fuga" />}
          <button type="submit" disabled={sending || waitingForList}>
            {sending ? 'Enviando…' : 'Enviar reporte'}
          </button>
        </fieldset>
      </form>
      {waitingForList && <p className="muted" role="status">Actualiza la lista de reportes para poder volver a enviar.</p>}
    </section>
  );
}
