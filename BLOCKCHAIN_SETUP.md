# Blockchain Integration Setup Guide

## 🚀 Overview

Your Secure Voting System now includes **real blockchain integration** using Ethereum/Polygon networks. This guide will help you deploy and configure the system for actual blockchain voting.

## 📋 Prerequisites

1. **MetaMask Wallet** - Install from [metamask.io](https://metamask.io)
2. **Infura Account** - Sign up at [infura.io](https://infura.io) for blockchain RPC access
3. **WalletConnect Project** - Create project at [cloud.walletconnect.com](https://cloud.walletconnect.com)
4. **Test ETH** - Get free testnet ETH from faucets

## 🔧 Environment Setup

### 1. Update Environment Variables

Edit `.env.local` with your actual values:

```env
# Existing variables
TURSO_CONNECTION_URL=your_turso_url
TURSO_AUTH_TOKEN=your_turso_token
BETTER_AUTH_SECRET=your_auth_secret

# New Blockchain Variables
NEXT_PUBLIC_INFURA_API_KEY=your_infura_project_id
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
NEXT_PUBLIC_ENABLE_BLOCKCHAIN=true
```

### 2. Get Required API Keys

**Infura Setup:**
1. Go to [infura.io](https://infura.io) and create account
2. Create new project → Web3 API
3. Copy Project ID and paste as `NEXT_PUBLIC_INFURA_API_KEY`

**WalletConnect Setup:**
1. Go to [cloud.walletconnect.com](https://cloud.walletconnect.com)
2. Create new project
3. Copy Project ID and paste as `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`

## 📜 Smart Contract Deployment

### 1. Install Hardhat (for contract deployment)

```bash
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
```

### 2. Initialize Hardhat

```bash
npx hardhat init
```

### 3. Deploy Contract

Create `hardhat.config.js`:

```javascript
require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: "0.8.19",
  networks: {
    sepolia: {
      url: `https://sepolia.infura.io/v3/${process.env.INFURA_API_KEY}`,
      accounts: [process.env.PRIVATE_KEY] // Your wallet private key
    },
    polygonMumbai: {
      url: `https://polygon-mumbai.infura.io/v3/${process.env.INFURA_API_KEY}`,
      accounts: [process.env.PRIVATE_KEY]
    }
  }
};
```

Deploy the contract:

```bash
# Copy contract to hardhat/contracts/
cp contracts/VotingContract.sol hardhat/contracts/

# Deploy to Sepolia testnet
npx hardhat run scripts/deploy.js --network sepolia
```

### 4. Update Contract Address

After deployment, update the contract address in `src/lib/blockchain/config.ts`:

```typescript
export const CONTRACT_ADDRESSES = {
  [sepolia.id]: '0xYourDeployedContractAddress', // Replace with actual address
  [polygonMumbai.id]: '0xYourDeployedContractAddress',
} as const
```

## 🎯 Testing the Integration

### 1. Get Test ETH

**Sepolia Testnet:**
- [Sepolia Faucet](https://sepoliafaucet.com/)
- [Alchemy Sepolia Faucet](https://sepoliafaucet.com/)

**Polygon Mumbai:**
- [Mumbai Faucet](https://faucet.polygon.technology/)

### 2. Test Workflow

1. **Connect Wallet**: Visit voting page and connect MetaMask
2. **Authorize Voters**: Admin must authorize wallet addresses
3. **Cast Vote**: Submit vote transaction (requires gas fee)
4. **Verify Vote**: Use vote hash to verify on blockchain
5. **View on Explorer**: Check transaction on Etherscan

## 🔐 Admin Functions

### Authorize Voters

The admin needs to authorize wallet addresses before they can vote:

```javascript
// In admin panel, call:
await votingService.authorizeVoter("0xVoterWalletAddress")

// Or authorize multiple:
await votingService.authorizeMultipleVoters([
  "0xAddress1",
  "0xAddress2",
  "0xAddress3"
])
```

### Create Election

```javascript
await votingService.createElection(
  "Student Body President 2025",
  ["Alice Johnson", "Bob Smith", "Carol Williams"],
  Math.floor(Date.now() / 1000), // Start time (Unix timestamp)
  Math.floor(Date.now() / 1000) + 86400 * 7 // End time (1 week later)
)
```

## 🌐 Network Configuration

### Supported Networks

1. **Sepolia Testnet** (Recommended for testing)
   - Chain ID: 11155111
   - Native Token: SepoliaETH
   - Explorer: sepolia.etherscan.io

2. **Polygon Mumbai** (Alternative testnet)
   - Chain ID: 80001
   - Native Token: MATIC
   - Explorer: mumbai.polygonscan.com

3. **Polygon Mainnet** (Production)
   - Chain ID: 137
   - Native Token: MATIC
   - Explorer: polygonscan.com

### Add Networks to MetaMask

**Sepolia:**
- Network Name: Sepolia
- RPC URL: https://sepolia.infura.io/v3/YOUR_INFURA_KEY
- Chain ID: 11155111
- Symbol: ETH
- Explorer: https://sepolia.etherscan.io

## 🚨 Security Considerations

### For Development:
- ✅ Use testnets only
- ✅ Never share private keys
- ✅ Use environment variables
- ✅ Test with small amounts

### For Production:
- 🔒 Audit smart contracts
- 🔒 Use hardware wallets for admin
- 🔒 Implement multi-sig for admin functions
- 🔒 Set up monitoring and alerts

## 🐛 Troubleshooting

### Common Issues:

**"Contract not deployed" error:**
- Deploy contract to the network you're using
- Update contract address in config

**"Not authorized to vote" error:**
- Admin must authorize the wallet address first
- Check if wallet is connected to correct network

**Transaction fails:**
- Ensure sufficient gas fee
- Check network congestion
- Verify wallet has test ETH

**MetaMask not connecting:**
- Refresh page and try again
- Check if MetaMask is unlocked
- Ensure correct network is selected

## 📊 Monitoring

### Track Transactions:
- **Sepolia**: https://sepolia.etherscan.io
- **Polygon**: https://polygonscan.com
- **Mumbai**: https://mumbai.polygonscan.com

### Useful Tools:
- **Remix IDE**: Deploy and interact with contracts
- **Hardhat**: Local development and testing
- **OpenZeppelin**: Security best practices

## 🎉 Success!

Your voting system now uses **real blockchain technology**:

✅ **Real wallet integration** (MetaMask, WalletConnect)  
✅ **Actual smart contracts** on Ethereum/Polygon  
✅ **Live transaction verification** on block explorers  
✅ **Decentralized vote storage** on blockchain  
✅ **Gas fee payments** for transactions  
✅ **Immutable vote records** that can't be changed  

This is now a **genuine blockchain voting system** that demonstrates real Web3 technology!

---

**Next Steps:**
1. Deploy smart contract to testnet
2. Configure environment variables
3. Test with MetaMask wallet
4. Authorize test voters
5. Cast real blockchain votes!
