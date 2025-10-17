'use client';

import { useState } from 'react';
import { useAccount, useBalance } from 'wagmi';
import { BetInput } from './BetInput';
import { Leaderboard } from './Leaderboard';
import { Marketplace } from './Marketplace';
import { GameCanvas } from './GameCanvas';
import { 
  TrophyIcon, 
  ShoppingBagIcon, 
  PlayIcon,
  ChartBarIcon 
} from '@heroicons/react/24/outline';

type Tab = 'play' | 'leaderboard' | 'marketplace' | 'stats';

export function GameLobby() {
  const [activeTab, setActiveTab] = useState<Tab>('play');
  const [isPlaying, setIsPlaying] = useState(false);
  const { address } = useAccount();
  const { data: balance } = useBalance({
    address: address,
  });

  const tabs = [
    { id: 'play' as Tab, label: 'Play', icon: PlayIcon },
    { id: 'leaderboard' as Tab, label: 'Leaderboard', icon: TrophyIcon },
    { id: 'marketplace' as Tab, label: 'Marketplace', icon: ShoppingBagIcon },
    { id: 'stats' as Tab, label: 'Stats', icon: ChartBarIcon },
  ];

  if (isPlaying) {
    return <GameCanvas onGameEnd={() => setIsPlaying(false)} />;
  }

  return (
    <div className="space-y-6">
      {/* Player Balance */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-sm mb-1">Your Balance</p>
            <p className="text-3xl font-bold text-green-400">
              {balance ? `${parseFloat(balance.formatted).toFixed(4)} ${balance.symbol}` : '0.0000 ETH'}
            </p>
          </div>
          <div className="text-right">
            <p className="text-gray-400 text-sm mb-1">Network</p>
            <p className="text-lg font-semibold text-blue-400">Abstract Testnet</p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-2 bg-gray-800 p-2 rounded-lg border border-gray-700">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-semibold transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-green-500 text-white shadow-lg'
                  : 'bg-gray-900 text-gray-400 hover:bg-gray-700 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 min-h-[500px]">
        {activeTab === 'play' && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-2 text-green-400">Ready to Play?</h2>
              <p className="text-gray-400">Place your bet and start hopping!</p>
            </div>
            <BetInput onStartGame={() => setIsPlaying(true)} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                <h3 className="font-semibold mb-2 text-blue-400">How to Play</h3>
                <ul className="text-sm text-gray-400 space-y-1">
                  <li>• Jump across platforms to collect coins</li>
                  <li>• Avoid traps (70% of platforms)</li>
                  <li>• Hit bonuses (30% of platforms)</li>
                  <li>• Build your multiplier as you progress</li>
                  <li>• Cash out anytime after first jump</li>
                </ul>
              </div>
              <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                <h3 className="font-semibold mb-2 text-green-400">Rewards</h3>
                <ul className="text-sm text-gray-400 space-y-1">
                  <li>• Earn points for leaderboard ranking</li>
                  <li>• Collect coins for cosmetics</li>
                  <li>• Unlock daily level prizes</li>
                  <li>• Compete for top positions</li>
                  <li>• Season pass exclusive rewards</li>
                </ul>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'leaderboard' && <Leaderboard />}
        {activeTab === 'marketplace' && <Marketplace />}
        {activeTab === 'stats' && (
          <div className="text-center py-12">
            <ChartBarIcon className="w-16 h-16 mx-auto mb-4 text-gray-600" />
            <h3 className="text-xl font-semibold mb-2 text-gray-400">Player Statistics</h3>
            <p className="text-gray-500">Your game stats will appear here</p>
          </div>
        )}
      </div>
    </div>
  );
}
