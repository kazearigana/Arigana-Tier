import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Trophy, Search, ChevronUp, ChevronDown, Medal, 
  Users, Crown, Award, Star, Filter
} from 'lucide-react';
import { usePlayers } from '../context/PlayersContext';

const tierPoints = {
  HT1: 1000, LT1: 900, HT2: 800, LT2: 700, HT3: 600,
  LT3: 500, HT4: 400, LT4: 300, HT5: 200, LT5: 100
};

const gamemodes = ['sumo', 'smp', 'spearmace', 'sword', 'mace', 'uhc', 'nethpot', 'vanilla', 'dmpot'];

const getRankIcon = (rank) => {
  if (rank === 1) return <Crown className="w-6 h-6 text-yellow-400" />;
  if (rank === 2) return <Medal className="w-6 h-6 text-gray-300" />;
  if (rank === 3) return <Medal className="w-6 h-6 text-amber-600" />;
  return <span className="text-gray-400 font-mono">#{rank}</span>;
};

const getRankBg = (rank) => {
  if (rank === 1) return 'bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border-yellow-500/30';
  if (rank === 2) return 'bg-gradient-to-r from-gray-400/20 to-slate-400/20 border-gray-400/30';
  if (rank === 3) return 'bg-gradient-to-r from-amber-600/20 to-orange-600/20 border-amber-600/30';
  return 'bg-gray-800/50 border-gray-700/50';
};

