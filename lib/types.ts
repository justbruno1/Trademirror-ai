export type RiskLevel = "low" | "medium" | "high";
export type StrategyTag = "aggressive" | "balanced" | "defensive" | "yield" | "patient" | "whale_follower";

export type ChallengeOption = {
  id: string;
  label: string;
  score: number;
  risk: RiskLevel;
  tag: StrategyTag;
};

export type ChallengeQuestion = {
  id: string;
  title: string;
  scenario: string;
  signals: {
    label: string;
    value: string;
    tone: "positive" | "neutral" | "negative";
  }[];
  options: ChallengeOption[];
};

export type ChallengeMode = {
  id: string;
  name: string;
  description: string;
  difficulty: "Easy" | "Medium" | "Hard";
  questions: ChallengeQuestion[];
};

export type MiraChoice = {
  choiceId: string;
  confidence: number;
  riskLevel: RiskLevel;
  reason: string;
};

export type RoundAnswer = {
  questionId: string;
  humanChoiceId: string;
  miraChoice: MiraChoice;
};

export type MirrorReport = {
  id: string;
  wallet?: string;
  source?: "web" | "capability";
  modeId: string;
  modeName: string;
  humanScore: number;
  aiScore: number;
  maxScore: number;
  winner: "Human" | "Mira" | "Draw";
  scoreDiff: number;
  strategyType: string;
  bestDecision: string;
  weakestDecision: string;
  badge: string;
  commentary: string;
  answers: RoundAnswer[];
  createdAt: number;
};
