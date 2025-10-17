'use client';

import { useState } from 'react';
import { useAccount, useBalance, useSendTransaction, useWaitForTransactionReceipt } from 'wagmi';
import { parseEther } from 'viem';
import { CurrencyDollarIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';

interface BetInputProps {
  onStartGame: () => void;
}

export function BetInput({ onStartGame }: BetInputProps) {
  const [betAmount, setBetAmount] = useState('0.002');
  const [error, setError] = useState('');
  const { address } = useAccount();
  const { data: balance } = useBalance({ address });
  const { sendTransaction, data: hash, isPending } = useSendTransaction();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  const minBet = 0.002;
  const maxBet = 0.005;

  const handleBetChange = (value: string) => {
    setBetAmount(value);
    setError('');
    
    const numValue = parseFloat(value);
    if (numValue < minBet) {
      setError(`Minimum bet is ${minBet} ETH`);
    } else if (numValue > maxBet) {
      setError(`Maximum bet is ${maxBet} ETH`);
    } else if (balance && numValue > parseFloat(balance.formatted)) {
      setError('Insufficient balance');
    }
  };

  const handlePlay = async () => {
    if (error || !address) return;

    try {
      // In production, this would send to game contract
      // For demo, we'll just simulate the transaction
      sendTransaction({
        to: address, // Replace with actual game contract address
        value: parseEther(betAmount),
      });
    } catch (err) {
      setError('Transaction failed. Please try again.');
      console.error(err);
    }
  };

  // Start game when transaction is confirmed
  if (isSuccess) {
    setTimeout(() => onStartGame(), 500);
  }

  return (
    <div className="max-w-md mx-auto space-y-4">
      <div className="bg-gray-900 p-6 rounded-lg border border-gray-700">
        <label className="block text-sm font-semibold mb-2 text-gray-300">
          Bet Amount (ETH)
        </label>
        <div className="relative">
          <input
            type="number"
            value={betAmount}
            onChange={(e) => handleBetChange(e.target.value)}
            step="0.001"
            min={minBet}
            max={maxBet}
            className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white text-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="0.002"
          />
          <CurrencyDollarIcon className="absolute right-3 top-3.5 w-6 h-6 text-gray-500" />
        </div>
        <div className="flex justify-between mt-2 text-xs text-gray-500">
          <span>Min: {minBet} ETH</span>
          <span>Max: {maxBet} ETH</span>
        </div>
      </div>

      {error && (
        <div className="bg-red-500 bg-opacity-10 border border-red-500 rounded-lg p-3 flex items-center space-x-2">
          <ExclamationTriangleIcon className="w-5 h-5 text-red-500 flex-shrink-0" />
          <p className="text-sm text-red-400">{error}</p>
        </div>
      )}

      <div className="flex space-x-2">
        {[0.002, 0.003, 0.005].map((amount) => (
          <button
            key={amount}
            onClick={() => handleBetChange(amount.toString())}
            className="flex-1 bg-gray-900 hover:bg-gray-700 text-gray-300 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 border border-gray-700"
          >
            {amount} ETH
          </button>
        ))}
      </div>

      <button
        onClick={handlePlay}
        disabled={!!error || isPending || isConfirming || !betAmount}
        className="w-full bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-bold text-xl transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending || isConfirming ? 'Processing...' : 'Start Game 🎮'}
      </button>

      <p className="text-center text-xs text-gray-500">
        Transaction will be processed on Abstract Testnet
      </p>
    </div>
  );
}
