import { PrismaClient } from '@prisma/client';
import { readFileSync } from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

async function main() {
  try {
    await setupDatabase(prisma);
    console.log('Database setup complete!');
  } catch (error) {
    console.error('Error during database setup:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

async function setupDatabase(prisma: PrismaClient) {
  const sqlFiles = [
    path.join(__dirname, './procedures/generate_unique_code.sql'),
    path.join(__dirname, './triggers/generate_code_before_insert.sql'),
    path.join(__dirname, './procedures/generate_full_name.sql'),
    path.join(
      __dirname,
      './triggers/generate_full_name_before_insert_or_update.sql',
    ),
    path.join(__dirname, './procedures/generate_transaction_price.sql'),
    path.join(
      __dirname,
      './triggers/generate_transaction_price_after_insert_or_update.sql',
    ),
  ];

  for (const filePath of sqlFiles) {
    const sql = readFileSync(filePath, 'utf-8');
    await prisma.$executeRawUnsafe(sql);
    console.log(`Executed SQL file: ${filePath}`);
  }
}

main();
