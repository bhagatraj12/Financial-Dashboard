// lib/prisma.js
import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

// Pick correct database URL depending on env
const databaseUrl =
  process.env.NODE_ENV === 'production'
    ? process.env.DATABASE_URL
    : process.env.DIRECT_URL || process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error(
    '❌ DATABASE_URL (or DIRECT_URL) is not set. Please check your .env file.'
  );
}

// Mask password for safe logging (keep host:port and db only)
function maskDatabaseUrl(url) {
  try {
    const u = new URL(url);
    // Example: "dbhost:5432/mydb?schema=public"
    const hostPart = `${u.host}${u.pathname || ''}${u.search || ''}`;
    return hostPart;
  } catch {
    return url; // fallback if URL parsing fails
  }
}

console.log(
  `📦 Using database host/path (masked): ${maskDatabaseUrl(databaseUrl)}`
);

// Ensure Prisma instance is reused in dev (to prevent hot-reload leaks)
const globalForPrisma = globalThis;
const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log:
      process.env.NODE_ENV === 'development'
        ? ['query', 'error', 'warn', 'info']
        : ['error'],
  });

let isConnected = false;

export const ensureConnection = async () => {
  if (!isConnected) {
    try {
      await prisma.$connect();
      isConnected = true;
      console.log('✅ Prisma connected successfully');
    } catch (error) {
      // Defensive logging: handle null / string / Error objects
      try {
        if (error == null) {
          console.error('❌ Prisma connection error: <null or undefined>');
        } else if (typeof error === 'string') {
          console.error('❌ Prisma connection error (string):', error);
        } else if (error instanceof Error) {
          console.error('❌ Prisma connection error — message:', error.message);
          console.error('Error stack:', error.stack);

          // If prisma client provides meta info, print it
          if ('code' in error) console.error('Error code:', error.code);
          if ('meta' in error) console.error('Error meta:', error.meta);
        } else {
          // unknown shape
          console.error(
            '❌ Prisma connection error — object:',
            JSON.stringify(error, Object.getOwnPropertyNames(error), 2)
          );
        }
      } catch (logErr) {
        // In case JSON.stringify blows up
        console.error(
          '❌ Failed to log Prisma error safely. Raw error:',
          error
        );
      }

      // Optional: allow soft fail in dev/staging
      if (process.env.PRISMA_SOFT_FAIL === 'true') {
        console.warn(
          '⚠️ PRISMA_SOFT_FAIL=true — continuing without DB connection (temporary).'
        );
      } else {
        throw error;
      }
    }
  }
  return prisma;
};

// Store prisma on global object in non-prod to avoid multiple instances
if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

export const db = prisma;
export default prisma;
