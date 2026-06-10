"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount } from "wagmi";
import { motion } from "framer-motion";
import { GlassCard, MantleBackground, MiraAvatar, Navbar, BadgePill } from "@/components/ui";
import { challengeModes } from "@/lib/challenges";
import { buildMirrorReport, fallbackMiraChoice, saveLocalReport } from "@/lib/scoring";
import { ChallengeMode, RoundAnswer } from "@/lib/types";

export default function ChallengePage() {
  const { isConnected, address } = useAccount();
  const router = useRouter();
  const [mode, setMode] = useState<ChallengeMode | null>(null);
  const [round, setRound] = useState(0);
  const [answers, setAnswers] = useState<RoundAnswer[]>([]);
  const [loading, setLoading] = useState(false);
  const question = mode?.questions[round];

  async function choose(optionId: string) {
    if (!mode || !question) return;
    const fallback = fallbackMiraChoice(question.options);
    let miraChoice = fallback;
    try {
      const response = await fetch("/api/mira", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ modeId: mode.id, questionId: question.id, question: question.scenario, signals: question.signals, availableOptions: question.options })
      });
      if (response.ok) miraChoice = await response.json();
    } catch {
      miraChoice = fallback;
    }

    const nextAnswers = [...answers, { questionId: question.id, humanChoiceId: optionId, miraChoice }];
    setAnswers(nextAnswers);

    if (round < mode.questions.length - 1) {
      setRound(round + 1);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const report = buildMirrorReport(mode, nextAnswers, address);
      saveLocalReport(report);
      router.push(`/result/${report.id}`);
    }, 1300);
  }

  return (
    <main className="challenge-shell mirror-grid min-h-screen">
      <MantleBackground />
      <Navbar />
      <section className="relative z-10 mx-auto max-w-6xl px-5 py-10">
        {!isConnected ? (
          <GlassCard className="mx-auto max-w-xl p-8 text-center">
            <MiraAvatar size="lg" />
            <h1 className="mt-5 font-heading text-4xl font-bold">Connect to face Mira</h1>
            <p className="mt-3 text-mirror-steel">Your wallet anchors the result and unlocks Mantle save flow after the report.</p>
            <div className="mt-6 flex justify-center"><ConnectButton /></div>
          </GlassCard>
        ) : !mode ? (
          <>
            <div className="mb-8">
              <BadgePill tone="cyan">Choose challenge mode</BadgePill>
              <h1 className="mt-4 font-heading text-5xl font-bold">Pick your mirror.</h1>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {challengeModes.map((item) => (
                <button key={item.id} onClick={() => setMode(item)} className="glass rounded-lg p-6 text-left transition hover:-translate-y-1 hover:border-mirror-green">
                  <BadgePill tone={item.difficulty === "Easy" ? "green" : item.difficulty === "Medium" ? "amber" : "coral"}>{item.difficulty}</BadgePill>
                  <h2 className="mt-5 font-heading text-2xl font-semibold">{item.name}</h2>
                  <p className="mt-3 text-mirror-steel">{item.description}</p>
                  <p className="mt-6 font-heading text-mirror-cyan">5 rounds</p>
                </button>
              ))}
            </div>
          </>
        ) : loading ? (
          <GlassCard className="mx-auto max-w-2xl p-10 text-center">
            <MiraAvatar size="lg" />
            <h1 className="mt-6 font-heading text-4xl font-bold">Mira is generating your Mirror Report...</h1>
            <p className="mt-4 text-mirror-steel">Comparing instinct against logic.</p>
          </GlassCard>
        ) : question ? (
          <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
            <GlassCard className="p-6">
              <BadgePill tone="green">Mira is mirroring your strategy</BadgePill>
              <MiraAvatar size="lg" />
              <p className="mt-5 text-mirror-steel">AI answers stay hidden until the final report. Suspense is part of the arena.</p>
              <div className="mt-8 h-2 overflow-hidden rounded-full bg-mirror-border">
                <div className="h-full rounded-full bg-mirror-green" style={{ width: `${((round + 1) / 5) * 100}%` }} />
              </div>
              <p className="mt-3 font-mono text-sm text-mirror-steel">Question {round + 1}/5</p>
            </GlassCard>
            <GlassCard className="p-6 md:p-8">
              <p className="font-mono text-sm text-mirror-cyan">{mode.name}</p>
              <h1 className="mt-2 font-heading text-4xl font-bold">{question.title}</h1>
              <p className="mt-4 text-lg leading-8 text-mirror-steel">{question.scenario}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {question.signals.map((signal) => (
                  <BadgePill key={signal.label} tone={signal.tone === "positive" ? "green" : signal.tone === "negative" ? "coral" : "cyan"}>{signal.label}: {signal.value}</BadgePill>
                ))}
              </div>
              <div className="mt-8 grid gap-3">
                {question.options.map((option) => (
                  <motion.button whileHover={{ scale: 1.01 }} key={option.id} onClick={() => choose(option.id)} className="rounded-md border border-mirror-green/20 bg-mirror-green/[0.045] p-4 text-left backdrop-blur-sm transition hover:border-mirror-green/70 hover:bg-mirror-green/10">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-heading text-lg font-semibold">{option.label}</span>
                    </div>
                    <p className="mt-2 text-sm text-mirror-steel">{option.risk} risk / {option.tag.replace("_", " ")}</p>
                  </motion.button>
                ))}
              </div>
            </GlassCard>
          </div>
        ) : null}
      </section>
    </main>
  );
}
