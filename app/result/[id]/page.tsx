"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Footer, GlassCard, Navbar, PrimaryButton } from "@/components/ui";
import { MirrorReport } from "@/components/MirrorReport";
import { buildMirrorReport, loadLocalReport } from "@/lib/scoring";
import { challengeModes } from "@/lib/challenges";
import { MirrorReport as Report } from "@/lib/types";

function buildCapabilityFallback(id: string): Report {
  const mode = challengeModes[0];
  const answers = mode.questions.map((question, index) => {
    const humanChoiceId = question.options[Math.min(index % question.options.length, question.options.length - 1)].id;
    const miraOption = [...question.options].sort((a, b) => b.score - a.score)[0];
    return {
      questionId: question.id,
      humanChoiceId,
      miraChoice: {
        choiceId: miraOption.id,
        confidence: 88,
        riskLevel: miraOption.risk,
        reason: `Mira chose ${miraOption.label} because it had the strongest simulated score profile.`
      }
    };
  });
  const report = buildMirrorReport(mode, answers);
  return { ...report, id, source: "capability", createdAt: Date.now() };
}

export default function ResultPage() {
  const params = useParams<{ id: string }>();
  const [report, setReport] = useState<Report | null>(null);

  useEffect(() => {
    const stored = loadLocalReport(params.id);
    setReport(stored || (params.id.startsWith("result_") || params.id.includes("demo") ? buildCapabilityFallback(params.id) : null));
  }, [params.id]);

  return (
    <main className="mirror-grid min-h-screen">
      <Navbar />
      <section className="mx-auto max-w-7xl px-5 py-10">
        {report ? (
          <MirrorReport report={report} />
        ) : (
          <GlassCard className="mx-auto max-w-xl p-8 text-center">
            <h1 className="font-heading text-4xl font-bold">No report found</h1>
            <p className="mt-3 text-mirror-steel">Complete a challenge to reveal your mirror.</p>
            <div className="mt-6"><PrimaryButton href="/challenge">Start Mirror Challenge</PrimaryButton></div>
          </GlassCard>
        )}
      </section>
      <Footer />
    </main>
  );
}
