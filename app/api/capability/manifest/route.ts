import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    name: "TradeMirror AI — Mira Strategy Challenge",
    shortName: "Mira Strategy Challenge",
    description: "A Human vs AI strategy challenge capability where users answer five market scenario questions, compete against Mira, receive a Mirror Report, and open the full TradeMirror app to save their score on Mantle.",
    activationMessages: [
      "Start a TradeMirror challenge with Mira",
      "Run my Human vs AI strategy challenge",
      "Challenge me against Mira",
      "Test my market instincts"
    ],
    category: "Consumer & Viral DApps",
    chain: "Mantle Sepolia",
    capabilityType: "consumer_strategy_game",
    disclaimer: "TradeMirror AI is a simulated strategy game. It does not execute trades or provide financial advice.",
    entryUrl: "NEXT_PUBLIC_APP_URL/api/capability/start",
    resultUrlPattern: "NEXT_PUBLIC_APP_URL/result/{resultId}",
    publicId: "TO_BE_ADDED_AFTER_BAZAAR_PUBLISH",
    mantleContract: "NEXT_PUBLIC_SCORE_CONTRACT_ADDRESS"
  });
}
