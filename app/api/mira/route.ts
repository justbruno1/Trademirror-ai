import { NextResponse } from "next/server";
import { fallbackMiraChoice } from "@/lib/scoring";

export async function POST(request: Request) {
  const body = await request.json();
  const options = body.availableOptions ?? [];
  const fallback = fallbackMiraChoice(options);

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(fallback);
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content:
              "You are Mira, the AI mirror-agent inside TradeMirror AI. This is a simulated Human vs AI strategy game, not financial advice. Choose exactly one option from available options. Return JSON only with choiceId, confidence, riskLevel, and reason. Do not promise profit."
          },
          { role: "user", content: JSON.stringify(body) }
        ]
      })
    });

    if (!response.ok) return NextResponse.json(fallback);
    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    return NextResponse.json(content ? JSON.parse(content) : fallback);
  } catch {
    return NextResponse.json(fallback);
  }
}
