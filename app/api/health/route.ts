import { getSupabaseConfig } from "@/lib/supabase/config";
import { connection } from "next/server";

export async function GET() {
  await connection();

  try {
    const { supabaseUrl, publishableKey } = getSupabaseConfig();
    const response = await fetch(new URL("/auth/v1/health", supabaseUrl), {
      headers: {
        apikey: publishableKey,
      },
      cache: "no-store",
      signal: AbortSignal.timeout(5_000),
    });

    if (!response.ok) {
      throw new Error("Supabase health check failed.");
    }

    return Response.json(
      { status: "ok", application: "running", supabase: "connected" },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    const errorType = error instanceof Error ? error.name : "UnknownError";
    console.error(
      `Supabase health check failed (${errorType}). Confirm Supabase configuration and availability.`,
    );

    return Response.json(
      { status: "error", application: "running", supabase: "disconnected" },
      {
        status: 503,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }
}
