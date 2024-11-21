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
    path.join(__dirname, './procedures/generate-unique-code.sql'),
    path.join(__dirname, './triggers/generate-code-before-insert.sql'),
  ];

  for (const filePath of sqlFiles) {
    const sql = readFileSync(filePath, 'utf-8');
    await prisma.$executeRawUnsafe(sql);
    console.log(`Executed SQL file: ${filePath}`);
  }
}

main();
