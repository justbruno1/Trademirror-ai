import { NextResponse } from "next/server";
import { capabilityDemoTranscript } from "@/lib/capability";

export async function GET() {
  return NextResponse.json(capabilityDemoTranscript());
}
