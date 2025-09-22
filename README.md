 Bob's Burgers NFTs

A full-stack NFT dApp powered by Scaffold-ETH 2, Solidity, Next.js (App Router), and IPFS/Pinata.
The project showcases ERC-721 NFTs inspired by Bob’s Burgers, with a landing page where users can view, mint, and send NFTs directly from their wallets.

 Table of Contents

Overview

Features

Tech Stack

Project Structure

Setup & Installation

Smart Contract Deployment

Frontend (Scaffold-ETH 2)

Environment Variables

Usage

Contributing

License

 Overview

Bob’s Burgers NFTs is built with Scaffold-ETH 2, providing a modern developer stack for Ethereum dApps.

Smart contracts are written and deployed using Foundry.

Frontend is powered by Next.js (with App Router) and TailwindCSS.

NFT metadata and images are stored on IPFS via Pinata.

Wallets are connected using RainbowKit and Wagmi.

 Features

 ERC-721 NFT Contract – Mint, own, and transfer NFTs.

 IPFS Integration – Metadata & images pinned via Pinata.

 NFT Showcase Landing Page – Displays minted NFTs with images and attributes.

 NFT Transfers – Send NFTs to other wallets directly from the UI.

 MetaMask & WalletConnect – Secure wallet login & transaction signing.

 Scaffold-ETH 2 Hooks – Simplified read/write contract interactions.

 Customizable Frontend – Styled with Tailwind and extendable React components.

 Tech Stack

Smart Contracts: Solidity, OpenZeppelin, Foundry

Frontend: Next.js 14 (App Router), TailwindCSS, Scaffold-ETH 2

Web3 Tools: Wagmi, RainbowKit, Viem

Storage: IPFS (via Pinata)

RPC Provider: Alchemy (Sepolia testnet)

Deployment: Vercel (Frontend), Sepolia (Contracts)

📂 Project Structure
Bob-s-Burgers-NFTs/
│
├── contracts/              # Solidity smart contracts (ERC-721 NFT)
├── script/                 # Foundry deployment scripts
├── lib/                    # External deps (forge-std, OpenZeppelin)
│
├── frontend/               # Next.js (Scaffold-ETH 2) frontend
│   ├── app/                # App Router pages (Landing page, etc.)
│   ├── components/         # Reusable UI components
│   ├── hooks/              # Scaffold-ETH hooks (useScaffoldContractRead, etc.)
│   ├── public/             # Static assets
│   └── next.config.js      # Next.js config (IPFS + image domains)
│
├── metadata/               # NFT metadata JSON files (uploaded to IPFS)
├── images/                 # NFT images (uploaded to IPFS)
│
├── .env.local              # Environment variables for frontend
├── foundry.toml            # Foundry config
└── README.md               # Project documentation

 Setup & Installation

Clone the repo:

git clone https://github.com/MANUELO254/Bob-s-Burgers-NFTs.git
cd Bob-s-Burgers-NFTs

Install dependencies
# Install contracts dependencies
forge install

# Install frontend dependencies
cd frontend
yarn install

 Smart Contract Deployment

Compile contracts:

forge build


Run tests:

forge test


Deploy contract to Sepolia:

forge script script/Deploy.s.sol \
  --rpc-url $SEPOLIA_RPC_URL \
  --private-key $PRIVATE_KEY \
  --broadcast

 Frontend (Scaffold-ETH 2)

Run frontend locally:

cd frontend
yarn dev


Visit: http://localhost:3000

Scaffold-ETH 2 provides ready-made hooks:

useScaffoldContractRead → Read values from contracts

useScaffoldContractWrite → Execute write functions

useScaffoldEventSubscriber → Listen to contract events

These hooks simplify dApp interactions without writing boilerplate wagmi code.

Environment Variables

Create .env.local inside frontend/:

NEXT_PUBLIC_ALCHEMY_API_KEY=f71e482601f3c751058b55dfe6b59423
NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID=<your-walletconnect-id>


For contracts (root folder):

SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/f71e482601f3c751058b55dfe6b59423
PRIVATE_KEY=your_private_key_here

 Usage

Connect wallet (MetaMask, Rainbow, WalletConnect).

View available Bob’s Burgers NFTs on the landing page.

Mint new NFTs (when contract allows).

Send NFTs to another wallet directly from the UI.

Contributing

Contributions are welcome! To contribute:

Fork the repository

Create a new branch (git checkout -b feature/your-feature)

Commit your changes (git commit -m 'Add feature XYZ')

Push to the branch (git push origin feature/your-feature)

Open a Pull Request

License:

This project is licensed under the MIT License.