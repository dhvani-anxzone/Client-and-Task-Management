import sequelize from '../../config/database';

export async function up(): Promise<void> {
  console.log('🔄 Running initial schema synchronization...');
  await sequelize.sync({ alter: true });
  console.log('✅ Initial schema synchronized successfully.');
}

export async function down(): Promise<void> {
  // In production we usually don't drop all tables automatically during down migration
  // to prevent accidental data loss. We will keep this as a no-op or selectively drop.
  console.log('⚠️ Down migration for initial schema is a no-op to prevent data loss.');
}
