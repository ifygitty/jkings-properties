"use client";

import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseConfig } from "@/lib/supabase/config";

export function createSupabaseBrowserClient() {
  const { supabaseUrl, publishableKey } = getSupabaseConfig();
  return createBrowserClient(supabaseUrl, publishableKey);
}
