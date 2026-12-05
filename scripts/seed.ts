
import { createClient } from '@supabase/supabase-js';

import { COMPANIES } from '../constants/companies';
import { FOUNDERS } from '../constants/founders';
import { MARKETING_STRATEGIES } from '../constants/marketing_strategies';

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY;

if (!supabaseUrl || !supabaseSecretKey) {
  throw new Error('Supabase URL or secret key is missing from .env.local');
}

const supabase = createClient(supabaseUrl, supabaseSecretKey);

async function seedDatabase() {
  console.log('Importing companies...');

  const { error: companyError } = await supabase
    .from('companies')
    .upsert(
      COMPANIES.map((item) => ({
        id: item.id,
        name: item.name,
        data: item,
      })),
      { onConflict: 'id' }
    );

  if (companyError) throw companyError;

  console.log('Importing founders...');

  const { error: founderError } = await supabase
    .from('founders')
    .upsert(
      FOUNDERS.map((item) => ({
        id: item.id,
        name: item.name,
        data: item,
      })),
      { onConflict: 'id' }
    );

  if (founderError) throw founderError;

  console.log('Importing marketing strategies...');

  const { error: marketingError } = await supabase
    .from('marketing_strategies')
    .upsert(
      MARKETING_STRATEGIES.map((item) => ({
        id: item.id,
        name: item.title,
        data: item,
      })),
      { onConflict: 'id' }
    );

  if (marketingError) throw marketingError;

  console.log('All three datasets imported successfully!');
  console.log('Companies:', COMPANIES.length);
  console.log('Founders:', FOUNDERS.length);
  console.log('Marketing strategies:', MARKETING_STRATEGIES.length);
}

seedDatabase().catch((error) => {
  console.error('Database import failed:', error);
  process.exit(1);
});
