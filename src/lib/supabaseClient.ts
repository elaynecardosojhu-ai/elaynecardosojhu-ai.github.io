import { createClient } from '@supabase/supabase-js'

// These are read at build time from Vite env vars (see .env.example).
// The Supabase anon key is safe to expose client-side by design — access
// is restricted by the row-level security policies on the `visits` table,
// not by keeping this key secret.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

// If the env vars aren't set (e.g. local dev without a .env.local file),
// the visitor counter simply won't render instead of crashing the app.
export const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null
