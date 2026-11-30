import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
import { ROLES } from '../constants/enums.js';
import { SEED_SERVICES } from './services.data.js';

const prisma = new PrismaClient();

async function seedAdminUser() {
  const adminEmail = process.env.ADMIN_EMAIL?.trim();
  const adminPassword = process.env.ADMIN_PASSWORD;
  const adminName =
    process.env.ADMIN_NAME?.trim() || 'Administradora Performance Tours';

  if (!adminEmail || !adminPassword) {
    throw new Error(
      'Faltan variables ADMIN_EMAIL o ADMIN_PASSWORD en el archivo .env para ejecutar el seed.'
    );
  }

  const passwordHash = await bcrypt.hash(adminPassword, 10);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      name: adminName,
      password_hash: passwordHash,
      role: ROLES.ADMIN,
    },
    create: {
      name: adminName,
      email: adminEmail,
      password_hash: passwordHash,
      role: ROLES.ADMIN,
    },
  });

  console.log(`Admin asegurado: ${admin.email} (rol: ${admin.role})`);
}

async function seedServicesCatalog() {
  let createdCount = 0;
  let updatedCount = 0;

  for (const service of SEED_SERVICES) {
    const existing = await prisma.service.findFirst({
      where: { title: service.title },
    });

    if (existing) {
      await prisma.service.update({
        where: { id: existing.id },
        data: service,
      });
      updatedCount += 1;
    } else {
      await prisma.service.create({
        data: service,
      });
      createdCount += 1;
    }
  }

  console.log(
    `Catálogo seed procesado: ${createdCount} creados, ${updatedCount} actualizados (total plantilla: ${SEED_SERVICES.length}).`
  );
}

async function main() {
  console.log('Iniciando seed de Performance Tours...');
  await seedAdminUser();
  await seedServicesCatalog();
  console.log('Seed completado exitosamente.');
}

main()
  .catch((error) => {
    console.error('Error ejecutando seed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
