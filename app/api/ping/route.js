import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  await supabase.from("churches").select("id").limit(1);
  return NextResponse.json({ ok: true, ts: new Date().toISOString() });
}
