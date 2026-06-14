"use client";

import { useAccount, useChainId, useWaitForTransactionReceipt, useWriteContract } from "wagmi";
import { encodePacked, keccak256, stringToBytes } from "viem";
import { motion } from "framer-motion";
import { Download, ExternalLink, Sparkles, Twitter } from "lucide-react";
import { SCORE_CONTRACT_ABI } from "@/lib/contract";
import { mantleSepolia } from "@/lib/wagmi";
import { challengeModes } from "@/lib/challenges";
import { MirrorReport as Report } from "@/lib/types";
import { BadgePill, GlassCard, MiraAvatar, PrimaryButton, SecondaryButton } from "./ui";

function short(address?: string) {
  return address ? `${address.slice(0, 6)}...${address.slice(-4)}` : "0xMirror";
}

function escapeXml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&apos;"
    };
    return entities[character];
  });
}

function buildCardPayload(report: Report, address?: string) {
  return {
    app: "TradeMirror AI",
    wallet: short(address || report.wallet),
    modeName: report.modeName,
    humanScore: report.humanScore,
    aiScore: report.aiScore,
    scoreDiff: report.scoreDiff,
    winner: report.winner,
    strategyType: report.strategyType,
    badge: report.badge,
    commentary: report.commentary,
    createdAt: report.createdAt
  };
}

function buildCardSvg(report: Report, address?: string) {
  const card = buildCardPayload(report, address);
  const winnerTone = report.winner === "Human" ? "#3CF09A" : report.winner === "Mira" ? "#FF6B6B" : "#5FE5FF";
  const resultLabel = report.winner === "Draw" ? "Perfect mirror" : `${report.winner} wins`;

  return `
    <svg width="1200" height="675" viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="120" y1="44" x2="1050" y2="640" gradientUnits="userSpaceOnUse">
          <stop stop-color="#03120F"/>
          <stop offset="0.52" stop-color="#051C16"/>
          <stop offset="1" stop-color="#03070A"/>
        </linearGradient>
        <radialGradient id="glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(310 230) rotate(38) scale(520 360)">
          <stop stop-color="#16F08A" stop-opacity="0.28"/>
          <stop offset="1" stop-color="#16F08A" stop-opacity="0"/>
        </radialGradient>
        <filter id="softShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="22" stdDeviation="28" flood-color="#000000" flood-opacity="0.45"/>
        </filter>
      </defs>
      <rect width="1200" height="675" rx="34" fill="#02070A"/>
      <rect x="18" y="18" width="1164" height="639" rx="28" fill="url(#bg)" stroke="#0F8F61" stroke-opacity="0.55" stroke-width="2"/>
      <rect x="18" y="18" width="1164" height="639" rx="28" fill="url(#glow)"/>
      <g opacity="0.18">
        ${Array.from({ length: 13 }, (_, index) => `<path d="M0 ${96 + index * 48.5}H1200" stroke="#B8FFE0" stroke-width="1"/>`).join("")}
        ${Array.from({ length: 18 }, (_, index) => `<path d="M${56 + index * 64} 0V675" stroke="#B8FFE0" stroke-width="1"/>`).join("")}
      </g>
      <g filter="url(#softShadow)">
        <rect x="72" y="72" width="1056" height="531" rx="24" fill="#02080B" fill-opacity="0.78" stroke="#1C3D45"/>
      </g>
      <text x="104" y="128" fill="#F4FBFF" font-family="Inter, Arial, sans-serif" font-size="34" font-weight="800">TradeMirror AI</text>
      <rect x="920" y="93" width="172" height="44" rx="22" fill="#082D39" stroke="#35D7FF" stroke-opacity="0.72"/>
      <text x="946" y="122" fill="#5FE5FF" font-family="Consolas, monospace" font-size="18" font-weight="700">${escapeXml(card.wallet)}</text>
      <rect x="104" y="166" width="176" height="44" rx="22" fill="${winnerTone}" fill-opacity="0.12" stroke="${winnerTone}" stroke-opacity="0.65"/>
      <text x="127" y="194" fill="${winnerTone}" font-family="Consolas, monospace" font-size="18" font-weight="700">${escapeXml(resultLabel)}</text>
      <text x="104" y="274" fill="#F4FBFF" font-family="Inter, Arial, sans-serif" font-size="68" font-weight="900">Mirror Report Generated</text>
      <text x="104" y="329" fill="#9BA8B8" font-family="Inter, Arial, sans-serif" font-size="26" font-weight="500">${escapeXml(card.commentary.slice(0, 88))}</text>
      <rect x="104" y="382" width="260" height="112" rx="14" fill="#041015" stroke="#203A44"/>
      <text x="132" y="422" fill="#9BA8B8" font-family="Consolas, monospace" font-size="18" letter-spacing="6">HUMAN</text>
      <text x="132" y="468" fill="#FFB454" font-family="Consolas, monospace" font-size="48" font-weight="800">${card.humanScore}</text>
      <text x="228" y="467" fill="#9BA8B8" font-family="Consolas, monospace" font-size="24" font-weight="800">/500</text>
      <rect x="392" y="382" width="260" height="112" rx="14" fill="#041015" stroke="#203A44"/>
      <text x="420" y="422" fill="#9BA8B8" font-family="Consolas, monospace" font-size="18" letter-spacing="6">MIRA</text>
      <text x="420" y="468" fill="#3CF09A" font-family="Consolas, monospace" font-size="48" font-weight="800">${card.aiScore}</text>
      <text x="516" y="467" fill="#9BA8B8" font-family="Consolas, monospace" font-size="24" font-weight="800">/500</text>
      <rect x="680" y="382" width="260" height="112" rx="14" fill="#041015" stroke="#203A44"/>
      <text x="708" y="422" fill="#9BA8B8" font-family="Consolas, monospace" font-size="18" letter-spacing="6">DIFF</text>
      <text x="708" y="468" fill="#5FE5FF" font-family="Consolas, monospace" font-size="48" font-weight="800">${card.scoreDiff}</text>
      <text x="784" y="467" fill="#9BA8B8" font-family="Consolas, monospace" font-size="24" font-weight="800">/500</text>
      <text x="104" y="552" fill="#F4FBFF" font-family="Inter, Arial, sans-serif" font-size="34" font-weight="850">${escapeXml(card.strategyType)}</text>
      <text x="104" y="586" fill="#9BA8B8" font-family="Inter, Arial, sans-serif" font-size="24" font-weight="600">${escapeXml(card.badge)}</text>
      <text x="780" y="562" fill="#5FE5FF" font-family="Inter, Arial, sans-serif" font-size="24" font-weight="800">Can you outthink the agent?</text>
    </svg>
  `;
}

