import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Trophy, Shield, Swords, Users, ChevronRight, Star, 
  Zap, Target, Crown, Flame, Award
} from 'lucide-react';
import { usePlayers } from '../context/PlayersContext';

const gamemodes = [
  { name: 'Sumo', path: '/sumo', icon: Users, color: 'from-red-500 to-orange-500' },
  { name: 'SMP', path: '/smp', icon: Shield, color: 'from-green-500 to-emerald-500' },
  { name: 'Spearmace', path: '/spearmace', icon: Swords, color: 'from-purple-500 to-violet-500' },
  { name: 'Sword', path: '/sword', icon: Swords, color: 'from-blue-500 to-cyan-500' },
  { name: 'Mace', path: '/mace', icon: Shield, color: 'from-yellow-500 to-amber-500' },
  { name: 'UHC', path: '/uhc', icon: Trophy, color: 'from-pink-500 to-rose-500' },
  { name: 'NethPot', path: '/nethpot', icon: Flame, color: 'from-orange-500 to-red-500' },
  { name: 'Vanilla', path: '/vanilla', icon: Target, color: 'from-teal-500 to-cyan-500' },
  { name: 'DMPot', path: '/dmpot', icon: Zap, color: 'from-indigo-500 to-purple-500' },
];

const stats = [
  { label: 'Active Players', icon: Users },
  { label: 'Game Modes', value: '9', icon: Swords },
  { label: 'Tier Ranks', value: '10', icon: Award },
  { label: 'Top Tier', value: 'HT1', icon: Crown },
];

export default function Home() {
  const { players, loading } = usePlayers();

  const playerCount = players.length;
  const topPlayers = [...players]
    .sort((a, b) => {
      const getPoints = (p) => {
        const tierPoints = { HT1: 1000, LT1: 900, HT2: 800, LT2: 700, HT3: 600, LT3: 500, HT4: 400, LT4: 300, HT5: 200, LT5: 100 };
        let total = 0;
        if (p.tiers) {
          Object.values(p.tiers).forEach(tier => {
            total += tierPoints[tier] || 0;
          });
        }
        return total;
      };
      return getPoints(b) - getPoints(a);
    })
    .slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-900 to-gray-950">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMjIiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIxIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Logo/Badge */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-500 to-green-500 flex items-center justify-center shadow-2xl shadow-cyan-500/30">
                  <Trophy className="w-14 h-14 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                  <Star className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold mb-6 font-display">
              <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-green-400 bg-clip-text text-transparent">
                ARIGANA
              </span>
              <br />
              <span className="text-white">TIER</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl sm:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              The Ultimate Minecraft Bedrock PvP Ranking System.
              <br className="hidden sm:block" />
              Compete. Climb. Conquer.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/leaderboard"
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-green-500 text-white font-bold rounded-xl hover:from-cyan-400 hover:to-green-400 transition-all duration-300 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 flex items-center justify-center gap-2"
              >
                <Trophy className="w-5 h-5" />
                View Leaderboard
              </Link>
              <Link
                to="/sumo"
                className="px-8 py-4 bg-gray-800 text-white font-bold rounded-xl hover:bg-gray-700 transition-all duration-300 border border-gray-700 hover:border-cyan-500/50 flex items-center justify-center gap-2"
              >
                <Swords className="w-5 h-5" />
                Explore Gamemodes
              </Link>
            </div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <div className="w-6 h-10 rounded-full border-2 border-cyan-500/50 flex items-start justify-center p-2">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="w-1.5 h-1.5 bg-cyan-400 rounded-full"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-900/50 border-y border-cyan-500/10">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              const value = stat.label === 'Active Players' ? playerCount.toString() : stat.value;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-cyan-500/10 hover:border-cyan-500/30 transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-green-500/20 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-white">{loading ? '...' : value}</div>
                      <div className="text-gray-400 text-sm">{stat.label}</div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Gamemodes Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-white mb-4 font-display">Game Modes</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Explore our competitive rankings across 9 different PvP game modes
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {gamemodes.map((mode, index) => {
              const Icon = mode.icon;
              return (
                <motion.div
                  key={mode.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    to={mode.path}
                    className="group block bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-cyan-500/30 transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${mode.color} flex items-center justify-center shadow-lg`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                          {mode.name}
                        </h3>
                        <p className="text-gray-500 text-sm">View Rankings</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-cyan-400 text-sm">
                      <span>Explore Tier List</span>
                      <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Top Players Section */}
      {topPlayers.length > 0 && (
        <section className="py-20 bg-gray-900/50 border-t border-cyan-500/10">
          <div className="max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold text-white mb-4 font-display">Top Players</h2>
              <p className="text-gray-400">The highest-ranked competitors in ARIGANA TIER</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {topPlayers.map((player, index) => (
                <motion.div
                  key={player.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={`/player/${player.id}`}
                    className="block bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-yellow-500/20 hover:border-yellow-500/50 transition-all duration-300 hover:-translate-y-1 text-center"
                  >
                    <div className="relative mx-auto w-20 h-20 mb-4">
                      {player.skinUrl ? (
                        <img
                          src={player.skinUrl}
                          alt={player.gamertag}
                          className="w-full h-full object-contain rounded-lg"
                          crossOrigin="anonymous"
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-700 rounded-lg flex items-center justify-center">
                          <Users className="w-10 h-10 text-gray-500" />
                        </div>
                      )}
                      <div className={`absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                        index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : 'bg-amber-600'
                      }`}>
                        #{index + 1}
                      </div>
                    </div>
                    <h3 className="text-white font-bold text-lg">{player.gamertag}</h3>
                    <p className="text-gray-400 text-sm">{player.bio || 'No bio'}</p>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-10">
              <Link
                to="/leaderboard"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-800 text-cyan-400 font-semibold rounded-xl hover:bg-gray-700 transition-all border border-cyan-500/30"
              >
                View Full Leaderboard
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="py-10 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-green-500 flex items-center justify-center">
              <Trophy className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-white font-display">ARIGANA TIER</span>
          </div>
          <p className="text-gray-500 text-sm">
            The Ultimate Minecraft Bedrock PvP Ranking System
          </p>
          <p className="text-gray-600 text-xs mt-4">
            &copy; {new Date().getFullYear()} ARIGANA TIER. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
