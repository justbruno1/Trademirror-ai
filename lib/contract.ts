export const SCORE_CONTRACT_ABI = [
  {
    type: "function",
    name: "submitResult",
    stateMutability: "nonpayable",
    inputs: [
      { name: "challengeId", type: "bytes32" },
      { name: "resultHash", type: "bytes32" },
      { name: "humanScore", type: "uint256" },
      { name: "aiScore", type: "uint256" }
    ],
    outputs: []
  },
  {
    type: "event",
    name: "ResultSubmitted",
    inputs: [
      { name: "player", type: "address", indexed: true },
      { name: "challengeId", type: "bytes32", indexed: true },
      { name: "resultHash", type: "bytes32", indexed: true },
      { name: "humanScore", type: "uint256", indexed: false },
      { name: "aiScore", type: "uint256", indexed: false },
      { name: "humanWon", type: "bool", indexed: false },
      { name: "draw", type: "bool", indexed: false }
    ]
  }
] as const;