async function buildCardPng(report: Report, address?: string) {
  const svg = buildCardSvg(report, address);
  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const image = new Image();
  image.decoding = "async";
  image.src = url;
  await new Promise<void>((resolve, reject) => {
    image.onload = () => resolve();
    image.onerror = () => reject(new Error("Could not render card image."));
  });

  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 675;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not create card image.");
  context.drawImage(image, 0, 0);
  URL.revokeObjectURL(url);

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((png) => {
      if (png) resolve(png);
      else reject(new Error("Could not export card image."));
    }, "image/png");
  });
}

export function MirrorReport({ report }: { report: Report }) {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const { data: transactionHash, writeContract, isPending, error } = useWriteContract();
  const { isSuccess } = useWaitForTransactionReceipt({ hash: transactionHash });
  const mode = challengeModes.find((item) => item.id === report.modeId);
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const contractAddress = process.env.NEXT_PUBLIC_SCORE_CONTRACT_ADDRESS;
  const resultHash = keccak256(stringToBytes(JSON.stringify(buildCardPayload(report, address))));
  const shareCaption = `I challenged Mira on TradeMirror AI and scored ${report.humanScore}/500.\n\nMy trader type: ${report.strategyType}.\n\nCan you outthink the agent? ${appUrl}`;
  const shareText = encodeURIComponent(shareCaption);
  const canSave = isConnected && chainId === mantleSepolia.id && Boolean(contractAddress);
  const explorerBase = mantleSepolia.blockExplorers.default.url;

  function saveOnMantle() {
    if (!canSave) return;
    writeContract({
      abi: SCORE_CONTRACT_ABI,
      address: contractAddress as `0x${string}`,
      functionName: "submitResult",
      args: [keccak256(encodePacked(["string"], [report.modeId])), resultHash, BigInt(report.humanScore), BigInt(report.aiScore)]
    });
  }

  async function downloadCard() {
    const png = await buildCardPng(report, address);
    const url = URL.createObjectURL(png);
    const link = document.createElement("a");
    link.href = url;
    link.download = `trademirror-${report.id}.png`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <GlassCard className="p-6 md:p-8">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <BadgePill tone={report.winner === "Human" ? "green" : report.winner === "Mira" ? "coral" : "cyan"}>{report.winner === "Draw" ? "Perfect mirror" : `${report.winner} wins`}</BadgePill>
              {report.source === "capability" && <span className="ml-2"><BadgePill tone="cyan">Generated by Mira Strategy Challenge</BadgePill></span>}
              <h1 className="mt-4 font-heading text-4xl font-bold md:text-5xl">Mirror Report Generated</h1>
              <p className="mt-3 max-w-2xl text-mirror-steel">{report.commentary}</p>
              <p className="mt-3 max-w-2xl text-mirror-green">This result can be saved on Mantle as a verifiable score record.</p>
            </div>
            <MiraAvatar size="lg" />
          </motion.div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <Score label="Human Score" value={report.humanScore} tone="text-mirror-amber" />
            <Score label="Mira Score" value={report.aiScore} tone="text-mirror-green" />
            <Score label="Difference" value={report.scoreDiff} tone="text-mirror-cyan" />
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Info label="Your Strategy Type" value={report.strategyType} />
            <Info label="Winner" value={report.winner} />
            <Info label="Badge Earned" value={report.badge} />
            <Info label="Best Decision" value={report.bestDecision} />
            <Info label="Weakest Decision" value={report.weakestDecision} />
            <Info label="Mira Commentary" value={report.commentary} />
          </div>
        </GlassCard>

        <aside className="space-y-5">
          <GlassCard className="p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-mirror-steel">Share card</p>
            <div className="mt-5 rounded-lg border border-mirror-border bg-mirror-black p-5">
              <div className="flex items-center justify-between">
                <p className="font-heading text-xl font-bold">TradeMirror AI</p>
                <BadgePill tone="cyan">{short(address)}</BadgePill>
              </div>
              <div className="my-6 grid grid-cols-2 gap-3">
                <Score label="Human" value={report.humanScore} tone="text-mirror-amber" />
                <Score label="Mira" value={report.aiScore} tone="text-mirror-green" />
              </div>
              <p className="font-heading text-2xl font-semibold">{report.strategyType}</p>
              <p className="mt-1 text-mirror-steel">{report.badge}</p>
              <p className="mt-6 text-sm text-mirror-cyan">Can you outthink the agent?</p>
            </div>
          </GlassCard>

          <GlassCard className="space-y-3 p-6">
            <div className="rounded-md border border-mirror-border bg-mirror-black/30 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-mirror-steel">Mantle proof</p>
              <p className="mt-3 break-all font-mono text-xs text-mirror-cyan">Result hash: {resultHash}</p>
              <p className="mt-2 break-all font-mono text-xs text-mirror-steel">Contract: {contractAddress || "NEXT_PUBLIC_SCORE_CONTRACT_ADDRESS"}</p>
              {transactionHash && <p className="mt-2 break-all font-mono text-xs text-mirror-green">Tx: {transactionHash}</p>}
              {isSuccess && <a href={`${explorerBase}/tx/${transactionHash}`} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm text-mirror-green hover:text-mirror-white">View on Mantle Explorer <ExternalLink size={15} /></a>}
            </div>
            <button onClick={saveOnMantle} disabled={!canSave || isPending} className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-mirror-green px-5 py-3 font-heading font-semibold text-mirror-black disabled:cursor-not-allowed disabled:opacity-50">
              <Sparkles size={18} />
              {isPending ? "Saving..." : "Save Result on Mantle"}
            </button>
            {!isConnected && <p className="text-sm text-mirror-steel">Connect wallet to save your result.</p>}
            {isConnected && chainId !== mantleSepolia.id && <p className="text-sm text-mirror-coral">Please switch to Mantle Sepolia.</p>}
            {isConnected && !process.env.NEXT_PUBLIC_SCORE_CONTRACT_ADDRESS && <p className="text-sm text-mirror-steel">Add NEXT_PUBLIC_SCORE_CONTRACT_ADDRESS to enable Mantle mints.</p>}
            {isSuccess && <p className="text-sm text-mirror-green">Result saved on Mantle. Your mirror record is now verifiable.</p>}
            {error && <p className="text-sm text-mirror-coral">Could not save result. Try again.</p>}
            <button onClick={downloadCard} className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-mirror-border px-5 py-3 text-center font-heading font-semibold hover:border-mirror-cyan">
              <Download size={18} />
              Download Card
            </button>
            <a href={`https://twitter.com/intent/tweet?text=${shareText}`} target="_blank" rel="noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-mirror-border px-5 py-3 text-center font-heading font-semibold hover:border-mirror-cyan">
              <Twitter size={18} />
              Share on X
            </a>
            <PrimaryButton href="/challenge">Play Again</PrimaryButton>
            <SecondaryButton href="/leaderboard">View Leaderboard</SecondaryButton>
          </GlassCard>
        </aside>
      </div>

      <GlassCard className="p-6 md:p-8">
        <h2 className="font-heading text-2xl font-semibold">Answer Breakdown</h2>
        <div className="mt-4 space-y-3">
          {report.answers.map((answer, index) => {
            const question = mode?.questions.find((item) => item.id === answer.questionId);
            const human = question?.options.find((item) => item.id === answer.humanChoiceId);
            const mira = question?.options.find((item) => item.id === answer.miraChoice.choiceId);
            return (
              <div key={answer.questionId} className="rounded-md border border-mirror-border bg-mirror-black/30 p-4">
                <p className="font-heading font-semibold">Round {index + 1}: {question?.title}</p>
                <div className="mt-3 grid gap-3 text-sm md:grid-cols-2">
                  <p className="text-mirror-amber">Human: {human?.label} ({human?.score})</p>
                  <p className="text-mirror-green">Mira: {mira?.label} ({mira?.score})</p>
                </div>
                <p className="mt-2 text-sm text-mirror-steel">{answer.miraChoice.reason}</p>
              </div>
            );
          })}
        </div>
      </GlassCard>
    </div>
  );
}

function Score({ label, value, tone }: { label: string; value: number; tone: string }) {
  return (
    <div className="rounded-md border border-mirror-border bg-mirror-black/40 p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-mirror-steel">{label}</p>
      <p className={`mt-2 font-mono text-3xl font-semibold ${tone}`}>{value}<span className="text-base text-mirror-steel">/500</span></p>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-mirror-border bg-mirror-black/30 p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-mirror-steel">{label}</p>
      <p className="mt-2 font-heading text-lg font-semibold">{value}</p>
    </div>
  );
}
