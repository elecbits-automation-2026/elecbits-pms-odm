import { createClient } from "@supabase/supabase-js";

// Credentials are read from Vite env vars (set them in .env.local, then
// restart the dev server). See .env.local.example for the required keys.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Supabase is not configured. Set VITE_SUPABASE_URL and " +
      "VITE_SUPABASE_ANON_KEY in .env.local (see .env.local.example), " +
      "then restart the dev server.",
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
