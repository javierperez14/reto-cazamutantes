import { expect, it, vi } from 'vitest';
import { createAfiliadosService } from '../src/afiliados-service.js';
import { createMemoryRepository } from './memory-repository.js';

const datos = { nombre: 'Luis', empresa: 'Cafam', beneficiarios: 2 };

/// Test 1
it('should notify once with the created afiliado', async () => {
  const notifier = { afiliadoCreated: vi.fn() };
  const service = createAfiliadosService(createMemoryRepository(), notifier);
  const creado = await service.create(datos);


  expect(notifier.afiliadoCreated).toHaveBeenCalledTimes(1);
  expect(notifier.afiliadoCreated).toHaveBeenCalledWith(creado);
});

/// Test 2
it('should save the afiliado even if the notifier fails', async () => {
  const notifier = { afiliadoCreated: vi.fn().mockRejectedValue(new Error('caído')) };
  const repo = createMemoryRepository();
  const service = createAfiliadosService(repo, notifier);
  const creado = await service.create(datos);

  expect(await repo.findById(creado.id)).toEqual(creado);
});