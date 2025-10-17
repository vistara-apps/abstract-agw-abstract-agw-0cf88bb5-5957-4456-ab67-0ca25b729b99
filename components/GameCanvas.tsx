'use client';

import { useState, useEffect, useCallback } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

interface GameCanvasProps {
  onGameEnd: () => void;
}

export function GameCanvas({ onGameEnd }: GameCanvasProps) {
  const [score, setScore] = useState(0);
  const [multiplier, setMultiplier] = useState(1.0);
  const [coins, setCoins] = useState(0);
  const [platforms, setPlatforms] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [canCashOut, setCanCashOut] = useState(false);

  useEffect(() => {
    // Simulate game progression
    const interval = setInterval(() => {
      if (!gameOver) {
        setScore((prev) => prev + Math.floor(Math.random() * 100));
        setMultiplier((prev) => Math.min(prev + 0.1, 10.0));
        setCoins((prev) => prev + Math.floor(Math.random() * 5));
        setPlatforms((prev) => prev + 1);
        setCanCashOut(true);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [gameOver]);

  const handleCashOut = useCallback(() => {
    setGameOver(true);
    setTimeout(() => onGameEnd(), 2000);
  }, [onGameEnd]);

  const handleGameOver = useCallback(() => {
    setGameOver(true);
    setTimeout(() => onGameEnd(), 3000);
  }, [onGameEnd]);

  // Simulate random game over (30% chance every 2 seconds)
  useEffect(() => {
    if (gameOver) return;
    
    const checkGameOver = setInterval(() => {
      if (Math.random() < 0.15 && platforms > 3) {
        handleGameOver();
      }
    }, 2000);

    return () => clearInterval(checkGameOver);
  }, [gameOver, platforms, handleGameOver]);

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
      <div className="w-full h-full max-w-7xl mx-auto p-8 relative">
        {/* Close Button */}
        <button
          onClick={onGameEnd}
          className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white p-3 rounded-lg shadow-lg z-10"
        >
          <XMarkIcon className="w-6 h-6" />
        </button>

        {/* Game Stats */}
        <div className="absolute top-4 left-4 space-y-2 z-10">
          <div className="bg-gray-900 bg-opacity-90 px-6 py-3 rounded-lg border border-gray-700">
            <p className="text-sm text-gray-400">Score</p>
            <p className="text-3xl font-bold text-green-400">{score.toLocaleString()}</p>
          </div>
          <div className="bg-gray-900 bg-opacity-90 px-6 py-3 rounded-lg border border-gray-700">
            <p className="text-sm text-gray-400">Multiplier</p>
            <p className="text-2xl font-bold text-blue-400">{multiplier.toFixed(1)}x</p>
          </div>
          <div className="bg-gray-900 bg-opacity-90 px-6 py-3 rounded-lg border border-gray-700">
            <p className="text-sm text-gray-400">Coins</p>
            <p className="text-2xl font-bold text-yellow-400">🪙 {coins}</p>
          </div>
        </div>

        {/* Game Canvas */}
        <div className="w-full h-full flex items-center justify-center">
          <div className="bg-gradient-to-b from-blue-900 to-blue-700 w-full max-w-4xl h-[600px] rounded-lg border-4 border-gray-700 relative overflow-hidden shadow-xl">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-30"></div>
            
            {/* Game Elements Placeholder */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="text-8xl animate-bounce">🐸</div>
                <p className="text-2xl font-bold text-white">Platforms: {platforms}</p>
                {gameOver && (
                  <div className="bg-red-500 bg-opacity-90 px-8 py-4 rounded-lg">
                    <p className="text-3xl font-bold text-white">Game Over!</p>
                    <p className="text-lg text-white mt-2">Final Score: {score.toLocaleString()}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Instructions */}
            {!gameOver && platforms < 2 && (
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 bg-opacity-90 px-6 py-3 rounded-lg border border-gray-700">
                <p className="text-white text-center">Press SPACE to jump!</p>
              </div>
            )}
          </div>
        </div>

        {/* Cash Out Button */}
        {canCashOut && !gameOver && (
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <button
              onClick={handleCashOut}
              className="bg-green-500 hover:bg-green-600 text-white px-12 py-4 rounded-lg font-bold text-xl shadow-lg hover:shadow-xl transition-all duration-200"
            >
              Cash Out - {score.toLocaleString()} pts
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
