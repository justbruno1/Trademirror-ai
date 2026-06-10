import { ChallengeMode, ChallengeOption, MirrorReport, RoundAnswer, StrategyTag } from "./types";

const strategyLabels: Record<StrategyTag, string> = {
  aggressive: "Momentum Chaser",
  balanced: "Balanced Allocator",
  defensive: "Risk Manager",
  yield: "Yield Rotator",
  patient: "Patient Strategist",
  whale_follower: "Whale Follower"
};

export function buildMirrorReport(mode: ChallengeMode, answers: RoundAnswer[], wallet?: string): MirrorReport {
  const userOptions = answers.map((answer) => {
    const question = mode.questions.find((item) => item.id === answer.questionId)!;
    return {
      question,
      option: question.options.find((option) => option.id === answer.humanChoiceId)!
    };
  });

  const miraOptions = answers.map((answer) => {
    const question = mode.questions.find((item) => item.id === answer.questionId)!;
    return question.options.find((option) => option.id === answer.miraChoice.choiceId) ?? question.options[0];
  });

  const humanScore = userOptions.reduce((total, item) => total + item.option.score, 0);
  const aiScore = miraOptions.reduce((total, option) => total + option.score, 0);
  const winner = humanScore === aiScore ? "Draw" : humanScore > aiScore ? "Human" : "Mira";
  const highRiskCount = userOptions.filter((item) => item.option.risk === "high").length;
  const tagCounts = userOptions.reduce<Record<string, number>>((counts, item) => {
    counts[item.option.tag] = (counts[item.option.tag] ?? 0) + 1;
    return counts;
  }, {});
  const dominantTag = Object.entries(tagCounts).sort((a, b) => b[1] - a[1])[0]?.[0] as StrategyTag | undefined;
  const strategyType = highRiskCount >= 3 ? "Degen Mode" : dominantTag ? strategyLabels[dominantTag] : "Balanced Allocator";
  const best = [...userOptions].sort((a, b) => b.option.score - a.option.score)[0];
  const weakest = [...userOptions].sort((a, b) => a.option.score - b.option.score)[0];
  const lowMediumCount = userOptions.filter((item) => item.option.risk !== "high").length;
  const diff = Math.abs(humanScore - aiScore);
  const badge =
    winner === "Draw"
      ? "Perfect Mirror"
      : winner === "Human" && diff >= 30
        ? "Agent Slayer"
        : winner === "Human"
          ? "Mirror Breaker"
          : humanScore >= 400
            ? "Signal Reader"
            : lowMediumCount >= 4 && humanScore >= 350
              ? "Risk Manager"
              : "First Reflection";

  const commentary =
    winner === "Human"
      ? "You broke the mirror. Clean decisions, sharp timing, and just enough patience."
      : winner === "Draw"
        ? "Perfect mirror. Your instincts and my logic landed on the same edge."
        : "Your instincts were fast, but your risk control slipped in the mirror.";

  return {
    id: `${mode.id}-${Date.now()}`,
    wallet,
    modeId: mode.id,
    modeName: mode.name,
    humanScore,
    aiScore,
    maxScore: 500,
    winner,
    scoreDiff: diff,
    strategyType,
    bestDecision: `${best.question.title}: ${best.option.label}`,
    weakestDecision: `${weakest.question.title}: ${weakest.option.label}`,
    badge,
    commentary,
    answers,
    createdAt: Date.now()
  };
}

export function saveLocalReport(report: MirrorReport) {
  if (typeof window === "undefined") return;
  localStorage.setItem(`trademirror:report:${report.id}`, JSON.stringify(report));
  localStorage.setItem("trademirror:lastReportId", report.id);
  const stored = JSON.parse(localStorage.getItem("trademirror:reports") ?? "[]") as string[];
  localStorage.setItem("trademirror:reports", JSON.stringify([report.id, ...stored.filter((id) => id !== report.id)].slice(0, 20)));
}

export function loadLocalReport(id: string) {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(`trademirror:report:${id}`);
  return raw ? (JSON.parse(raw) as MirrorReport) : null;
}

export function loadLocalReports() {
  if (typeof window === "undefined") return [];
  const ids = JSON.parse(localStorage.getItem("trademirror:reports") ?? "[]") as string[];
  return ids
    .map((id) => loadLocalReport(id))
    .filter((report): report is MirrorReport => Boolean(report))
    .sort((a, b) => b.createdAt - a.createdAt);
}

export function fallbackMiraChoice(options: ChallengeOption[]) {
  const sorted = [...options].sort((a, b) => b.score - a.score);
  const choice = Math.random() < 0.7 ? sorted[0] : sorted[1] ?? sorted[0];
  return {
    choiceId: choice.id,
    confidence: choice.score > 90 ? 86 : 74,
    riskLevel: choice.risk,
    reason: `I mirrored the signal with a ${choice.tag.replace("_", " ")} response because the score profile was stronger than the alternatives.`
  };
}
