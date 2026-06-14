import type { Metadata } from "next";
import { Inter, Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: "TradeMirror AI — Can you outthink the agent?",
  description: "A Human vs AI strategy game where users challenge Mira, generate Mirror Reports, and save scores on Mantle.",
  openGraph: {
    title: "TradeMirror AI — Can you outthink the agent?",
    description: "A Human vs AI strategy game where users challenge Mira, generate Mirror Reports, and save scores on Mantle.",
    images: ["/hero-trading-desk.png"]
  },
  twitter: {
    card: "summary_large_image",
    title: "TradeMirror AI — Can you outthink the agent?",
    description: "A Human vs AI strategy game where users challenge Mira, generate Mirror Reports, and save scores on Mantle.",
    images: ["/hero-trading-desk.png"]
  },
  icons: {
    icon: "/mirror-logo.svg",
    shortcut: "/mirror-logo.svg"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${space.variable} ${mono.variable}`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
