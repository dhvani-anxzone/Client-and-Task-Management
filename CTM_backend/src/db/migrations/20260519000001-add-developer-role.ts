import sequelize from '../../config/database';

export async function up(): Promise<void> {
  console.log('🔄 Adding DEVELOPER to enum_users_role in database...');
  await sequelize.query(`ALTER TYPE "enum_users_role" ADD VALUE IF NOT EXISTS 'DEVELOPER';`);
  console.log('✅ DEVELOPER role added to database enum successfully.');
}

export async function down(): Promise<void> {
  console.log('⚠️ Down migration for DEVELOPER role is a no-op.');
}
