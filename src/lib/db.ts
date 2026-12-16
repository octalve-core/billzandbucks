import 'server-only';
import { neon } from '@neondatabase/serverless';
export function databaseConfigured() { return Boolean(process.env.DATABASE_URL); }
export function db() {
  if (!process.env.DATABASE_URL) throw new Error('Database not configured');
  return neon(process.env.DATABASE_URL);
}
