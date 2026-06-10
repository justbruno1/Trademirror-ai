"use client";

import { useAccount } from "wagmi";
import { useEffect, useMemo, useState } from "react";
import { Footer, GlassCard, Navbar, BadgePill, PrimaryButton } from "@/components/ui";
import { loadLocalReports } from "@/lib/scoring";
import { MirrorReport } from "@/lib/types";

type LeaderboardRow = {
  wallet: string;
  score: number;
  maxScore: number;
  wins: number;
  rounds: number;
  badge: string;
  type: string;
};

function shortWallet(wallet: string) {
  return wallet.startsWith("0x") && wallet.length > 10 ? `${wallet.slice(0, 6)}...${wallet.slice(-4)}` : wallet;
}

export default function LeaderboardPage() {
  const { address } = useAccount();
  const [reports, setReports] = useState<MirrorReport[]>([]);
  const rows = useMemo(() => {
    const grouped = new Map<string, MirrorReport[]>();

    for (const report of reports) {
      const wallet = report.wallet ?? address;
      if (!wallet) continue;
      grouped.set(wallet, [...(grouped.get(wallet) ?? []), report]);
    }

    return Array.from(grouped.entries())
      .map(([wallet, walletReports]) => {
        const bestReport = [...walletReports].sort((a, b) => b.humanScore - a.humanScore)[0];
        return {
          wallet,
          score: bestReport.humanScore,
          maxScore: bestReport.maxScore,
          wins: walletReports.filter((report) => report.winner === "Human").length,
          rounds: walletReports.reduce((total, report) => total + report.answers.length, 0),
          badge: bestReport.badge,
          type: bestReport.strategyType
        };
      })
      .sort((a, b) => b.score - a.score || b.wins - a.wins || b.rounds - a.rounds);
  }, [address, reports]);

  useEffect(() => {
    function refreshReports() {
      setReports(loadLocalReports());
    }

    refreshReports();
    window.addEventListener("focus", refreshReports);
    window.addEventListener("storage", refreshReports);
    const timer = window.setInterval(refreshReports, 1500);

    return () => {
      window.removeEventListener("focus", refreshReports);
      window.removeEventListener("storage", refreshReports);
      window.clearInterval(timer);
    };
  }, []);

  return (
    <main className="mirror-grid min-h-screen">
      <Navbar />
      <section className="mx-auto max-w-7xl px-5 py-12">
        <BadgePill tone="green">Leaderboard</BadgePill>
        <h1 className="mt-4 font-heading text-5xl font-bold">Who broke the mirror?</h1>
        <GlassCard className="mt-8 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead className="border-b border-mirror-border text-xs uppercase tracking-[0.18em] text-mirror-steel">
                <tr>
                  {["Rank", "Wallet", "Best Score", "Human Wins", "Rounds Played", "Badge", "Strategy Type"].map((head) => (
                    <th key={head} className="p-4">{head}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.length > 0 ? (
                  rows.map((row, index) => (
                    <tr key={row.wallet} className="border-b border-mirror-border/70">
                      <td className="p-4 font-mono">#{index + 1}</td>
                      <td className="p-4 font-mono text-mirror-cyan">{shortWallet(row.wallet)}</td>
                      <td className="p-4 font-mono text-mirror-green">{row.score}/{row.maxScore}</td>
                      <td className="p-4">{row.wins}</td>
                      <td className="p-4">{row.rounds}</td>
                      <td className="p-4">{row.badge}</td>
                      <td className="p-4">{row.type}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-mirror-steel">No completed challenge results yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </GlassCard>
        <div className="mt-8"><PrimaryButton href="/challenge">Challenge Mira</PrimaryButton></div>
      </section>
      <Footer />
    </main>
  );
}
