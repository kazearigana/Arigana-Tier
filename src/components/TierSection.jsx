import React from 'react';
import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import PlayerCard from './PlayerCard';

const tierInfo = {
  HT1: { name: 'High Tier 1', color: 'from-yellow-400 to-amber-500', points: 1000 },
  LT1: { name: 'Low Tier 1', color: 'from-yellow-500 to-orange-500', points: 900 },
  HT2: { name: 'High Tier 2', color: 'from-purple-400 to-violet-500', points: 800 },
  LT2: { name: 'Low Tier 2', color: 'from-purple-500 to-pink-500', points: 700 },
  HT3: { name: 'High Tier 3', color: 'from-cyan-400 to-blue-500', points: 600 },
  LT3: { name: 'Low Tier 3', color: 'from-cyan-500 to-teal-500', points: 500 },
  HT4: { name: 'High Tier 4', color: 'from-green-400 to-emerald-500', points: 400 },
  LT4: { name: 'Low Tier 4', color: 'from-green-500 to-lime-500', points: 300 },
  HT5: { name: 'High Tier 5', color: 'from-gray-400 to-slate-500', points: 200 },
  LT5: { name: 'Low Tier 5', color: 'from-gray-500 to-zinc-500', points: 100 },
};

const tierOrder = ['HT1', 'LT1', 'HT2', 'LT2', 'HT3', 'LT3', 'HT4', 'LT4', 'HT5', 'LT5'];

export default function TierSection({ players, gamemode }) {
  // Group players by their tier for this gamemode
  const groupedPlayers = tierOrder.reduce((acc, tier) => {
    acc[tier] = players.filter(player => player.tiers && player.tiers[gamemode] === tier);
    return acc;
  }, {});

  const hasPlayers = Object.values(groupedPlayers).some(arr => arr.length > 0);

  if (!hasPlayers) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-20"
      >
        <Users className="w-16 h-16 text-gray-600 mx-auto mb-4" />
        <h3 className="text-xl text-gray-400">No players ranked yet</h3>
        <p className="text-gray-500 mt-2">Check back later or contact an admin to add players.</p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-12">
      {tierOrder.map((tier, tierIndex) => {
        const playersInTier = groupedPlayers[tier];
        if (playersInTier.length === 0) return null;

        const info = tierInfo[tier];

        return (
          <motion.section
            key={tier}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: tierIndex * 0.1 }}
          >
            {/* Tier Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className={`bg-gradient-to-r ${info.color} rounded-lg px-4 py-2`}>
                <span className="text-white font-bold text-lg tracking-wider">{tier}</span>
              </div>
              <div>
                <h3 className="text-white font-semibold">{info.name}</h3>
                <p className="text-gray-400 text-sm">{info.points} Points</p>
              </div>
              <div className="flex-1 h-px bg-gradient-to-r from-gray-700 to-transparent" />
              <span className="text-gray-500 text-sm">{playersInTier.length} player{playersInTier.length !== 1 ? 's' : ''}</span>
            </div>

            {/* Players Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {playersInTier.map((player, index) => (
                <motion.div
                  key={player.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <PlayerCard player={player} tier={tier} gamemode={gamemode} />
                </motion.div>
              ))}
            </div>
          </motion.section>
        );
      })}
    </div>
  );
}
