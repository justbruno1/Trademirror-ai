import { NextResponse } from "next/server";
import { startCapabilitySession } from "@/lib/capability";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  return NextResponse.json(startCapabilitySession(body));
}
