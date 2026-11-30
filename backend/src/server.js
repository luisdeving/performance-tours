import app from './app.js';
import { env } from './config/env.js';
import { prisma } from './config/prisma.js';

let server;

async function start() {
  await prisma.$connect();
  server = app.listen(env.PORT, () => {
    console.log(
      `Performance Tours API escuchando en http://localhost:${env.PORT} (${env.NODE_ENV})`
    );
  });
}

async function shutdown(signal) {
  console.log(`\nRecibida señal ${signal}. Cerrando servidor...`);
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  await prisma.$disconnect();
  process.exit(0);
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

start().catch(async (error) => {
  console.error('No se pudo iniciar el servidor:', error);
  await prisma.$disconnect();
  process.exit(1);
});
