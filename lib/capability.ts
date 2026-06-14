import { challengeModes, getMode } from "./challenges";
import { buildMirrorReport } from "./scoring";
import { ChallengeMode, RoundAnswer } from "./types";

type CapabilityChannel = "telegram" | "email" | "web" | "minds";

type CapabilitySession = {
  id: string;
  userId: string;
  channel: CapabilityChannel;
  mode: ChallengeMode;
  answers: RoundAnswer[];
  createdAt: number;
};

const sessions = new Map<string, CapabilitySession>();
const optionLetters = ["A", "B", "C", "D"];

function appUrl() {
  return process.env.NEXT_PUBLIC_APP_URL || "https://yourapp.com";
}

function makeId(prefix: string) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function optionByLetter(mode: ChallengeMode, roundIndex: number, answerId: string) {
  const question = mode.questions[roundIndex];
  const index = optionLetters.indexOf(answerId.toUpperCase());
  return question.options[index] ?? question.options.find((option) => option.id === answerId) ?? question.options[0];
}

function questionPayload(mode: ChallengeMode, roundIndex: number) {
  const question = mode.questions[roundIndex];
  return {
    round: roundIndex + 1,
    totalRounds: mode.questions.length,
    title: question.title,
    scenario: question.scenario,
    options: question.options.map((option, index) => ({ id: optionLetters[index], label: option.label }))
  };
}

function formatQuestion(mode: ChallengeMode, roundIndex: number) {
  const question = questionPayload(mode, roundIndex);
  const options = question.options.map((option) => `${option.id}. ${option.label}`).join("\n");
  return `Round ${question.round}/${question.totalRounds} - ${question.title}\n\n${question.scenario}\n\nWhat do you do?\n\n${options}`;
}

function miraChoice(mode: ChallengeMode, roundIndex: number) {
  const question = mode.questions[roundIndex];
  const strongest = [...question.options].sort((a, b) => b.score - a.score)[0];
  return {
    choiceId: strongest.id,
    confidence: strongest.score > 90 ? 88 : 80,
    riskLevel: strongest.risk,
    reason: `Mira selected ${strongest.label} because it balanced signal quality with ${strongest.risk} risk.`
  };
}

function reportChannelMessage(result: ReturnType<typeof buildMirrorReport>, resultUrl: string) {
  return `Mirror Report Generated\n\nYou: ${result.humanScore}/500\nMira: ${result.aiScore}/500\nWinner: ${result.winner}\n\nTrader Type: ${result.strategyType}\nBadge: ${result.badge}\n\nMira says: ${result.commentary}\n\nView full result:\n${resultUrl}`;
}

export function startCapabilitySession(input: { userId?: string; channel?: CapabilityChannel; modeId?: string }) {
  const mode = getMode(input.modeId || "momentum_mirror") || challengeModes[0];
  const session: CapabilitySession = {
    id: makeId("tm_session"),
    userId: input.userId || "judge-demo",
    channel: input.channel || "minds",
    mode,
    answers: [],
    createdAt: Date.now()
  };
  sessions.set(session.id, session);

  const channelMessage = `Welcome to TradeMirror. I'll test your market instincts across 5 rounds.\n\n${formatQuestion(mode, 0)}`;
  return {
    sessionId: session.id,
    message: "Welcome to TradeMirror. I'll test your market instincts across 5 rounds.",
    question: questionPayload(mode, 0),
    channelMessage
  };
}

export function answerCapabilitySession(sessionId: string, answerId: string) {
  const session = sessions.get(sessionId);
  if (!session) return null;
  const roundIndex = session.answers.length;
  const question = session.mode.questions[roundIndex];
  const selected = optionByLetter(session.mode, roundIndex, answerId);
  session.answers.push({
    questionId: question.id,
    humanChoiceId: selected.id,
    miraChoice: miraChoice(session.mode, roundIndex)
  });

  if (session.answers.length < session.mode.questions.length) {
    const nextRound = session.answers.length;
    return {
      status: "in_progress",
      message: "Locked. Mira will reveal her choices at the end.",
      question: questionPayload(session.mode, nextRound),
      channelMessage: `Locked. Mira will reveal her choices at the end.\n\n${formatQuestion(session.mode, nextRound)}`
    };
  }

  const report = buildMirrorReport(session.mode, session.answers);
  report.id = makeId("result");
  report.source = "capability";
  const resultUrl = `${appUrl()}/result/${report.id}`;
  return {
    status: "completed",
    message: "Mirror Report Generated",
    result: {
      resultId: report.id,
      humanScore: report.humanScore,
      aiScore: report.aiScore,
      winner: report.winner,
      strategyType: report.strategyType,
      badge: report.badge,
      miraComment: report.commentary,
      resultUrl
    },
    report,
    channelMessage: reportChannelMessage(report, resultUrl)
  };
}

export function getCapabilitySession(sessionId: string) {
  const session = sessions.get(sessionId);
  if (!session) return null;
  return {
    sessionId: session.id,
    userId: session.userId,
    channel: session.channel,
    modeId: session.mode.id,
    modeName: session.mode.name,
    currentRound: Math.min(session.answers.length + 1, session.mode.questions.length),
    totalRounds: session.mode.questions.length,
    completed: session.answers.length === session.mode.questions.length,
    answers: session.answers.map((answer) => ({ questionId: answer.questionId, humanChoiceId: answer.humanChoiceId }))
  };
}

export function capabilityDemoTranscript() {
  const mode = challengeModes[0];
  const resultUrl = `${appUrl()}/result/demo-mira-strategy`;
  return {
    activationMessages: [
      "Start a TradeMirror challenge with Mira",
      "Run my Human vs AI strategy challenge",
      "Challenge me against Mira",
      "Test my market instincts"
    ],
    transcript: [
      { role: "user", text: "Start a TradeMirror challenge with Mira" },
      { role: "mira", text: "Welcome to TradeMirror. I'll test your market instincts across 5 rounds." },
      { role: "mira", text: formatQuestion(mode, 0) },
      { role: "user", text: "B. Enter gradually" },
      { role: "mira", text: "Locked. Mira will reveal her choices at the end." },
      { role: "mira", text: formatQuestion(mode, 1) },
      { role: "user", text: "B. Trim exposure and hold core" },
      { role: "mira", text: "Locked. Continuing to round 5..." },
      { role: "mira", text: `Mirror Report Generated\n\nYou: 386/500\nMira: 412/500\nWinner: Mira\n\nTrader Type: Momentum Chaser\nBadge: First Reflection\n\nView full result:\n${resultUrl}` }
    ],
    resultUrl
  };
}
