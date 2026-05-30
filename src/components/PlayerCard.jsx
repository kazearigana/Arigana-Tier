import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, ChevronRight } from 'lucide-react';

const tierColors = {
  HT1: 'from-yellow-400 to-amber-500',
  LT1: 'from-yellow-500 to-orange-500',
  HT2: 'from-purple-400 to-violet-500',
  LT2: 'from-purple-500 to-pink-500',
  HT3: 'from-cyan-400 to-blue-500',
  LT3: 'from-cyan-500 to-teal-500',
  HT4: 'from-green-400 to-emerald-500',
  LT4: 'from-green-500 to-lime-500',
  HT5: 'from-gray-400 to-slate-500',
  LT5: 'from-gray-500 to-zinc-500',
};

const tierBorders = {
  HT1: 'border-yellow-500/50 shadow-yellow-500/20',
  LT1: 'border-orange-500/50 shadow-orange-500/20',
  HT2: 'border-purple-500/50 shadow-purple-500/20',
  LT2: 'border-pink-500/50 shadow-pink-500/20',
  HT3: 'border-cyan-500/50 shadow-cyan-500/20',
  LT3: 'border-teal-500/50 shadow-teal-500/20',
  HT4: 'border-green-500/50 shadow-green-500/20',
  LT4: 'border-lime-500/50 shadow-lime-500/20',
  HT5: 'border-gray-500/50 shadow-gray-500/20',
  LT5: 'border-zinc-500/50 shadow-zinc-500/20',
};

export default function PlayerCard({ player, tier, showGamemode = false, gamemode = '' }) {
  const currentTier = tier || player?.tiers?.[gamemode] || 'LT5';
  const colorClass = tierColors[currentTier] || tierColors.LT5;
  const borderClass = tierBorders[currentTier] || tierBorders.LT5;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Link
        to={`/player/${player.id}`}
        className={`block bg-gray-800/80 backdrop-blur-sm rounded-xl border-2 ${borderClass} shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group`}
      >
        {/* Tier Badge */}
        <div className={`bg-gradient-to-r ${colorClass} py-2 px-4 flex items-center justify-between`}>
          <span className="text-white font-bold text-sm tracking-wider">{currentTier}</span>
          {showGamemode && gamemode && (
            <span className="text-white/80 text-xs uppercase">{gamemode}</span>
          )}
        </div>

        <div className="p-4">
          {/* Player Avatar/Skin */}
          <div className="relative mx-auto w-24 h-24 mb-4">
            {player.skinUrl ? (
              <img
                src={player.skinUrl}
                alt={`${player.gamertag} skin`}
                className="w-full h-full object-contain rounded-lg"
                crossOrigin="anonymous"
              />
            ) : (
              <div className="w-full h-full bg-gray-700 rounded-lg flex items-center justify-center">
                <User className="w-12 h-12 text-gray-500" />
              </div>
            )}
            {/* Glow effect */}
            <div className={`absolute inset-0 bg-gradient-to-r ${colorClass} opacity-20 rounded-lg blur-xl -z-10`} />
          </div>

          {/* Player Info */}
          <div className="text-center">
            <h3 className="text-white font-bold text-lg mb-1 group-hover:text-cyan-400 transition-colors">
              {player.gamertag}
            </h3>
            {player.bio && (
              <p className="text-gray-400 text-sm line-clamp-2 mb-3">
                {player.bio}
              </p>
            )}
          </div>

          {/* View Profile Button */}
          <div className="flex items-center justify-center text-cyan-400 text-sm group-hover:text-cyan-300 transition-colors">
            <span>View Profile</span>
            <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
