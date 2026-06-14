"use client";

import Link from "next/link";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Bot, Github, ShieldCheck, Trophy, WalletCards } from "lucide-react";

export function GlassCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`glass rounded-lg ${className}`}>{children}</div>;
}

export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function MantleBackground() {
  const particles = Array.from({ length: 18 }, (_, index) => ({
    left: `${6 + index * 5.1}%`,
    top: `${8 + ((index * 37) % 74)}%`,
    delay: `${index * -0.32}s`
  }));

  return (
    <div className="mantle-scene" aria-hidden="true">
      <div className="mantle-halo" />
      <div className="mantle-mark-3d">
        <div className="mantle-face mantle-face-front">
          <svg viewBox="0 0 420 420" role="img">
            <path d="M210 48 346 184 210 320 74 184 210 48Z" />
            <path d="M210 102 292 184 210 266 128 184 210 102Z" />
          </svg>
        </div>
        <div className="mantle-face mantle-face-back">
          <svg viewBox="0 0 420 420" role="img">
            <path d="M210 48 346 184 210 320 74 184 210 48Z" />
            <path d="M210 102 292 184 210 266 128 184 210 102Z" />
          </svg>
        </div>
        {Array.from({ length: 18 }).map((_, index) => (
          <span key={index} className="mantle-rib" style={{ "--rib": index } as React.CSSProperties} />
        ))}
      </div>
      <div className="mantle-particles">
        {particles.map((dot, index) => (
          <span key={index} style={{ left: dot.left, top: dot.top, animationDelay: dot.delay }} />
        ))}
      </div>
    </div>
  );
}

export function PrimaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2 rounded-md bg-mirror-green px-5 py-3 font-heading text-sm font-semibold text-mirror-black shadow-glow transition hover:translate-y-[-1px]">
      {children}
      <ArrowRight size={17} />
    </Link>
  );
}

export function SecondaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2 rounded-md border border-mirror-border px-5 py-3 font-heading text-sm font-semibold text-mirror-white transition hover:border-mirror-cyan hover:text-mirror-cyan">
      {children}
    </Link>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-mirror-border/70 bg-mirror-black/78 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-3 font-heading text-lg font-bold">
          <img src="/mirror-logo.svg" alt="Mirror logo" className="size-10 rounded-md bg-white object-contain p-1" />
          TradeMirror AI
        </Link>
        <div className="hidden items-center gap-6 text-sm text-mirror-steel md:flex">
          <Link href="/challenge" className="hover:text-mirror-white">Challenge</Link>
          <Link href="/profile" className="hover:text-mirror-white">Profile</Link>
        </div>
        <ConnectButton showBalance={false} />
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-mirror-border/70 px-5 py-6 text-xs text-mirror-steel">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p>TradeMirror AI is a simulated strategy game. It does not execute trades or provide financial advice.</p>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <a href="https://github.com/justbruno1/Trademirror-ai" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-mirror-white">
            <Github size={15} />
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}

export function MiraAvatar({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const classes = size === "lg" ? "h-52 w-44" : size === "sm" ? "h-20 w-16" : "h-32 w-28";
  return (
    <motion.div
      animate={{ rotate: [-2, 2, -2], rotateY: [-10, 10, -10], y: [0, -8, 0] }}
      transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
      className={`${classes} mira-robot relative grid place-items-center`}
    >
      <div className="mira-robot-glow" />
      <svg viewBox="0 0 180 220" aria-label="Mira robot" role="img">
        <defs>
          <linearGradient id="miraShell" x1="28" y1="14" x2="142" y2="210" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" />
            <stop offset="0.46" stopColor="#DDF5FF" />
            <stop offset="1" stopColor="#6FD8FF" />
          </linearGradient>
          <linearGradient id="miraBlue" x1="4" y1="58" x2="176" y2="172" gradientUnits="userSpaceOnUse">
            <stop stopColor="#60D9FF" />
            <stop offset="0.5" stopColor="#126CFF" />
            <stop offset="1" stopColor="#071B8F" />
          </linearGradient>
          <linearGradient id="miraScreen" x1="48" y1="52" x2="132" y2="130" gradientUnits="userSpaceOnUse">
            <stop stopColor="#061A2B" />
            <stop offset="1" stopColor="#020814" />
          </linearGradient>
        </defs>
        <path className="mira-antenna" d="M90 30V10" />
        <circle className="mira-antenna-dot" cx="90" cy="8" r="8" />
        <path className="mira-ear left" d="M28 72C12 78 5 95 7 116C9 137 18 151 34 154L43 116L28 72Z" />
        <path className="mira-ear right" d="M152 72C168 78 175 95 173 116C171 137 162 151 146 154L137 116L152 72Z" />
        <path className="mira-head" d="M38 48C48 27 68 20 90 20C112 20 132 27 142 48C151 67 152 97 144 119C136 141 119 151 90 151C61 151 44 141 36 119C28 97 29 67 38 48Z" />
        <rect className="mira-screen" x="38" y="57" width="104" height="82" rx="25" />
        <path className="mira-face-grid" d="M64 88H116M64 102H116M76 74V124M90 74V124M104 74V124" />
        <rect className="mira-eye left" x="59" y="83" width="17" height="45" rx="8" />
        <rect className="mira-eye right" x="104" y="83" width="17" height="45" rx="8" />
        <path className="mira-arm left" d="M36 152C20 158 13 173 18 187C23 202 38 204 49 192C57 183 58 166 52 157C49 153 43 151 36 152Z" />
        <path className="mira-arm right" d="M144 152C160 158 167 173 162 187C157 202 142 204 131 192C123 183 122 166 128 157C131 153 137 151 144 152Z" />
        <path className="mira-body" d="M54 142C63 135 77 132 90 132C103 132 117 135 126 142C137 151 142 173 134 192C126 211 111 218 90 218C69 218 54 211 46 192C38 173 43 151 54 142Z" />
        <rect className="mira-chest" x="61" y="159" width="58" height="43" rx="16" />
        <path className="mira-core" d="M90 166L108 176V196L90 206L72 196V176L90 166Z" />
      </svg>
    </motion.div>
  );
}

export function MirrorDivider() {
  return <div className="mirror-line h-full w-px min-h-32" />;
}

export function BadgePill({ children, tone = "green" }: { children: React.ReactNode; tone?: "green" | "amber" | "cyan" | "coral" }) {
  const map = {
    green: "border-mirror-green/35 bg-mirror-green/10 text-mirror-green",
    amber: "border-mirror-amber/35 bg-mirror-amber/10 text-mirror-amber",
    cyan: "border-mirror-cyan/35 bg-mirror-cyan/10 text-mirror-cyan",
    coral: "border-mirror-coral/35 bg-mirror-coral/10 text-mirror-coral"
  };
  return <span className={`inline-flex rounded-full border px-3 py-1 font-mono text-xs ${map[tone]}`}>{children}</span>;
}

export function Stat({ icon, label, value }: { icon?: React.ReactNode; label: string; value: string }) {
  return (
    <GlassCard className="p-4">
      <div className="mb-3 text-mirror-steel">{icon}</div>
      <p className="text-xs uppercase tracking-[0.18em] text-mirror-steel">{label}</p>
      <p className="mt-2 font-mono text-2xl font-semibold text-mirror-white">{value}</p>
    </GlassCard>
  );
}

export const icons = { BarChart3, Bot, ShieldCheck, Trophy, WalletCards };
