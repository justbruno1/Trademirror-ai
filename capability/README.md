# TradeMirror AI — Mira Strategy Challenge

TradeMirror AI is a consumer strategy capability and web app where users challenge Mira in multi-round market scenarios, receive a Mirror Report, and save their score on Mantle.

## Activation Messages

- Start a TradeMirror challenge with Mira
- Run my Human vs AI strategy challenge
- Challenge me against Mira
- Test my market instincts

## How It Works

Mira starts a five-round simulated market strategy challenge inside a chat-native channel such as Minds, Telegram, email, or web. The user answers one option per round. At the end, Mira generates a Mirror Report with the user score, Mira score, winner, trader type, badge, commentary, and a result URL.

## Expected Input

```json
{
  "userId": "string",
  "channel": "telegram | email | web | minds",
  "modeId": "momentum_mirror | risk_off_reflex | yield_rotation_duel"
}
```

## Expected Output

```json
{
  "status": "completed",
  "message": "Mirror Report Generated",
  "channelMessage": "Mirror Report Generated...",
  "result": {
    "resultId": "string",
    "humanScore": 386,
    "aiScore": 412,
    "winner": "Mira",
    "strategyType": "Momentum Chaser",
    "badge": "First Reflection",
    "resultUrl": "NEXT_PUBLIC_APP_URL/result/string"
  }
}
```

## Demo Flow

1. User invokes Mira with an activation message.
2. Mira sends round 1 with A/B/C/D choices.
3. User answers each of five rounds.
4. Mira returns the Mirror Report.
5. User opens the full result page.
6. User saves the score hash and win record on Mantle.

## Submission Fields

- Mantle contract address: `NEXT_PUBLIC_SCORE_CONTRACT_ADDRESS`
- Live app URL: `NEXT_PUBLIC_APP_URL`
- Bazaar public ID: `TO_BE_ADDED_AFTER_BAZAAR_PUBLISH`
- Manifest path: `capability/trademirror-capability.json`

## Disclaimer

TradeMirror AI is a simulated strategy game. It does not execute trades or provide financial advice.
