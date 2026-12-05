
import { createClient } from '@supabase/supabase-js';
import { loadEnv } from 'vite';

const env = loadEnv('development', process.cwd(), '');

const supabase = createClient(
  env.VITE_SUPABASE_URL,
  env.VITE_SUPABASE_PUBLISHABLE_KEY
);

async function testConnection() {
  const { data, error } = await supabase
    .from('companies')
    .select('id, name')
    .limit(5);

  if (error) {
    console.error('Connection failed:', error.message);
    return;
  }

  console.log('Supabase connected successfully!');
  console.log('Companies received:', data);
}

testConnection();
