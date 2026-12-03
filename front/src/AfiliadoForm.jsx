import { useState } from 'react';
import { validateAfiliadoForm } from './validate-form.js';

// Formulario de registro. Valida con validateAfiliadoForm y delega el envío en onSubmit.
export default function AfiliadoForm({ onSubmit }) {
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const afiliado = {
      nombre: form.get('nombre').trim(),
      empresa: form.get('empresa').trim(),
      beneficiarios: Number(form.get('beneficiarios')),
    };

    const validationError = validateAfiliadoForm(afiliado);
    setError(validationError);
    if (validationError) return;

    // Deshabilita el botón mientras guarda: un doble clic no envía dos veces
    setSaving(true);
    try {
      await onSubmit(afiliado);
      event.target.reset();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} aria-label="Nuevo registro">
      <label>
        Nombre
        <input name="nombre" />
      </label>
      <label>
        Empresa
        <input name="empresa" />
      </label>
      <label>
        Beneficiarios
        <input name="beneficiarios" type="number" required />
      </label>
      <button type="submit" disabled={saving}>
        Guardar
      </button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
