'use client';

import { useState } from 'react';
import { ShoppingCartIcon, SparklesIcon, BoltIcon } from '@heroicons/react/24/outline';

type MarketplaceTab = 'skins' | 'boosts' | 'coins';

interface MarketplaceItem {
  id: string;
  name: string;
  price: number;
  currency: 'coins' | 'usd';
  description: string;
  rarity?: 'common' | 'rare' | 'epic' | 'legendary';
}

const skins: MarketplaceItem[] = [
  { id: '1', name: 'Golden Frog', price: 1000, currency: 'coins', description: 'Shine bright like gold', rarity: 'legendary' },
  { id: '2', name: 'Rainbow Frog', price: 500, currency: 'coins', description: 'Taste the rainbow', rarity: 'epic' },
  { id: '3', name: 'Ninja Frog', price: 250, currency: 'coins', description: 'Stealth mode activated', rarity: 'rare' },
  { id: '4', name: 'Zombie Frog', price: 100, currency: 'coins', description: 'Undead hopper', rarity: 'common' },
];

const boosts: MarketplaceItem[] = [
  { id: '1', name: '2x Multiplier', price: 10, currency: 'usd', description: '24 hours of 2x points' },
  { id: '2', name: '5x Multiplier', price: 49, currency: 'usd', description: '24 hours of 5x points' },
  { id: '3', name: 'Season Pass', price: 20, currency: 'usd', description: 'Monthly exclusive access' },
];

const coinPackages: MarketplaceItem[] = [
  { id: '1', name: 'Starter Pack', price: 5, currency: 'usd', description: '500 coins' },
  { id: '2', name: 'Pro Pack', price: 15, currency: 'usd', description: '2000 coins + 10% bonus' },
  { id: '3', name: 'Mega Pack', price: 50, currency: 'usd', description: '10000 coins + 25% bonus' },
];

export function Marketplace() {
  const [activeTab, setActiveTab] = useState<MarketplaceTab>('skins');

  const tabs = [
    { id: 'skins' as MarketplaceTab, label: 'Skins', icon: SparklesIcon },
    { id: 'boosts' as MarketplaceTab, label: 'Boosts', icon: BoltIcon },
    { id: 'coins' as MarketplaceTab, label: 'Coins', icon: ShoppingCartIcon },
  ];

  const getRarityColor = (rarity?: string) => {
    switch (rarity) {
      case 'legendary':
        return 'text-yellow-400 border-yellow-400';
      case 'epic':
        return 'text-purple-400 border-purple-400';
      case 'rare':
        return 'text-blue-400 border-blue-400';
      default:
        return 'text-gray-400 border-gray-700';
    }
  };

  const getItems = () => {
    switch (activeTab) {
      case 'skins':
        return skins;
      case 'boosts':
        return boosts;
      case 'coins':
        return coinPackages;
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold mb-2 text-green-400">Marketplace</h2>
        <p className="text-gray-400">Customize your frog and boost your game</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-2 bg-gray-900 p-2 rounded-lg border border-gray-700">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-semibold transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-green-500 text-white shadow-lg'
                  : 'bg-black text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {getItems().map((item) => (
          <div
            key={item.id}
            className={`bg-gray-900 rounded-lg p-6 border-2 ${
              item.rarity ? getRarityColor(item.rarity) : 'border-gray-700'
            } hover:shadow-lg transition-all duration-200`}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-white mb-1">{item.name}</h3>
                {item.rarity && (
                  <span className={`text-xs font-semibold uppercase ${getRarityColor(item.rarity)}`}>
                    {item.rarity}
                  </span>
                )}
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-green-400">
                  {item.currency === 'usd' ? `$${item.price}` : `🪙 ${item.price}`}
                </p>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-4">{item.description}</p>
            <button className="w-full bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl">
              Purchase
            </button>
          </div>
        ))}
      </div>

      <div className="bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg p-4 mt-6">
        <p className="text-sm text-blue-400 text-center">
          💡 All purchases are processed securely on Abstract Testnet
        </p>
      </div>
    </div>
  );
}
