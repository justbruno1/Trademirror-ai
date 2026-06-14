# Capability Demo

## Public Capability Name

TradeMirror AI — Mira Strategy Challenge

## Activation Messages

- Start a TradeMirror challenge with Mira
- Run my Human vs AI strategy challenge
- Challenge me against Mira
- Test my market instincts

## Sample Chat-Native Flow

```txt
User: Start a TradeMirror challenge with Mira

Mira: Welcome to TradeMirror. I'll test your market instincts across 5 rounds.

Mira:
Round 1/5 - Entry Timing

mETH liquidity is rising, but volatility is increasing.

What do you do?

A. Enter aggressively
B. Enter gradually
C. Wait for confirmation
D. Avoid the setup

User: B. Enter gradually

Mira: Locked. Mira will reveal her choices at the end.

Mira: Rounds 2-5 continue inside the channel-native flow.
```

## Sample Final Mirror Report

```txt
Mirror Report Generated

You: 386/500
Mira: 412/500
Winner: Mira

Trader Type: Momentum Chaser
Badge: First Reflection

Mira says: Your instincts were fast, but your risk control slipped in the mirror.

View full result:
https://yourapp.com/result/demo-mira-strategy
```

## Expected User Flow

1. User invokes Mira with an activation message.
2. Mira starts a five-round strategy challenge.
3. User answers each round with A/B/C/D.
4. Mira locks answers and reveals the comparison at the end.
5. Mira returns a Mirror Report with score, winner, trader type, badge, commentary, and result URL.
6. User opens the full TradeMirror result page.
7. User can save the result hash and score record on Mantle.

## Result Link Behavior

Capability responses should include a full result URL using:

```txt
NEXT_PUBLIC_APP_URL/result/{resultId}
```

The web result page presents the full Mirror Report and Mantle save flow. Demo result IDs may render a sample capability-sourced Mirror Report when no local browser report exists.
