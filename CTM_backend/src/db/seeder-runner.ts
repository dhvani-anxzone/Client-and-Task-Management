import sequelize from '../config/database';
import { User } from '../models/users.model';
import bcrypt from 'bcryptjs';

async function seed() {
  console.log('🌱 Starting database seeding...');
  
  // Ensure database is initialized
  await sequelize.authenticate();
  
  const adminEmail = 'admin@ctm.com';
  const adminPassword = 'Admin@123';
  const hashedPassword = await bcrypt.hash(adminPassword, 10);
  
  const [user, created] = await User.findOrCreate({
    where: { email: adminEmail },
    defaults: {
      name: 'Super Admin',
      email: adminEmail,
      password: hashedPassword,
      role: 'ADMIN',
    },
  });
  
  if (!created) {
    console.log('ℹ️ Super Admin already exists. Updating password and role...');
    user.password = hashedPassword;
    user.role = 'ADMIN';
    await user.save();
  }
  
  console.log('✅ Seeding complete. Super Admin email:', adminEmail);
}

seed()
  .then(() => {
    process.exit(0);
  })
  .catch((err) => {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
  });
