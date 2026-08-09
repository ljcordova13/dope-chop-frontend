import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://xzhlbpppawztbovgxjon.supabase.co';
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_AIuq94A_L1szNFLFAgSmHw_5sHbbPaG';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
