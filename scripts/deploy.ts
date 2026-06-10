import hre from "hardhat";

async function main() {
  const { ethers } = hre;

  const TradeMirrorScores = await ethers.getContractFactory("TradeMirrorScores");
  const tradeMirrorScores = await TradeMirrorScores.deploy();

  await tradeMirrorScores.waitForDeployment();

  const address = await tradeMirrorScores.getAddress();

  console.log("TradeMirrorScores deployed to:", address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});