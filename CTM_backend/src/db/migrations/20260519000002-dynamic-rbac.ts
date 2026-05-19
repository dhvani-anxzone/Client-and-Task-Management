import sequelize from '../../config/database';

export async function up(): Promise<void> {
  console.log('🔄 Creating roles table...');
  await sequelize.query(`
    CREATE TABLE IF NOT EXISTS "roles" (
      "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      "name" VARCHAR(255) NOT NULL UNIQUE,
      "permissions" TEXT[] NOT NULL DEFAULT '{}',
      "task_type_scope" TEXT[] DEFAULT NULL,
      "created_at" TIMESTAMP WITH TIME ZONE NOT NULL,
      "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL
    );
  `);

  console.log('🔄 Seeding default roles in database...');
  
  // Seed ADMIN
  await sequelize.query(`
    INSERT INTO "roles" ("id", "name", "permissions", "task_type_scope", "created_at", "updated_at")
    VALUES (
      gen_random_uuid(),
      'ADMIN',
      ARRAY['users.create', 'users.read', 'users.update', 'users.delete', 'clients.create', 'clients.read', 'clients.update', 'clients.delete', 'scopes.create', 'scopes.read', 'scopes.update', 'tasks.create', 'tasks.read_all', 'tasks.update', 'tasks.assign'],
      NULL,
      NOW(),
      NOW()
    ) ON CONFLICT ("name") DO NOTHING;
  `);

  // Seed MANAGER
  await sequelize.query(`
    INSERT INTO "roles" ("id", "name", "permissions", "task_type_scope", "created_at", "updated_at")
    VALUES (
      gen_random_uuid(),
      'MANAGER',
      ARRAY['users.create', 'users.read', 'users.update', 'users.delete', 'clients.create', 'clients.read', 'clients.update', 'scopes.create', 'scopes.read', 'scopes.update', 'tasks.create', 'tasks.read_all', 'tasks.update', 'tasks.assign'],
      NULL,
      NOW(),
      NOW()
    ) ON CONFLICT ("name") DO NOTHING;
  `);

  // Seed DESIGNER
  await sequelize.query(`
    INSERT INTO "roles" ("id", "name", "permissions", "task_type_scope", "created_at", "updated_at")
    VALUES (
      gen_random_uuid(),
      'DESIGNER',
      ARRAY['clients.read', 'scopes.read', 'tasks.read_own', 'tasks.update'],
      NULL,
      NOW(),
      NOW()
    ) ON CONFLICT ("name") DO NOTHING;
  `);

  // Seed DEVELOPER
  await sequelize.query(`
    INSERT INTO "roles" ("id", "name", "permissions", "task_type_scope", "created_at", "updated_at")
    VALUES (
      gen_random_uuid(),
      'DEVELOPER',
      ARRAY['clients.read', 'scopes.read', 'tasks.read_own', 'tasks.update'],
      NULL,
      NOW(),
      NOW()
    ) ON CONFLICT ("name") DO NOTHING;
  `);

  console.log('🔄 Altering users role column to VARCHAR...');
  await sequelize.query(`
    ALTER TABLE "users" ALTER COLUMN "role" TYPE VARCHAR(255) USING "role"::VARCHAR(255);
  `);

  console.log('🔄 Adding type column to tasks table...');
  await sequelize.query(`
    ALTER TABLE "tasks" ADD COLUMN IF NOT EXISTS "type" VARCHAR(50) DEFAULT 'DESIGN';
  `);

  console.log('✅ Dynamic RBAC migration completed.');
}

export async function down(): Promise<void> {
  console.log('⚠️ Down migration is a no-op.');
}
