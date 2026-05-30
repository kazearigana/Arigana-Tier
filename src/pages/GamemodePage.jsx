import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Trophy, Users, Shield, Swords, Flame, Target, Zap, Crown
} from 'lucide-react';
import { usePlayers } from '../context/PlayersContext';
import TierSection from '../components/TierSection';

const gamemodeInfo = {
  sumo: { 
    name: 'Sumo', 
    description: 'Push your opponents off the platform in this intense PvP mode',
    icon: Users,
    color: 'from-red-500 to-orange-500'
  },
  smp: { 
    name: 'SMP', 
    description: 'Survival Multiplayer PvP rankings',
    icon: Shield,
    color: 'from-green-500 to-emerald-500'
  },
  spearmace: { 
    name: 'Spearmace', 
    description: 'Master the spear and mace combat style',
    icon: Swords,
    color: 'from-purple-500 to-violet-500'
  },
  sword: { 
    name: 'Sword', 
    description: 'Classic sword combat rankings',
    icon: Swords,
    color: 'from-blue-500 to-cyan-500'
  },
  mace: { 
    name: 'Mace', 
    description: 'Heavy weapon combat specialists',
    icon: Shield,
    color: 'from-yellow-500 to-amber-500'
  },
  uhc: { 
    name: 'UHC', 
    description: 'Ultra Hardcore PvP mode rankings',
    icon: Trophy,
    color: 'from-pink-500 to-rose-500'
  },
  nethpot: { 
    name: 'NethPot', 
    description: 'Nether Potion PvP combat rankings',
    icon: Flame,
    color: 'from-orange-500 to-red-500'
  },
  vanilla: { 
    name: 'Vanilla', 
    description: 'Pure vanilla Minecraft PvP rankings',
    icon: Target,
    color: 'from-teal-500 to-cyan-500'
  },
  dmpot: { 
    name: 'DMPot', 
    description: 'Diamond Potion PvP combat rankings',
    icon: Zap,
    color: 'from-indigo-500 to-purple-500'
  },
};

export default function GamemodePage() {
  const { gamemode } = useParams();
  const { players, loading } = usePlayers();

  const info = gamemodeInfo[gamemode] || {
    name: gamemode?.charAt(0).toUpperCase() + gamemode?.slice(1) || 'Unknown',
    description: 'Game mode rankings',
    icon: Trophy,
    color: 'from-cyan-500 to-green-500'
  };

  const Icon = info.icon;

  // Filter players who have a tier in this gamemode
  const gamemodePlayers = players.filter(p => p.tiers && p.tiers[gamemode]);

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
            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${info.color} flex items-center justify-center shadow-lg`}>
              <Icon className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 font-display">
            {info.name}
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            {info.description}
          </p>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 mt-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">{gamemodePlayers.length}</div>
              <div className="text-gray-500 text-sm">Players Ranked</div>
            </div>
            <div className="w-px h-12 bg-gray-700" />
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-400">10</div>
              <div className="text-gray-500 text-sm">Tier Levels</div>
            </div>
          </div>
        </motion.div>

        {/* Loading State */}
        {loading ? (
          <div className="text-center py-20">
            <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-400">Loading players...</p>
          </div>
        ) : (
          <TierSection players={players} gamemode={gamemode} />
        )}
      </div>
    </div>
  );
}
