import { NextResponse } from "next/server";
import { answerCapabilitySession } from "@/lib/capability";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  if (!body.sessionId || !body.answerId) {
    return NextResponse.json({ error: "sessionId and answerId are required." }, { status: 400 });
  }
  const response = answerCapabilitySession(body.sessionId, body.answerId);
  if (!response) return NextResponse.json({ error: "Session not found." }, { status: 404 });
  return NextResponse.json(response);
}
