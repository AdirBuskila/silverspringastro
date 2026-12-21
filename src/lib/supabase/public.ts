/**
 * Supabase Public Client
 *
 * Reads public data without the visitor's cookies. Reading cookies would force every page
 * to be rebuilt on every visit instead of being served from the cache.
 */
import { createClient } from '@supabase/supabase-js';

export function createPublicClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } }
  );
}
