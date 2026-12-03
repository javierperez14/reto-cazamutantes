import { useEffect, useState } from 'react';
import { createAfiliado, fetchAfiliados } from './api.js';
import AfiliadoForm from './AfiliadoForm.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAfiliados()
      // Combina en lugar de reemplazar: conserva lo creado mientras la lista cargaba
      .then(
        (loaded) =>
          setItems((current) => [
            ...loaded,
            ...current.filter((item) => !loaded.some((x) => x.id === item.id)),
          ]),
        (err) => setError(err.message),
      )
      .finally(() => setLoading(false));
  }, []);

  async function handleCreate(afiliado) {
    const created = await createAfiliado(afiliado);
    setItems((current) => [...current, created]);
  }

  return (
    <main>
      <h1>Caja de Compensación Familiar colombiana — Afiliados</h1>
      {error && <p role="alert">{error}</p>}
      {loading && <p>Cargando…</p>}
      {!loading && !error && items.length === 0 && <p>Aún no hay registros.</p>}
      {items.length > 0 && (
        <ul aria-label="Afiliados">
          {items.map((item) => (
            <li key={item.id}>
              {item.nombre} — {item.empresa} ({item.beneficiarios})
            </li>
          ))}
        </ul>
      )}
      <AfiliadoForm onSubmit={handleCreate} />
    </main>
  );
}
