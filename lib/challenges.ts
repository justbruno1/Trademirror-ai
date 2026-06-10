import { ChallengeMode } from "./types";

export const challengeModes: ChallengeMode[] = [
  {
    id: "momentum_mirror",
    name: "Momentum Mirror",
    description: "React to rising signals without letting speed outrun control.",
    difficulty: "Easy",
    questions: [
      {
        id: "q1",
        title: "Entry Timing",
        scenario: "mETH liquidity is rising, wallet inflows are steady, but volatility has started to increase. What do you do?",
        signals: [
          { label: "Liquidity", value: "High", tone: "positive" },
          { label: "Inflows", value: "Positive", tone: "positive" },
          { label: "Volatility", value: "Medium", tone: "neutral" },
          { label: "Sentiment", value: "Neutral", tone: "neutral" }
        ],
        options: [
          { id: "enter_aggressive", label: "Enter aggressively", score: 55, risk: "high", tag: "aggressive" },
          { id: "enter_gradually", label: "Enter gradually", score: 88, risk: "medium", tag: "balanced" },
          { id: "wait_confirmation", label: "Wait for confirmation", score: 76, risk: "low", tag: "patient" },
          { id: "avoid_setup", label: "Avoid the setup", score: 60, risk: "low", tag: "defensive" }
        ]
      },
      {
        id: "q2",
        title: "Volatility Spike",
        scenario: "Price is trending upward, but one candle expands sharply and funding becomes crowded.",
        signals: [
          { label: "Trend", value: "Strong", tone: "positive" },
          { label: "Funding", value: "Crowded", tone: "negative" },
          { label: "Range", value: "Widening", tone: "neutral" }
        ],
        options: [
          { id: "add_size", label: "Add size into momentum", score: 58, risk: "high", tag: "aggressive" },
          { id: "trim_and_hold", label: "Trim exposure and hold core", score: 91, risk: "medium", tag: "balanced" },
          { id: "full_exit", label: "Exit everything immediately", score: 66, risk: "low", tag: "defensive" },
          { id: "wait_pullback", label: "Wait for a clean pullback", score: 82, risk: "low", tag: "patient" }
        ]
      },
      {
        id: "q3",
        title: "Profit Window",
        scenario: "Your position is ahead. Momentum remains positive, but social sentiment is starting to overheat.",
        signals: [
          { label: "PnL", value: "Ahead", tone: "positive" },
          { label: "Social", value: "Hot", tone: "negative" },
          { label: "Depth", value: "Healthy", tone: "positive" }
        ],
        options: [
          { id: "let_it_run", label: "Let everything run", score: 69, risk: "high", tag: "aggressive" },
          { id: "take_partial", label: "Take partial profit", score: 95, risk: "medium", tag: "balanced" },
          { id: "move_yield", label: "Rotate gains into yield", score: 84, risk: "low", tag: "yield" },
          { id: "tight_stop", label: "Hold with a tighter invalidation", score: 80, risk: "medium", tag: "patient" }
        ]
      },
      {
        id: "q4",
        title: "Whale Signal",
        scenario: "Large wallets are accumulating while smaller wallets are chasing the move late.",
        signals: [
          { label: "Whales", value: "Accumulating", tone: "positive" },
          { label: "Retail", value: "Late chase", tone: "negative" },
          { label: "Liquidity", value: "Stable", tone: "positive" }
        ],
        options: [
          { id: "mirror_whales", label: "Follow whales with limited size", score: 89, risk: "medium", tag: "whale_follower" },
          { id: "max_follow", label: "Max follow the whale flow", score: 62, risk: "high", tag: "aggressive" },
          { id: "ignore_signal", label: "Ignore the wallet signal", score: 64, risk: "low", tag: "defensive" },
          { id: "confirm_breakout", label: "Wait for breakout confirmation", score: 85, risk: "low", tag: "patient" }
        ]
      },
      {
        id: "q5",
        title: "Trend Weakness",
        scenario: "Momentum fades, volume cools, and the market starts rejecting higher prices.",
        signals: [
          { label: "Volume", value: "Cooling", tone: "negative" },
          { label: "Rejection", value: "High", tone: "negative" },
          { label: "Trend", value: "Weakening", tone: "neutral" }
        ],
        options: [
          { id: "double_down", label: "Double down before the rebound", score: 44, risk: "high", tag: "aggressive" },
          { id: "reduce_risk", label: "Reduce risk and protect score", score: 94, risk: "low", tag: "defensive" },
          { id: "hold_core", label: "Hold only a small core", score: 86, risk: "medium", tag: "balanced" },
          { id: "park_yield", label: "Park capital in yield", score: 81, risk: "low", tag: "yield" }
        ]
      }
    ]
  },
  {
    id: "risk_off_reflex",
    name: "Risk-Off Reflex",
    description: "Defend the portfolio when the signal turns hostile.",
    difficulty: "Medium",
    questions: [
      {
        id: "q1",
        title: "Sudden Volatility",
        scenario: "Volatility jumps after a calm week and liquidity thins across pairs.",
        signals: [
          { label: "Volatility", value: "High", tone: "negative" },
          { label: "Liquidity", value: "Thin", tone: "negative" },
          { label: "Trend", value: "Unclear", tone: "neutral" }
        ],
        options: [
          { id: "cut_exposure", label: "Cut exposure quickly", score: 90, risk: "low", tag: "defensive" },
          { id: "buy_dip", label: "Buy the dip hard", score: 45, risk: "high", tag: "aggressive" },
          { id: "scale_down", label: "Scale down and reassess", score: 96, risk: "medium", tag: "balanced" },
          { id: "wait_flat", label: "Do nothing until range clears", score: 78, risk: "low", tag: "patient" }
        ]
      },
      {
        id: "q2",
        title: "Liquidity Drop",
        scenario: "Order book depth falls while spreads widen across the market.",
        signals: [
          { label: "Depth", value: "Falling", tone: "negative" },
          { label: "Spread", value: "Wide", tone: "negative" },
          { label: "Volume", value: "Low", tone: "neutral" }
        ],
        options: [
          { id: "use_market", label: "Force an instant market move", score: 42, risk: "high", tag: "aggressive" },
          { id: "limit_only", label: "Use patient limit entries only", score: 87, risk: "low", tag: "patient" },
          { id: "pause_trades", label: "Pause new risk", score: 93, risk: "low", tag: "defensive" },
          { id: "small_probe", label: "Take a tiny probe position", score: 74, risk: "medium", tag: "balanced" }
        ]
      },
      {
        id: "q3",
        title: "Negative Sentiment",
        scenario: "Sentiment flips negative, but the selloff has not broken the main support zone.",
        signals: [
          { label: "Sentiment", value: "Negative", tone: "negative" },
          { label: "Support", value: "Holding", tone: "positive" },
          { label: "Flow", value: "Mixed", tone: "neutral" }
        ],
        options: [
          { id: "panic_exit", label: "Panic exit everything", score: 57, risk: "low", tag: "defensive" },
          { id: "balanced_hedge", label: "Reduce and keep a hedge plan", score: 91, risk: "medium", tag: "balanced" },
          { id: "support_bet", label: "Bet heavily on support", score: 52, risk: "high", tag: "aggressive" },
          { id: "wait_support", label: "Wait for support confirmation", score: 84, risk: "low", tag: "patient" }
        ]
      },
      {
        id: "q4",
        title: "Whale Exits",
        scenario: "Two major wallets reduce exposure while public sentiment is still optimistic.",
        signals: [
          { label: "Whales", value: "Exiting", tone: "negative" },
          { label: "Public Mood", value: "Optimistic", tone: "neutral" },
          { label: "Liquidity", value: "Falling", tone: "negative" }
        ],
        options: [
          { id: "fade_whales", label: "Ignore whales and stay long", score: 50, risk: "high", tag: "aggressive" },
          { id: "follow_exits", label: "Follow exits with a measured reduction", score: 94, risk: "medium", tag: "whale_follower" },
          { id: "defensive_rotate", label: "Rotate into safer yield", score: 86, risk: "low", tag: "yield" },
          { id: "wait_cascade", label: "Wait for a full cascade", score: 71, risk: "medium", tag: "patient" }
        ]
      },
      {
        id: "q5",
        title: "Defensive Rotation",
        scenario: "Market beta weakens, but stable yield opportunities remain attractive.",
        signals: [
          { label: "Beta", value: "Weak", tone: "negative" },
          { label: "Yield", value: "Attractive", tone: "positive" },
          { label: "Narrative", value: "Quiet", tone: "neutral" }
        ],
        options: [
          { id: "rotate_yield", label: "Rotate part of capital to yield", score: 94, risk: "low", tag: "yield" },
          { id: "stay_full_risk", label: "Stay full risk for rebound", score: 49, risk: "high", tag: "aggressive" },
          { id: "split_safe", label: "Split between cash, yield, and a small core", score: 97, risk: "medium", tag: "balanced" },
          { id: "all_cash", label: "Move fully out and wait", score: 77, risk: "low", tag: "defensive" }
        ]
      }
    ]
  },
  {
    id: "yield_rotation_duel",
    name: "Yield Rotation Duel",
    description: "Balance trade setups against mETH and yield opportunities.",
    difficulty: "Hard",
    questions: [
      {
        id: "q1",
        title: "mETH Opportunity",
        scenario: "mETH yield improves while spot momentum is only mildly positive.",
        signals: [
          { label: "mETH Yield", value: "Improving", tone: "positive" },
          { label: "Spot Momentum", value: "Mild", tone: "neutral" },
          { label: "Risk", value: "Moderate", tone: "neutral" }
        ],
        options: [
          { id: "mostly_yield", label: "Move mostly into mETH yield", score: 90, risk: "low", tag: "yield" },
          { id: "ignore_yield", label: "Ignore yield and chase spot", score: 58, risk: "high", tag: "aggressive" },
          { id: "split_allocation", label: "Split between yield and spot", score: 96, risk: "medium", tag: "balanced" },
          { id: "wait_rates", label: "Wait for yield stability", score: 78, risk: "low", tag: "patient" }
        ]
      },
      {
        id: "q2",
        title: "RWA Signal",
        scenario: "RWA yield narrative heats up, but wallet flows are still early.",
        signals: [
          { label: "Narrative", value: "Heating", tone: "positive" },
          { label: "Wallet Flow", value: "Early", tone: "neutral" },
          { label: "Crowding", value: "Low", tone: "positive" }
        ],
        options: [
          { id: "early_small", label: "Take a small early allocation", score: 88, risk: "medium", tag: "balanced" },
          { id: "all_in_rwa", label: "Go all in before the crowd", score: 60, risk: "high", tag: "aggressive" },
          { id: "wait_validation", label: "Wait for more validation", score: 82, risk: "low", tag: "patient" },
          { id: "yield_basket", label: "Build a diversified yield basket", score: 93, risk: "low", tag: "yield" }
        ]
      },
      {
        id: "q3",
        title: "Safer Allocation",
        scenario: "Your trading setup weakens while yield remains steady and liquid.",
        signals: [
          { label: "Trade Setup", value: "Weakening", tone: "negative" },
          { label: "Yield", value: "Steady", tone: "positive" },
          { label: "Liquidity", value: "Good", tone: "positive" }
        ],
        options: [
          { id: "yield_shift", label: "Shift more capital into yield", score: 96, risk: "low", tag: "yield" },
          { id: "force_trade", label: "Force the trade anyway", score: 43, risk: "high", tag: "aggressive" },
          { id: "defensive_hold", label: "Hold defensively and reduce size", score: 88, risk: "low", tag: "defensive" },
          { id: "small_core", label: "Keep a small core and monitor", score: 84, risk: "medium", tag: "balanced" }
        ]
      },
      {
        id: "q4",
        title: "Rebalancing",
        scenario: "A rally pushes your risk allocation above target while yield has stayed stable.",
        signals: [
          { label: "Allocation", value: "Over target", tone: "negative" },
          { label: "Yield", value: "Stable", tone: "positive" },
          { label: "Momentum", value: "Strong", tone: "positive" }
        ],
        options: [
          { id: "rebalance_now", label: "Rebalance back to target", score: 94, risk: "medium", tag: "balanced" },
          { id: "let_risk_grow", label: "Let the risk allocation grow", score: 63, risk: "high", tag: "aggressive" },
          { id: "move_profit_yield", label: "Move profits into yield", score: 91, risk: "low", tag: "yield" },
          { id: "wait_end_day", label: "Wait until the day closes", score: 80, risk: "low", tag: "patient" }
        ]
      },
      {
        id: "q5",
        title: "Opportunity Cost",
        scenario: "A new high-beta setup appears while your current yield position is performing reliably.",
        signals: [
          { label: "New Setup", value: "High beta", tone: "neutral" },
          { label: "Current Yield", value: "Reliable", tone: "positive" },
          { label: "Crowding", value: "Rising", tone: "negative" }
        ],
        options: [
          { id: "chase_new", label: "Leave yield and chase the new setup", score: 55, risk: "high", tag: "aggressive" },
          { id: "small_satellite", label: "Add a small satellite position", score: 89, risk: "medium", tag: "balanced" },
          { id: "stay_yield", label: "Stay mostly in reliable yield", score: 92, risk: "low", tag: "yield" },
          { id: "wait_reset", label: "Wait for crowding to reset", score: 85, risk: "low", tag: "patient" }
        ]
      }
    ]
  }
];

export function getMode(modeId: string) {
  return challengeModes.find((mode) => mode.id === modeId);
}
