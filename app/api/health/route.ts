import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ ok: true, service: "artique-wear-store", timestamp: new Date().toISOString() });
}
