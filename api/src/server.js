import { createApp } from './app.js';
import { createDb, createKnexRepository, ensureSchema } from './repository.js';
import { createLogNotifier } from './notifier.js';

const db = createDb(process.env.DATABASE_URL ?? 'postgres://reto:reto@localhost:5718/afiliados');
await ensureSchema(db);

const port = Number(process.env.PORT ?? 8318);
createApp(createKnexRepository(db), createLogNotifier()).listen(port, () => {
  console.log(`API de afiliados escuchando en http://localhost:${port}`);
});