export default function Leaderboard() {
  const { players, loading } = usePlayers();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('total');
  const [sortOrder, setSortOrder] = useState('desc');
  const [filterGamemode, setFilterGamemode] = useState('all');

  const calculateTotalPoints = (player) => {
    if (!player.tiers) return 0;
    return Object.values(player.tiers).reduce((total, tier) => {
      return total + (tierPoints[tier] || 0);
    }, 0);
  };

  const calculateGamemodePoints = (player, gamemode) => {
    if (!player.tiers || !player.tiers[gamemode]) return 0;
    return tierPoints[player.tiers[gamemode]] || 0;
  };

  const rankedPlayers = useMemo(() => {
    let filtered = players.filter(player => 
      player.gamertag.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Sort players
    filtered.sort((a, b) => {
      let aValue, bValue;
      
      if (sortBy === 'total') {
        aValue = calculateTotalPoints(a);
        bValue = calculateTotalPoints(b);
      } else if (sortBy === 'name') {
        aValue = a.gamertag.toLowerCase();
        bValue = b.gamertag.toLowerCase();
        return sortOrder === 'asc' 
          ? aValue.localeCompare(bValue) 
          : bValue.localeCompare(aValue);
      } else {
        // Sort by specific gamemode
        aValue = calculateGamemodePoints(a, sortBy);
        bValue = calculateGamemodePoints(b, sortBy);
      }

      return sortOrder === 'desc' ? bValue - aValue : aValue - bValue;
    });

    // Filter by gamemode if selected
    if (filterGamemode !== 'all') {
      filtered = filtered.filter(player => 
        player.tiers && player.tiers[filterGamemode]
      );
    }

    return filtered;
  }, [players, searchQuery, sortBy, sortOrder, filterGamemode]);

  const toggleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-green-500 flex items-center justify-center shadow-lg shadow-cyan-500/30">
              <Trophy className="w-9 h-9 text-white" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 font-display">
            Global Leaderboard
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Rankings based on total points across all game modes. 
            Each tier awards different points from HT1 (1000) to LT5 (100).
          </p>
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-4 mb-8 border border-gray-700/50"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search players..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-700/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>

            {/* Filter by Gamemode */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={filterGamemode}
                onChange={(e) => setFilterGamemode(e.target.value)}
                className="pl-10 pr-8 py-3 bg-gray-700/50 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-cyan-500 transition-colors appearance-none cursor-pointer"
              >
                <option value="all">All Gamemodes</option>
                {gamemodes.map(mode => (
                  <option key={mode} value={mode}>{mode.charAt(0).toUpperCase() + mode.slice(1)}</option>
                ))}
              </select>
            </div>

            {/* Sort Options */}
            <div className="flex gap-2">
              <button
                onClick={() => toggleSort('total')}
                className={`px-4 py-3 rounded-xl flex items-center gap-2 transition-all ${
                  sortBy === 'total' 
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' 
                    : 'bg-gray-700/50 text-gray-300 border border-gray-600 hover:bg-gray-700'
                }`}
              >
                <Award className="w-4 h-4" />
                Total
                {sortBy === 'total' && (
                  sortOrder === 'desc' ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />
                )}
              </button>
              <button
                onClick={() => toggleSort('name')}
                className={`px-4 py-3 rounded-xl flex items-center gap-2 transition-all ${
                  sortBy === 'name' 
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' 
                    : 'bg-gray-700/50 text-gray-300 border border-gray-600 hover:bg-gray-700'
                }`}
              >
                Name
                {sortBy === 'name' && (
                  sortOrder === 'desc' ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Leaderboard */}
        {loading ? (
          <div className="text-center py-20">
            <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-400">Loading leaderboard...</p>
          </div>
        ) : rankedPlayers.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <Users className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl text-gray-400">No players found</h3>
            <p className="text-gray-500 mt-2">
              {searchQuery ? 'Try a different search term' : 'No players have been ranked yet'}
            </p>
          </motion.div>
        ) : (
          <div className="space-y-3">
            {rankedPlayers.map((player, index) => {
              const rank = index + 1;
              const totalPoints = calculateTotalPoints(player);
              
              return (
                <motion.div
                  key={player.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.02 }}
                >
                  <Link
                    to={`/player/${player.id}`}
                    className={`block rounded-xl border p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${getRankBg(rank)}`}
                  >
                    <div className="flex items-center gap-4">
                      {/* Rank */}
                      <div className="w-12 h-12 rounded-xl bg-gray-700/50 flex items-center justify-center">
                        {getRankIcon(rank)}
                      </div>

                      {/* Player Info */}
                      <div className="flex items-center gap-4 flex-1 min-w-0">
                        {/* Avatar */}
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-700 flex-shrink-0">
                          {player.skinUrl ? (
                            <img
                              src={player.skinUrl}
                              alt={player.gamertag}
                              className="w-full h-full object-contain"
                              crossOrigin="anonymous"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Users className="w-6 h-6 text-gray-500" />
                            </div>
                          )}
                        </div>

                        {/* Name & Bio */}
                        <div className="min-w-0 flex-1">
                          <h3 className="text-white font-bold truncate">{player.gamertag}</h3>
                          <p className="text-gray-400 text-sm truncate">{player.bio || 'No bio'}</p>
                        </div>
                      </div>

                      {/* Tiers Preview (Desktop) */}
                      <div className="hidden md:flex items-center gap-2">
                        {player.tiers && Object.entries(player.tiers).slice(0, 3).map(([mode, tier]) => (
                          <div key={mode} className="text-center">
                            <div className="text-xs text-gray-500 uppercase">{mode}</div>
                            <div className="text-sm font-bold text-cyan-400">{tier}</div>
                          </div>
                        ))}
                        {player.tiers && Object.keys(player.tiers).length > 3 && (
                          <div className="text-gray-500 text-sm">+{Object.keys(player.tiers).length - 3}</div>
                        )}
                      </div>

                      {/* Total Points */}
                      <div className="text-right">
                        <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent">
                          {totalPoints.toLocaleString()}
                        </div>
                        <div className="text-gray-500 text-xs uppercase tracking-wider">Points</div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Points Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
        >
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-400" />
            Point System
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {Object.entries(tierPoints).map(([tier, points]) => (
              <div key={tier} className="text-center p-3 bg-gray-700/30 rounded-lg">
                <div className="text-white font-bold">{tier}</div>
                <div className="text-cyan-400 text-sm">{points} pts</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
