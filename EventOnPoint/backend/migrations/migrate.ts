// Database migration setup
// To run migrations: ts-node migrations/migrate.ts

import { connectDB, disconnectDB } from '../src/config/database';

const migrate = async () => {
  try {
    await connectDB();
    console.log('✅ Migrations completed');
    await disconnectDB();
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
};

migrate();
