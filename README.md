# Froggy Runner - Abstract AGW dApp

A blockchain-powered endless runner game built on Abstract L2 with native account abstraction.

## Features

- 🐸 Addictive endless runner gameplay
- 💰 Web3 monetization with ETH betting
- 🏆 Global leaderboards and competitions
- 🎨 Cosmetic skins and customization
- ⚡ Boost packages for enhanced gameplay
- 🎫 Monthly season pass with exclusive content
- 🔐 Seamless wallet integration via Abstract Global Wallet (AGW)

## Tech Stack

- **Frontend**: Next.js 15 + React 19
- **Blockchain**: Abstract Testnet (Chain ID: 11124)
- **Wallet**: Abstract Global Wallet (AGW) with social login
- **Web3**: Wagmi v2 + Viem v2
- **Styling**: Tailwind CSS
- **State Management**: React Query

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Abstract Global Wallet Integration

This dApp uses Abstract Global Wallet (AGW) for seamless user onboarding:

- **Social Login**: Email, Google, Apple, and more
- **No Seed Phrases**: Users don't need to manage private keys
- **Gasless Transactions**: Account abstraction enables gas-free interactions
- **Cross-App Wallet**: Same wallet works across all Abstract dApps

## Game Mechanics

### Betting System
- Minimum bet: 0.002 ETH
- Maximum bet: 0.005 ETH
- All bets processed on Abstract Testnet

### Scoring
- Earn points for platforms crossed
- Collect coins for marketplace purchases
- Build multipliers for higher scores
- Cash out anytime after first jump

### Marketplace
- **Skins**: Cosmetic customization (purchased with coins)
- **Boosts**: Temporary multiplier packages (purchased with USD)
- **Season Pass**: Monthly subscription for exclusive content

## Network Details

- **Chain**: Abstract Testnet
- **Chain ID**: 11124
- **RPC**: https://api.testnet.abs.xyz
- **Explorer**: https://explorer.testnet.abs.xyz

## Building for Production

```bash
npm run build
npm start
```

## License

MIT
