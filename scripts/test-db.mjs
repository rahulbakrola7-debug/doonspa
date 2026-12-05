import pg from 'pg';
import 'dotenv/config';
const { Client } = pg;

const client = new Client({
  connectionString: process.env.DATABASE_URL,
});

async function main() {
  console.log('Using DATABASE_URL:', process.env.DATABASE_URL ? 'SET' : 'NOT SET');
  await client.connect();
  const result = await client.query('SELECT NOW() as time, version()');
  console.log('Connected to:', result.rows[0].time);
  console.log('PostgreSQL version:', result.rows[0].version.substring(0, 60));

  // Check tables
  const tables = await client.query(`
    SELECT table_name FROM information_schema.tables
    WHERE table_schema = 'public'
    ORDER BY table_name
  `);
  console.log('Existing tables:', tables.rows.map(r => r.table_name));

  await client.end();
}

main().catch(console.error);