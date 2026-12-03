# Ficha — Caja de Compensación Familiar colombiana

| Dato | Valor |
|---|---|
| Dominio | Caja de Compensación Familiar colombiana |
| Entidad | Afiliado (`afiliado`), plural Afiliados (`afiliados`) |
| Campos | `nombre` (texto, obligatorio), `empresa` (texto, obligatorio), `beneficiarios` (entero de 0 a 10) |
| Backend | express |
| API | http://localhost:8318 |
| Frontend | http://localhost:4418 |
| BD PostgreSQL | `localhost:5718`, base `afiliados`, usuario y contraseña `reto` |

## Contrato del API

| Método | Ruta | Respuestas |
|---|---|---|
| `GET` | `/api/afiliados` | 200 con la lista, ordenada por `id` |
| `GET` | `/api/afiliados/{id}` | 200 con el registro · 404 `{"detail": "afiliado not found"}` |
| `POST` | `/api/afiliados` | 201 con el registro creado · 422 `{"detail": "..."}` |
| `DELETE` | `/api/afiliados/{id}` | 204 · 404 |

Reglas: `nombre` y `empresa` son obligatorios y se guardan sin espacios al inicio ni al final;
`beneficiarios` es un entero entre 0 y 10, ambos incluidos. Al crear, el servicio avisa al notificador
con el registro guardado; si el notificador falla, el registro se guarda igual.

## Comandos (desde partida/)

| Para | Comando |
|---|---|
| Levantar la BD | `docker compose up -d --wait db` |
| Arrancar el backend | `cd api && pnpm start` |
| Tests del backend | `cd api && pnpm test` |
| Tests del front | `cd front && pnpm test` |
| Abrir el front | `cd front && pnpm dev --port 4418` |
| E2E (con el backend arriba) | `cd e2e && pnpm test` |
