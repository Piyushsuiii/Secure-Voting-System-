const hre = require("hardhat");

async function main() {
  console.log("Deploying SecureVoting contract...");

  // Get the ContractFactory and Signers here.
  const SecureVoting = await hre.ethers.getContractFactory("SecureVoting");
  
  // Deploy the contract
  const secureVoting = await SecureVoting.deploy();
  
  await secureVoting.deployed();

  console.log("SecureVoting deployed to:", secureVoting.address);
  console.log("Transaction hash:", secureVoting.deployTransaction.hash);
  
  // Wait for a few confirmations
  console.log("Waiting for confirmations...");
  await secureVoting.deployTransaction.wait(5);
  
  console.log("Contract verified and ready to use!");
  console.log("\nUpdate your config file with:");
  console.log(`CONTRACT_ADDRESSES = {`);
  console.log(`  [sepolia.id]: '${secureVoting.address}',`);
  console.log(`  [polygonMumbai.id]: '${secureVoting.address}',`);
  console.log(`}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
