# TradeMirror AI

## One-line Pitch

**The only strategy game that mirrors your instincts against AI — and saves your wins on Mantle.**

## What It Does

TradeMirror AI is a consumer strategy capability and web app where users challenge Mira in multi-round market scenarios, receive a Mirror Report, and save their score on Mantle. Users answer five simulated market strategy questions while Mira makes hidden choices in the background. The final Mirror Report compares human score vs Mira score, assigns a trader personality, awards a badge, and creates a shareable result. Scores can be saved to Mantle Sepolia as verifiable result records.

TradeMirror AI is a simulated strategy game. It does not execute trades or provide financial advice.

## Track

Consumer & Viral DApps Track — Animoca Minds / Opencheck / Animoca Brands.

## Key Features

- Human vs AI strategy challenges
- Mira AI mirror-agent
- 5-question challenge modes
- Mirror Report
- Trader personality
- Shareable result card
- Mantle score saving
- Leaderboard
- Minds/Bazaar capability-ready flow

## Mantle Integration

- Contract name: `TradeMirrorScores`
- Contract address: `NEXT_PUBLIC_SCORE_CONTRACT_ADDRESS`
- Network: Mantle Sepolia
- Explorer: `https://explorer.sepolia.mantle.xyz`

What is stored onchain:

- Result hash
- Challenge ID
- Human score
- AI score
- Win/draw status
- Player stats

## Minds/Bazaar Capability

- Capability name: `TradeMirror AI — Mira Strategy Challenge`
- Manifest path: `capability/trademirror-capability.json`
- Public ID placeholder: `TO_BE_ADDED_AFTER_BAZAAR_PUBLISH`
- Agent guide: [`capability/AGENT_GUIDE.md`](capability/AGENT_GUIDE.md)
- Build process: [`capability/BUILD_PROCESS.md`](capability/BUILD_PROCESS.md)
- Capability demo: [`capability/CAPABILITY_DEMO.md`](capability/CAPABILITY_DEMO.md)

Activation messages:

- Start a TradeMirror challenge with Mira
- Run my Human vs AI strategy challenge
- Challenge me against Mira
- Test my market instincts

API routes:

- `POST /api/capability/start`
- `POST /api/capability/answer`
- `GET /api/capability/session/[sessionId]`
- `GET /api/capability/demo`
- `GET /api/capability/manifest`

A user invokes Mira with an activation message, answers five A/B/C/D strategy questions in the channel, then receives a channel-native Mirror Report with a link back to the full TradeMirror result page.

Expected output:

- Human score
- Mira score
- Winner
- Trader type
- Badge
- Mira commentary
- Result URL

## Submission Docs

TradeMirror evolved from a single web challenge into a consumer AI strategy game and capability-ready experience. The original AI chatbot idea became Mira, a mirror-agent opponent. The result page became a Mirror Report. The web-only experience became a channel-native capability flow with Mantle result proof.

Detailed judging and capability docs live in GitHub markdown files:

- [`capability/AGENT_GUIDE.md`](capability/AGENT_GUIDE.md)
- [`capability/BUILD_PROCESS.md`](capability/BUILD_PROCESS.md)
- [`capability/CAPABILITY_DEMO.md`](capability/CAPABILITY_DEMO.md)

## Demo Flow

1. Open the live app.
2. Start a Mirror Challenge.
3. Connect wallet on Mantle Sepolia.
4. Complete or preview the five-round challenge.
5. Open the Mirror Report.
6. Save the result on Mantle.
7. Show transaction hash and Mantle Explorer link.
8. Share the Mirror Report on X.

## Tech Stack

- Next.js
- TypeScript
- Tailwind
- Framer Motion
- wagmi
- viem
- Solidity
- Hardhat
- Mantle Sepolia
- OpenAI-compatible agent route with fallback

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

The app runs without an OpenAI key. Mira will use deterministic fallback logic when `OPENAI_API_KEY` is missing.

## Environment Variables

```env
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=
NEXT_PUBLIC_MANTLE_SEPOLIA_RPC_URL=
NEXT_PUBLIC_SCORE_CONTRACT_ADDRESS=
OPENAI_API_KEY=
NEXT_PUBLIC_APP_URL=
PRIVATE_KEY=
```

`PRIVATE_KEY` is only needed for contract deployment.

## Deploy Contract To Mantle Sepolia

```bash
npm run compile
npm run deploy:mantle
```

Copy the deployed address into `NEXT_PUBLIC_SCORE_CONTRACT_ADDRESS`.

## Disclaimer

TradeMirror AI is a simulated strategy game. It does not execute trades or provide financial advice.
