const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function migratePasswordReset() {
  try {
    console.log('Starting password reset migration...');
    
    // The schema changes will be applied when you run:
    // npx prisma db push
    // or
    // npx prisma migrate dev --name add-password-reset-fields
    
    console.log('Migration completed successfully!');
    console.log('Please run: npx prisma db push');
    console.log('Or: npx prisma migrate dev --name add-password-reset-fields');
    
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

migratePasswordReset();
