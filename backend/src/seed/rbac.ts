import { ALL_PERMISSIONS, ROLE_DEFINITIONS } from '../auth/permissions.js';
import type { PrismaClient } from '../generated/prisma/client.js';

/**
 * Makes the database match src/auth/permissions.ts. Safe to run repeatedly (every deploy):
 * it adds missing permissions and roles and removes permissions a system role should no longer have.
 */
export async function syncRolesAndPermissions(prisma: PrismaClient): Promise<void> {
  for (const key of ALL_PERMISSIONS) {
    await prisma.permission.upsert({
      where: { key },
      update: { module: key.split(':')[0]! },
      create: { key, module: key.split(':')[0]! },
    });
  }

  const permissionIds = new Map(
    (await prisma.permission.findMany({ select: { id: true, key: true } })).map((p) => [p.key, p.id]),
  );

  for (const def of ROLE_DEFINITIONS) {
    const role = await prisma.role.upsert({
      where: { key: def.key },
      update: { name: def.name, description: def.description, isSystem: true },
      create: { key: def.key, name: def.name, description: def.description, isSystem: true },
    });
    const wanted = def.permissions.map((key) => permissionIds.get(key)!);
    await prisma.rolePermission.deleteMany({ where: { roleId: role.id, permissionId: { notIn: wanted } } });
    await prisma.rolePermission.createMany({
      data: wanted.map((permissionId) => ({ roleId: role.id, permissionId })),
      skipDuplicates: true,
    });
  }
}
