import request from 'supertest';
import { expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { createMemoryRepository } from './memory-repository.js';

const ana = { id: 1, nombre: 'Ana', empresa: 'Colsubsidio', beneficiarios: 3 };

/// Modelo A respuesta correcta 
it('should list afiliados with 200', async () => {
  const app = createApp(createMemoryRepository([ana]));

  const res = await request(app).get('/api/afiliados');

  expect(res.status).toBe(200);
  expect(res.body).toEqual([ana]);
});



/// Modelo B respusta de error 
it('should respond 422 when beneficiarios is 11', async () => {
  const app = createApp(createMemoryRepository());

  const res = await request(app)
    .post('/api/afiliados')
    .send({ nombre: 'Ana', empresa: 'Colsubsidio', beneficiarios: 11 });

  expect(res.status).toBe(422);
  expect(res.body).toHaveProperty('detail');
});

/// Modelo 3 respuesta correcta 
it('should get afiliado 1 with 200', async () => {
  const app = createApp(createMemoryRepository([ana]));
  const res = await request(app).get('/api/afiliados/1');

  expect(res.status).toBe(200);
  expect(res.body).toEqual(ana);
});

/// Modelo 4: afiliado que no existe
it('should respond 404 for an unknown afiliado', async () => {
  const app = createApp(createMemoryRepository([ana]));
  const res = await request(app).get('/api/afiliados/99');

  expect(res.status).toBe(404);
  expect(res.body).toEqual({ detail: 'afiliado not found'});
});

/// Modelo 5: crear un afiliado
it('should create an afiliado with 201', async () => {
  const app = createApp(createMemoryRepository());
  const res = await request(app)
    .post('/api/afiliados')
    .send({ nombre: 'Luis', empresa: 'Cafam', beneficiarios: 2 });


   expect(res.status).toBe(201);
  expect(res.body).toHaveProperty('id');
  expect(res.body.nombre).toBe('Luis');
});

/// Modelo 6
it('should delete an afiliado with 204 and no body', async () => {
  const app = createApp(createMemoryRepository([ana]));
  const res = await request(app).delete('/api/afiliados/1');

  expect(res.status).toBe(204);
  expect(res.body).toEqual({});
});

/// Modelo 7
it('should respond 404 when deleting an unknown afiliado', async () => {
  const app = createApp(createMemoryRepository([ana]));
  const res = await request(app).delete('/api/afiliados/99');

  expect(res.status).toBe(404);
  expect(res.body).toEqual({ detail: 'afiliado not found' });
});