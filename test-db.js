const { Client } = require('pg');

async function testConnection(url) {
  const client = new Client({ connectionString: url });
  try {
    console.log('Testing connection to:', url.replace(/:[^:@]+@/, ':***@'));
    await client.connect();
    console.log('✅ Connection successful!');
    const res = await client.query('SELECT NOW()');
    console.log('Time:', res.rows[0].now);
    await client.end();
  } catch (err) {
    console.error('❌ Connection failed:', err.message);
  }
}

async function main() {
  const url6543 = 'postgresql://postgres.bcbnygvcjirhucvkolim:menuzin1958menuzin@aws-1-ap-northeast-2.pooler.supabase.com:6543/postgres?pgbouncer=true';
  const url5432 = 'postgresql://postgres.bcbnygvcjirhucvkolim:menuzin1958menuzin@aws-1-ap-northeast-2.pooler.supabase.com:5432/postgres';
  const url5432PgBouncer = 'postgresql://postgres.bcbnygvcjirhucvkolim:menuzin1958menuzin@aws-1-ap-northeast-2.pooler.supabase.com:5432/postgres?pgbouncer=true';
  
  await testConnection(url6543);
  await testConnection(url5432);
  await testConnection(url5432PgBouncer);
}

main();
