// Repositorio real sobre PostgreSQL con Knex.
import knex from 'knex';
import pg from 'pg';

// pg entrega los BIGINT como texto; los ids de la app caben de sobra en un Number
pg.types.setTypeParser(pg.types.builtins.INT8, Number);

export function createDb(connection = process.env.DATABASE_URL) {
  return knex({ client: 'pg', connection });
}

export async function ensureSchema(db) {
  if (await db.schema.hasTable('afiliados')) return;
  await db.schema.createTable('afiliados', (table) => {
    table.increments('id');
    table.string('nombre').notNullable();
    table.string('empresa').notNullable();
    table.integer('beneficiarios').notNullable();
  });
}

export function createKnexRepository(db) {
  return {
    findAll: () => db('afiliados').select().orderBy('id'),
    findById: async (id) => (await db('afiliados').where({ id }).first()) ?? null,
    async create(data) {
      const [{ id }] = await db('afiliados').insert(data, ['id']);
      return db('afiliados').where({ id }).first();
    },
    delete: async (id) => (await db('afiliados').where({ id }).del()) > 0,
  };
}
