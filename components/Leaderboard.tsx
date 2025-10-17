'use client';

import { TrophyIcon, FireIcon, StarIcon } from '@heroicons/react/24/solid';

interface LeaderboardEntry {
  rank: number;
  address: string;
  score: number;
  multiplier: number;
}

const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, address: '0x1234...5678', score: 125000, multiplier: 8.5 },
  { rank: 2, address: '0x8765...4321', score: 98000, multiplier: 7.2 },
  { rank: 3, address: '0xabcd...efgh', score: 87500, multiplier: 6.8 },
  { rank: 4, address: '0x9876...1234', score: 76000, multiplier: 6.1 },
  { rank: 5, address: '0x5555...9999', score: 65000, multiplier: 5.5 },
];

export function Leaderboard() {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <TrophyIcon className="w-6 h-6 text-yellow-400" />;
      case 2:
        return <FireIcon className="w-6 h-6 text-gray-400" />;
      case 3:
        return <StarIcon className="w-6 h-6 text-orange-400" />;
      default:
        return <span className="text-gray-500 font-bold">#{rank}</span>;
    }
  };

  const getRankBg = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-500 to-yellow-600';
      case 2:
        return 'bg-gradient-to-r from-gray-400 to-gray-500';
      case 3:
        return 'bg-gradient-to-r from-orange-400 to-orange-500';
      default:
        return 'bg-gray-900';
    }
  };

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold mb-2 text-green-400">Global Leaderboard</h2>
        <p className="text-gray-400">Top players this season</p>
      </div>

      <div className="space-y-3">
        {mockLeaderboard.map((entry) => (
          <div
            key={entry.rank}
            className={`${getRankBg(entry.rank)} rounded-lg p-4 border ${
              entry.rank <= 3 ? 'border-transparent' : 'border-gray-700'
            } transition-all duration-200 hover:shadow-lg`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center justify-center w-12 h-12 bg-black bg-opacity-30 rounded-lg">
                  {getRankIcon(entry.rank)}
                </div>
                <div>
                  <p className="font-mono text-sm text-gray-300">{entry.address}</p>
                  <p className="text-xs text-gray-400">Multiplier: {entry.multiplier}x</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-white">
                  {entry.score.toLocaleString()}
                </p>
                <p className="text-xs text-gray-300">points</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg p-4 mt-6">
        <p className="text-sm text-blue-400 text-center">
          🏆 Season ends in 15 days - Top 10 players win exclusive NFT rewards!
        </p>
      </div>
    </div>
  );
}
