'use client';

import { useAccount } from 'wagmi';
import { WalletConnect } from './WalletConnect';
import { UserCircleIcon } from '@heroicons/react/24/outline';

export function Header() {
  const { address, isConnected } = useAccount();

  return (
    <header className="border-b border-gray-800 bg-black bg-opacity-50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 max-w-7xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
              🐸 Froggy Runner
            </h1>
          </div>
          
          <div className="flex items-center space-x-4">
            {isConnected && address && (
              <div className="flex items-center space-x-2 bg-gray-800 px-4 py-2 rounded-lg border border-gray-700">
                <UserCircleIcon className="w-5 h-5 text-green-400" />
                <span className="text-sm text-gray-300">
                  {address.slice(0, 6)}...{address.slice(-4)}
                </span>
              </div>
            )}
            <WalletConnect />
          </div>
        </div>
      </div>
    </header>
  );
}
