"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount } from "wagmi";
import { BarChart3, Bot, ShieldCheck, Trophy } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Footer, GlassCard, MantleBackground, Navbar, PrimaryButton, Stat, BadgePill } from "@/components/ui";
import { loadLocalReports } from "@/lib/scoring";
import { MirrorReport } from "@/lib/types";

export default function ProfilePage() {
  const { address, isConnected } = useAccount();
  const [reports, setReports] = useState<MirrorReport[]>([]);
  const short = address ? `${address.slice(0, 6)}...${address.slice(-4)}` : "No wallet";
  const walletReports = useMemo(
    () => reports.filter((report) => report.wallet === address || (!report.wallet && Boolean(address))),
    [address, reports]
  );
  const totalRounds = walletReports.reduce((total, report) => total + report.answers.length, 0);
  const humanWins = walletReports.filter((report) => report.winner === "Human").length;
  const miraWins = walletReports.filter((report) => report.winner === "Mira").length;
  const bestReport = [...walletReports].sort((a, b) => b.humanScore - a.humanScore)[0];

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
    <main className="challenge-shell mirror-grid min-h-screen">
      <MantleBackground />
      <Navbar />
      <section className="relative z-10 mx-auto max-w-7xl px-5 py-12">
        <BadgePill tone="amber">Profile</BadgePill>
        <h1 className="mt-4 font-heading text-5xl font-bold">Your mirror profile</h1>
        <div className="mt-8">
          {!isConnected ? (
            <GlassCard className="max-w-xl p-8">
              <h2 className="font-heading text-3xl font-bold">Your mirror is blank.</h2>
              <p className="mt-3 text-mirror-steel">Connect your wallet and complete your first challenge to reveal your strategy type.</p>
              <div className="mt-6"><ConnectButton /></div>
            </GlassCard>
          ) : (
            <>
              <GlassCard className="p-6">
                <p className="text-xs uppercase tracking-[0.18em] text-mirror-steel">Wallet</p>
                <p className="mt-2 font-mono text-2xl text-mirror-cyan">{short}</p>
              </GlassCard>
              <div className="mt-5 grid gap-4 md:grid-cols-4">
                <Stat icon={<Trophy />} label="Rounds" value={String(totalRounds)} />
                <Stat icon={<ShieldCheck />} label="Human Wins" value={String(humanWins)} />
                <Stat icon={<Bot />} label="Mira Wins" value={String(miraWins)} />
                <Stat icon={<BarChart3 />} label="Best Score" value={bestReport ? `${bestReport.humanScore}/${bestReport.maxScore}` : "Blank"} />
              </div>
              <GlassCard className="mt-5 p-6">
                <h2 className="font-heading text-2xl font-semibold">Latest Mirror Reports</h2>
                {walletReports.length > 0 ? (
                  <div className="mt-5 grid gap-3">
                    {walletReports.slice(0, 5).map((report) => (
                      <div key={report.id} className="rounded-md border border-mirror-green/20 bg-mirror-black/25 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <p className="font-heading text-lg font-semibold">{report.modeName}</p>
                          <p className="font-mono text-mirror-green">{report.humanScore}/{report.maxScore}</p>
                        </div>
                        <p className="mt-2 text-sm text-mirror-steel">{report.badge} / {report.strategyType}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <>
                    <p className="mt-3 text-mirror-steel">Complete your first challenge to reveal your strategy type.</p>
                    <div className="mt-5"><PrimaryButton href="/challenge">Start Mirror Challenge</PrimaryButton></div>
                  </>
                )}
              </GlassCard>
            </>
          )}
        </div>
      </section>
      <div className="relative z-10">
        <Footer />
      </div>
    </main>
  );
}
