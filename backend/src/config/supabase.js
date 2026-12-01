import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL ? process.env.SUPABASE_URL.trim() : '';
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  ? process.env.SUPABASE_SERVICE_ROLE_KEY.trim()
  : '';

let supabase = null;
if (supabaseUrl && supabaseServiceRoleKey) {
  supabase = createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export { supabase };

export function estaSupabaseConfigurado() {
  return supabase !== null;
}

export function obtenerSupabase() {
  if (!supabase) {
    const error = new Error('Configura SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY en backend/.env.');
    error.statusCode = 503;
    throw error;
  }
  return supabase;
}
