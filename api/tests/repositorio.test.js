import { afterAll, beforeAll, expect, it } from 'vitest';
import { createDb, createKnexRepository, ensureSchema } from '../src/repository.js';

const db = createDb();
const repo = createKnexRepository(db);

beforeAll(() => ensureSchema(db));
afterAll(() => db.destroy());

function nuevo() {
  return { nombre: `Int ${Date.now()} ${Math.random()}`, empresa: 'Cafam', beneficiarios: 2 };
}

/// Test 1
it('should create an afiliado and find it by id', async () => {
  const creado = await repo.create(nuevo());

  expect(creado).toHaveProperty('id');
  expect(await repo.findById(creado.id)).toEqual(creado);
});

/// Test 2
it('should return null for an id that does not exist', async () => {
  expect(await repo.findById(2_000_000_000)).toBeNull();
});

/// Test 3
it('should list afiliados ordered by id', async () => {
  const primero = await repo.create(nuevo());
  const segundo = await repo.create(nuevo());
  const ids = (await repo.findAll()).map((a) => a.id);

  expect(ids).toContain(primero.id);
  expect(ids).toContain(segundo.id);
  expect(ids.indexOf(primero.id)).toBeLessThan(ids.indexOf(segundo.id));
});

/// Test 4
it('should delete an existing afiliado', async () => {
  const creado = await repo.create(nuevo());

  expect(await repo.delete(creado.id)).toBe(true);
  expect(await repo.findById(creado.id)).toBeNull();
});

/// Test 5
it('should return false when deleting an id that does not exist', async () => {
  expect(await repo.delete(2_000_000_000)).toBe(false);
});