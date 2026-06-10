import { Brain, LineChart, ShieldCheck, Trophy, WalletCards } from "lucide-react";
import { Footer, GlassCard, MiraAvatar, Navbar, PrimaryButton, SecondaryButton, Stat, BadgePill, Reveal } from "@/components/ui";

export default function Home() {
  const steps = [
    { title: "Read the signal", copy: "Study market and onchain clues before each round.", Icon: LineChart },
    { title: "Choose your move", copy: "Pick a strategy while Mira answers in the background.", Icon: Brain },
    { title: "Beat the agent", copy: "Reveal scores, badge, and trader personality.", Icon: Trophy }
  ];

  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="hero-shell relative min-h-[calc(100vh-73px)] overflow-hidden">
        <div className="mx-auto flex min-h-[calc(100vh-73px)] max-w-7xl items-center px-5 py-20">
          <div className="max-w-3xl">
            <h1 className="font-heading text-5xl font-bold leading-tight md:text-7xl lg:text-8xl">Can you outthink the agent?</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-mirror-steel md:text-xl">
            The Human vs AI strategy game where you answer multi-round market challenges, compete against Mira, and save your score on-chain.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryButton href="/challenge">Start Mirror Challenge</PrimaryButton>
              <SecondaryButton href="/leaderboard">View Leaderboard</SecondaryButton>
            </div>
          </div>
        </div>
      </section>

      <Reveal className="mirror-grid mx-auto max-w-7xl px-5 py-12">
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map(({ title, copy, Icon }) => (
            <GlassCard key={title} className="p-6">
              <Icon className="text-mirror-cyan" />
              <h2 className="mt-5 font-heading text-2xl font-semibold">{title}</h2>
              <p className="mt-3 text-mirror-steel">{copy}</p>
            </GlassCard>
          ))}
        </div>
      </Reveal>

      <Reveal className="five-rounds-section mx-auto flex max-w-7xl items-center px-5 py-16">
        <div className="max-w-3xl">
          <h2 className="font-heading text-4xl font-bold">Five rounds. One mirror.</h2>
          <p className="mt-4 text-mirror-steel">Each challenge tests entry timing, risk control, whale signals, yield rotation, and the final move.</p>
        </div>
      </Reveal>

      <Reveal className="mirror-grid mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-[0.8fr_1.2fr]">
        <GlassCard className="grid place-items-center p-10"><MiraAvatar size="lg" /></GlassCard>
        <div className="flex flex-col justify-center">
          <BadgePill tone="green">Meet Mira</BadgePill>
          <h2 className="mt-4 font-heading text-4xl font-bold">Your AI mirror-agent.</h2>
          <p className="mt-4 text-lg leading-8 text-mirror-steel">Mira reads the same signals you do, makes its own strategy choices, and challenges your instincts every round.</p>
          <p className="mt-6 font-heading text-xl text-mirror-green">"Interesting move. Risky, but interesting."</p>
        </div>
      </Reveal>

      <Reveal className="mirror-grid mx-auto max-w-7xl px-5 py-12">
        <GlassCard className="p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <BadgePill tone="amber">Mirror Report Preview</BadgePill>
              <h2 className="mt-4 font-heading text-4xl font-bold">A result worth sharing.</h2>
            </div>
            <PrimaryButton href="/challenge">Face Mira</PrimaryButton>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            <Stat icon={<Trophy />} label="Winner" value="Mira" />
            <Stat icon={<Brain />} label="Trader Type" value="Balanced" />
            <Stat icon={<ShieldCheck />} label="Badge" value="First" />
            <Stat icon={<WalletCards />} label="Onchain Proof" value="Mantle" />
          </div>
        </GlassCard>
      </Reveal>

      <Reveal className="instinct-ai-section mx-auto flex max-w-7xl items-center px-5 py-20">
        <h2 className="max-w-3xl font-heading text-4xl font-bold leading-tight text-mirror-white md:text-6xl">
          TradeMirror is where your instinct gets reflected against AI logic.
        </h2>
      </Reveal>

      <Reveal className="mirror-grid mx-auto max-w-7xl px-5 py-16 text-center">
        <h2 className="font-heading text-4xl font-bold">Think you can beat AI?</h2>
        <div className="mt-6 inline-flex"><PrimaryButton href="/challenge">Start Mirror Challenge</PrimaryButton></div>
      </Reveal>
      <Footer />
    </main>
  );
}
