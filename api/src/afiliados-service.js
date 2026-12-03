// Reglas de negocio de: Afiliados (Caja de Compensación Familiar colombiana).
// No sabe nada de HTTP ni de la BD: recibe el repositorio y el notificador por
// parámetro, así se pueden reemplazar por dobles de prueba.

export class ValidationError extends Error {}
export class NotFoundError extends Error {}

export const MAX_BENEFICIARIOS = 10;

export function validateAfiliado(data) {
  if (typeof data?.nombre !== 'string' || data.nombre.trim() === '') {
    throw new ValidationError('nombre is required');
  }
  if (typeof data.empresa !== 'string' || data.empresa.trim() === '') {
    throw new ValidationError('empresa is required');
  }
  if (!Number.isInteger(data.beneficiarios)) {
    throw new ValidationError('beneficiarios must be an integer');
  }
  if (data.beneficiarios < 0) {
    throw new ValidationError('beneficiarios cannot be negative');
  }
  if (data.beneficiarios > MAX_BENEFICIARIOS) {
    throw new ValidationError(`beneficiarios cannot be greater than ${MAX_BENEFICIARIOS}`); 
  }
  return { nombre: data.nombre.trim(), empresa: data.empresa.trim(), beneficiarios: data.beneficiarios };
}

export function createAfiliadosService(repository, notifier) {
  return {
    list: () => repository.findAll(),

    async get(id) {
      const afiliado = await repository.findById(id);
      if (!afiliado) throw new NotFoundError('afiliado not found');
      return afiliado;
    },

    async create(data) {
      const afiliado = await repository.create(validateAfiliado(data));
      // Si la notificación falla, el registro ya quedó guardado: se registra el error y se sigue
      try {
        await notifier.afiliadoCreated(afiliado);
      } catch (err) {
        console.error(`No se pudo notificar el registro ${afiliado.id}: ${err.message}`);
      }
      return afiliado;
    },

    async remove(id) {
      const deleted = await repository.delete(id);
      if (!deleted) throw new NotFoundError('afiliado not found');
    },
  };
}
