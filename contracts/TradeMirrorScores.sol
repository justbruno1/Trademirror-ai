// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract TradeMirrorScores {
    struct PlayerStats {
        uint256 totalRounds;
        uint256 humanWins;
        uint256 aiWins;
        uint256 draws;
        uint256 totalScore;
        uint256 bestScore;
    }

    struct Result {
        address player;
        bytes32 challengeId;
        bytes32 resultHash;
        uint256 humanScore;
        uint256 aiScore;
        bool humanWon;
        bool draw;
        uint256 timestamp;
    }

    mapping(address => PlayerStats) public playerStats;
    mapping(address => bytes32[]) public playerResults;
    mapping(bytes32 => Result) public results;
    mapping(address => mapping(bytes32 => bool)) public submittedResult;

    event ResultSubmitted(
        address indexed player,
        bytes32 indexed challengeId,
        bytes32 indexed resultHash,
        uint256 humanScore,
        uint256 aiScore,
        bool humanWon,
        bool draw
    );

    function submitResult(
        bytes32 challengeId,
        bytes32 resultHash,
        uint256 humanScore,
        uint256 aiScore
    ) external {
        require(!submittedResult[msg.sender][resultHash], "Result already submitted");
        require(humanScore <= 500 && aiScore <= 500, "Invalid score");

        bool draw = humanScore == aiScore;
        bool humanWon = humanScore > aiScore;

        submittedResult[msg.sender][resultHash] = true;

        results[resultHash] = Result({
            player: msg.sender,
            challengeId: challengeId,
            resultHash: resultHash,
            humanScore: humanScore,
            aiScore: aiScore,
            humanWon: humanWon,
            draw: draw,
            timestamp: block.timestamp
        });

        playerResults[msg.sender].push(resultHash);

        PlayerStats storage stats = playerStats[msg.sender];
        stats.totalRounds += 1;
        stats.totalScore += humanScore;

        if (humanWon) {
            stats.humanWins += 1;
        } else if (draw) {
            stats.draws += 1;
        } else {
            stats.aiWins += 1;
        }

        if (humanScore > stats.bestScore) {
            stats.bestScore = humanScore;
        }

        emit ResultSubmitted(msg.sender, challengeId, resultHash, humanScore, aiScore, humanWon, draw);
    }

    function getPlayerResultCount(address player) external view returns (uint256) {
        return playerResults[player].length;
    }
}
