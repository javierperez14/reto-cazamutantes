// Cliente HTTP del API. En los tests de componentes se reemplaza con vi.mock.
export async function fetchAfiliados() {
  const res = await fetch('/api/afiliados');
  if (!res.ok) throw new Error('No se pudo cargar la lista');
  return res.json();
}

export async function createAfiliado(afiliado) {
  const res = await fetch('/api/afiliados', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(afiliado),
  });
  const body = await res.json();
  if (!res.ok) throw new Error(body.detail ?? 'No se pudo guardar');
  return body;
}
