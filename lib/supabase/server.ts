import "server-only";

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getSupabaseConfig } from "@/lib/supabase/config";

export async function createSupabaseServerClient(responseHeaders: Headers) {
  const cookieStore = await cookies();
  const { supabaseUrl, publishableKey } = getSupabaseConfig();

  return createServerClient(supabaseUrl, publishableKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet, cacheHeaders) {
        cookiesToSet.forEach(({ name, value, options }) => {
          cookieStore.set(name, value, options);
        });
        Object.entries(cacheHeaders).forEach(([name, value]) => {
          responseHeaders.set(name, value);
        });
      },
    },
  });
}
