import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  User, Trophy, ChevronLeft, Calendar, Award, 
  Swords, Shield, Star, Clock, TrendingUp
} from 'lucide-react';
import { usePlayers } from '../context/PlayersContext';

const tierPoints = {
  HT1: 1000, LT1: 900, HT2: 800, LT2: 700, HT3: 600,
  LT3: 500, HT4: 400, LT4: 300, HT5: 200, LT5: 100
};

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

const gamemodeIcons = {
  sumo: Users,
  smp: Shield,
  spearmace: Swords,
  sword: Swords,
  mace: Shield,
  uhc: Trophy,
  nethpot: Flame,
  vanilla: Target,
  dmpot: Zap,
};

import { Users, Flame, Target, Zap } from 'lucide-react';

export default function PlayerProfile() {
  const { id } = useParams();
  const { players, loading } = usePlayers();

  const player = players.find(p => p.id === id);

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading player data...</p>
        </div>
      </div>
    );
  }

  if (!player) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <User className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Player Not Found</h2>
          <p className="text-gray-400 mb-6">This player does not exist or has been removed.</p>
          <Link
            to="/leaderboard"
            className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 text-white rounded-xl hover:bg-cyan-600 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Leaderboard
          </Link>
        </div>
      </div>
    );
  }

  const totalPoints = player.tiers 
    ? Object.values(player.tiers).reduce((sum, tier) => sum + (tierPoints[tier] || 0), 0)
    : 0;

  const highestTier = player.tiers 
    ? Object.values(player.tiers).reduce((highest, tier) => {
        const currentPoints = tierPoints[tier] || 0;
        const highestPoints = tierPoints[highest] || 0;
        return currentPoints > highestPoints ? tier : highest;
      }, 'LT5')
    : null;

  const gamemodesRanked = player.tiers ? Object.keys(player.tiers).length : 0;

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-5xl mx-auto px-4">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            to="/leaderboard"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Leaderboard
          </Link>
        </motion.div>

        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-3xl border border-cyan-500/20 overflow-hidden mb-8"
        >
          {/* Banner */}
          <div className="h-32 bg-gradient-to-r from-cyan-500/20 via-green-500/20 to-cyan-500/20 relative">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMSIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
          </div>

          <div className="px-6 pb-6 -mt-16">
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6">
              {/* Avatar */}
              <div className="relative">
                <div className="w-32 h-32 rounded-2xl overflow-hidden bg-gray-700 border-4 border-gray-800 shadow-2xl">
                  {player.skinUrl ? (
                    <img
                      src={player.skinUrl}
                      alt={player.gamertag}
                      className="w-full h-full object-contain"
                      crossOrigin="anonymous"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <User className="w-16 h-16 text-gray-500" />
                    </div>
                  )}
                </div>
                {highestTier && (
                  <div className={`absolute -bottom-2 -right-2 px-3 py-1 rounded-lg bg-gradient-to-r ${tierColors[highestTier]} text-white text-sm font-bold shadow-lg`}>
                    {highestTier}
                  </div>
                )}
              </div>

              {/* Player Info */}
              <div className="flex-1 text-center sm:text-left">
                <h1 className="text-3xl font-bold text-white mb-2">{player.gamertag}</h1>
                <p className="text-gray-400 max-w-lg">{player.bio || 'No bio available'}</p>
              </div>

              {/* Total Points */}
              <div className="text-center sm:text-right">
                <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent">
                  {totalPoints.toLocaleString()}
                </div>
                <div className="text-gray-500 text-sm uppercase tracking-wider">Total Points</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                <Trophy className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <div className="text-xl font-bold text-white">{totalPoints}</div>
                <div className="text-gray-500 text-xs">Total Points</div>
              </div>
            </div>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                <Swords className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <div className="text-xl font-bold text-white">{gamemodesRanked}</div>
                <div className="text-gray-500 text-xs">Gamemodes</div>
              </div>
            </div>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                <Star className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <div className="text-xl font-bold text-white">{highestTier || 'N/A'}</div>
                <div className="text-gray-500 text-xs">Highest Tier</div>
              </div>
            </div>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <Award className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <div className="text-xl font-bold text-white">
                  {gamemodesRanked > 0 ? Math.round(totalPoints / gamemodesRanked) : 0}
                </div>
                <div className="text-gray-500 text-xs">Avg. Points</div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Gamemode Tiers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
          >
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Swords className="w-5 h-5 text-cyan-400" />
              Gamemode Rankings
            </h2>

            {player.tiers && Object.keys(player.tiers).length > 0 ? (
              <div className="space-y-3">
                {Object.entries(player.tiers).map(([gamemode, tier]) => {
                  const Icon = gamemodeIcons[gamemode] || Swords;
                  const points = tierPoints[tier] || 0;
                  const colorClass = tierColors[tier] || tierColors.LT5;

                  return (
                    <Link
                      key={gamemode}
                      to={`/${gamemode}`}
                      className="flex items-center gap-4 p-3 bg-gray-700/30 rounded-xl hover:bg-gray-700/50 transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gray-600/50 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-gray-300" />
                      </div>
                      <div className="flex-1">
                        <div className="text-white font-medium capitalize group-hover:text-cyan-400 transition-colors">
                          {gamemode}
                        </div>
                        <div className="text-gray-500 text-sm">{points} points</div>
                      </div>
                      <div className={`px-3 py-1 rounded-lg bg-gradient-to-r ${colorClass} text-white text-sm font-bold`}>
                        {tier}
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <Swords className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-400">No gamemode rankings yet</p>
              </div>
            )}
          </motion.div>

          {/* Promotion History */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
          >
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              Promotion History
            </h2>

            {player.promotionHistory && player.promotionHistory.length > 0 ? (
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {player.promotionHistory.map((entry, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-3 bg-gray-700/30 rounded-xl"
                  >
                    <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-5 h-5 text-green-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm">{entry.description || entry}</p>
                      {entry.date && (
                        <div className="flex items-center gap-1 text-gray-500 text-xs mt-1">
                          <Calendar className="w-3 h-3" />
                          {entry.date}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Clock className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-400">No promotion history yet</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
