import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export const DEFAULT_SUPABASE_URL = 'https://nemdeqatzapobaithylv.supabase.co';
export const DEFAULT_SUPABASE_PUBLISHABLE_KEY =
  'sb_publishable_35qMM9C_qLvfbha4tYt_TQ_qaOZNimJ';
export const DEFAULT_TABLE_NAME = 'Landing dinámica principal';

const env =
  (import.meta as unknown as { env?: Record<string, string | undefined> }).env ??
  {};

export const SUPABASE_URL = (
  env.NEXT_PUBLIC_SUPABASE_URL ||
  env.VITE_SUPABASE_URL ||
  DEFAULT_SUPABASE_URL
).trim();

export const SUPABASE_PUBLISHABLE_KEY = (
  env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  env.VITE_SUPABASE_ANON_KEY ||
  DEFAULT_SUPABASE_PUBLISHABLE_KEY
).trim();

export const DEFAULT_LANDINGS_TABLE = (
  env.NEXT_PUBLIC_SUPABASE_LANDINGS_TABLE ||
  env.VITE_SUPABASE_LANDINGS_TABLE ||
  DEFAULT_TABLE_NAME
)
  .replace(/^"|"$/g, '')
  .trim();

export const isSupabaseConfigured = Boolean(
  SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : null;
