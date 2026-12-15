// Server-only: uses the secret key. Importing this from a client component fails the build.
import "server-only";
import { createClient } from "@supabase/supabase-js";

export function getSupabase() {
  if (typeof window !== "undefined") {
    throw new Error("getSupabase must only be called in server code");
  }
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    throw new Error("SUPABASE_URL and SUPABASE_SECRET_KEY must be set");
  }
  return createClient(url, key, { auth: { persistSession: false } });
}
