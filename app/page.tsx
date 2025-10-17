'use client';

import { useAccount } from 'wagmi';
import { WalletConnect } from '@/components/WalletConnect';
import { GameLobby } from '@/components/GameLobby';
import { Header } from '@/components/Header';

export default function HomePage() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {!isConnected ? (
          <div className="flex flex-col items-center justify-center min-h-[80vh]">
            <div className="text-center mb-12">
              <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                Froggy Runner
              </h1>
              <p className="text-xl text-gray-300 mb-2">
                Leap, collect, and multiply your winnings!
              </p>
              <p className="text-gray-400">
                Connect your Abstract Wallet to start playing
              </p>
            </div>
            <WalletConnect />
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl">
              <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <div className="text-4xl mb-4">🎮</div>
                <h3 className="text-lg font-semibold mb-2 text-green-400">Addictive Gameplay</h3>
                <p className="text-gray-400 text-sm">
                  Precise jump mechanics with dynamic multipliers and exciting rewards
                </p>
              </div>
              <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <div className="text-4xl mb-4">💰</div>
                <h3 className="text-lg font-semibold mb-2 text-blue-400">Web3 Rewards</h3>
                <p className="text-gray-400 text-sm">
                  Bet ETH, earn points, and compete on global leaderboards
                </p>
              </div>
              <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <div className="text-4xl mb-4">🏆</div>
                <h3 className="text-lg font-semibold mb-2 text-red-400">Compete & Win</h3>
                <p className="text-gray-400 text-sm">
                  Daily challenges, season passes, and exclusive rewards
                </p>
              </div>
            </div>
          </div>
        ) : (
          <GameLobby />
        )}
      </main>
    </div>
  );
}
