import { NextResponse } from "next/server";
import { isSupabaseConfigured } from "@jurukode/db";

export function GET() {
  return NextResponse.json({
    ok: true,
    service: "jurukode-studio-cms",
    supabaseConfigured: isSupabaseConfigured(),
  });
}
