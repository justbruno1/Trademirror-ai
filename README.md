# TradeMirror AI

TradeMirror AI is a Human vs AI strategy game where users compete against an AI agent called Mira across multi-round market challenges, save their result on Mantle, and share their trader personality.

This is a simulated strategy challenge for the Consumer and Viral DApps track. It does not execute trades and does not provide financial advice.

## Features

- Premium landing page with Human vs AI mirror arena branding.
- Wallet connection through RainbowKit, wagmi, and viem.
- Mantle Sepolia chain config.
- Three challenge modes with five questions each.
- Hidden Mira decisions during gameplay.
- Mock AI fallback when `OPENAI_API_KEY` is missing.
- Deterministic scoring, strategy type, best/weakest decision, and badge logic.
- Final Mirror Report with share-to-X card.
- Solidity contract for score result hashes and player stats.
- Leaderboard and profile pages using MVP mock data.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- wagmi, viem, RainbowKit
- Solidity and Hardhat
- Mantle Sepolia

## Run Locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

The app runs without an OpenAI key. Mira will use deterministic mock fallback logic.

## Environment Variables

```env
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=
NEXT_PUBLIC_MANTLE_SEPOLIA_RPC_URL=https://rpc.sepolia.mantle.xyz
NEXT_PUBLIC_SCORE_CONTRACT_ADDRESS=
OPENAI_API_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
PRIVATE_KEY=
```

`PRIVATE_KEY` is only needed for contract deployment.

## Deploy Contract To Mantle Sepolia

1. Add a funded Mantle Sepolia deployer key to `.env.local` as `PRIVATE_KEY`.
2. Run:

```bash
npm run compile
npm run deploy:mantle
```

3. Copy the deployed contract address into:

```env
NEXT_PUBLIC_SCORE_CONTRACT_ADDRESS=0x...
```

## Deploy Frontend

Deploy the project to Vercel and add the same public environment variables. Set:

```env
NEXT_PUBLIC_APP_URL=https://your-vercel-url.vercel.app
```

## Mantle Sepolia

- Chain ID: `5003`
- Native token: `MNT`
- Default RPC: `https://rpc.sepolia.mantle.xyz`
- Explorer: `https://explorer.sepolia.mantle.xyz`

## Disclaimer

TradeMirror is a simulated strategy game. It does not execute trades or provide financial advice.
