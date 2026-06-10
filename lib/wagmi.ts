"use client";

import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { Chain } from "viem";

export const mantleSepolia = {
  id: 5003,
  name: "Mantle Sepolia",
  nativeCurrency: { decimals: 18, name: "MNT", symbol: "MNT" },
  rpcUrls: {
    default: { http: [process.env.NEXT_PUBLIC_MANTLE_SEPOLIA_RPC_URL || "https://rpc.sepolia.mantle.xyz"] }
  },
  blockExplorers: {
    default: { name: "Mantle Explorer", url: "https://explorer.sepolia.mantle.xyz" }
  },
  testnet: true
} as const satisfies Chain;

export const wagmiConfig = getDefaultConfig({
  appName: "TradeMirror AI",
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "demo",
  chains: [mantleSepolia],
  ssr: true
});
