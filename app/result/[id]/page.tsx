"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Footer, GlassCard, Navbar, PrimaryButton } from "@/components/ui";
import { MirrorReport } from "@/components/MirrorReport";
import { loadLocalReport } from "@/lib/scoring";
import { MirrorReport as Report } from "@/lib/types";

export default function ResultPage() {
  const params = useParams<{ id: string }>();
  const [report, setReport] = useState<Report | null>(null);

  useEffect(() => {
    setReport(loadLocalReport(params.id));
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
