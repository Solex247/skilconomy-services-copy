import { PrismaPg } from '@prisma/adapter-pg';
import { PasswordService } from '../auth/password.service.js';
import { ROLE_KEYS } from '../auth/permissions.js';
import { PrismaClient } from '../generated/prisma/client.js';
import { UserStatus, UserType } from '../generated/prisma/enums.js';
import { seedSampleCatalogue, seedSampleTraining } from './sample-data.js';
import { syncRolesAndPermissions } from './rbac.js';

/**
 * Standalone script (no Nest): roles, permissions and the first super admin.
 *   Local:      npm run seed
 *   Render:     set RUN_SEED=true and the entrypoint runs `node dist/seed/seed.js` on every start.
 * Re-running is safe. An existing admin's password is never overwritten.
 */
async function main(): Promise<void> {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error('DATABASE_URL is not set');
  const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });

  try {
    await syncRolesAndPermissions(prisma);
    console.log('Roles and permissions are in sync.');

    if (process.env.SEED_SAMPLE_DATA === 'true') {
      // Real e-mail goes out only where MAIL_REDIRECT_TO is empty, so that is the "real environment" marker.
      if (process.env.NODE_ENV === 'production' && !process.env.MAIL_REDIRECT_TO?.trim()) {
        throw new Error('Refusing to add sample data: MAIL_REDIRECT_TO is empty, so this looks like production. Set SEED_SAMPLE_DATA=false.');
      }
      console.log((await seedSampleCatalogue(prisma)) ? 'Sample services created.' : 'Services already exist: no sample services added.');
      console.log((await seedSampleTraining(prisma)) ? 'Sample programme and cohort created.' : 'Programmes already exist: no sample programme added.');
    }

    const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.SEED_ADMIN_PASSWORD;
    if (!email || !password) {
      console.log('SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD not set: skipping super admin.');
      return;
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      console.log(`Super admin ${email} already exists: left unchanged.`);
      return;
    }
    if (password.length < 12) throw new Error('SEED_ADMIN_PASSWORD must be at least 12 characters');
    if (process.env.NODE_ENV === 'production' && password === 'ChangeThisLongPassword!123') {
      throw new Error('Refusing to create a production admin with the sample password');
    }

    const role = await prisma.role.findUniqueOrThrow({ where: { key: ROLE_KEYS.SUPER_ADMIN } });
    await prisma.user.create({
      data: {
        email,
        firstName: process.env.SEED_ADMIN_FIRST_NAME ?? 'Super',
        lastName: process.env.SEED_ADMIN_LAST_NAME ?? 'Admin',
        passwordHash: await new PasswordService().hash(password),
        type: UserType.STAFF,
        status: UserStatus.ACTIVE,
        emailVerifiedAt: new Date(),
        userRoles: { create: { roleId: role.id } },
      },
    });
    console.log(`Super admin created: ${email}`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
