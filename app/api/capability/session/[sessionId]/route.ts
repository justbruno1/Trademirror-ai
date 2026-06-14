import { NextResponse } from "next/server";
import { getCapabilitySession } from "@/lib/capability";

export async function GET(_: Request, { params }: { params: Promise<{ sessionId: string }> }) {
  const { sessionId } = await params;
  const session = getCapabilitySession(sessionId);
  if (!session) return NextResponse.json({ error: "Session not found." }, { status: 404 });
  return NextResponse.json(session);
}
