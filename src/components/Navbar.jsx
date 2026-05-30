import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Trophy, Shield, Swords, Users, Home, Crown } from 'lucide-react';

const gamemodes = [
  { name: 'Sumo', path: '/sumo', icon: Users },
  { name: 'SMP', path: '/smp', icon: Shield },
  { name: 'Spearmace', path: '/spearmace', icon: Swords },
  { name: 'Sword', path: '/sword', icon: Swords },
  { name: 'Mace', path: '/mace', icon: Shield },
  { name: 'UHC', path: '/uhc', icon: Trophy },
  { name: 'NethPot', path: '/nethpot', icon: Crown },
  { name: 'Vanilla', path: '/vanilla', icon: Shield },
  { name: 'DMPot', path: '/dmpot', icon: Swords },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [showGamemodes, setShowGamemodes] = React.useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-md border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-green-500 flex items-center justify-center transform group-hover:scale-110 transition-transform">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent font-display">
              ARIGANA TIER
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2 ${
                isActive('/') 
                  ? 'bg-cyan-500/20 text-cyan-400' 
                  : 'text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Home className="w-4 h-4" />
              Home
            </Link>

            {/* Gamemodes Dropdown */}
            <div className="relative" onMouseEnter={() => setShowGamemodes(true)} onMouseLeave={() => setShowGamemodes(false)}>
              <button className="px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-300 flex items-center gap-2">
                <Swords className="w-4 h-4" />
                Gamemodes
                <svg className={`w-4 h-4 transition-transform ${showGamemodes ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {showGamemodes && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-gray-800 rounded-xl border border-cyan-500/20 shadow-2xl shadow-cyan-500/10 overflow-hidden">
                  {gamemodes.map((mode) => {
                    const Icon = mode.icon;
                    return (
                      <Link
                        key={mode.path}
                        to={mode.path}
                        className={`flex items-center gap-3 px-4 py-3 transition-all duration-200 ${
                          isActive(mode.path)
                            ? 'bg-cyan-500/20 text-cyan-400'
                            : 'text-gray-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {mode.name}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              to="/leaderboard"
              className={`px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2 ${
                isActive('/leaderboard')
                  ? 'bg-cyan-500/20 text-cyan-400'
                  : 'text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Trophy className="w-4 h-4" />
              Leaderboard
            </Link>

            <Link
              to="/admin"
              className={`px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2 ${
                isActive('/admin')
                  ? 'bg-green-500/20 text-green-400'
                  : 'text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Shield className="w-4 h-4" />
              Admin
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-all"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-gray-800/95 backdrop-blur-md border-t border-cyan-500/20">
          <div className="px-4 py-4 space-y-2">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive('/') ? 'bg-cyan-500/20 text-cyan-400' : 'text-gray-300 hover:bg-white/5'
              }`}
            >
              <Home className="w-5 h-5" />
              Home
            </Link>
            
            <div className="text-xs uppercase tracking-wider text-gray-500 px-4 pt-2">Gamemodes</div>
            {gamemodes.map((mode) => {
              const Icon = mode.icon;
              return (
                <Link
                  key={mode.path}
                  to={mode.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive(mode.path) ? 'bg-cyan-500/20 text-cyan-400' : 'text-gray-300 hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {mode.name}
                </Link>
              );
            })}

            <Link
              to="/leaderboard"
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive('/leaderboard') ? 'bg-cyan-500/20 text-cyan-400' : 'text-gray-300 hover:bg-white/5'
              }`}
            >
              <Trophy className="w-5 h-5" />
              Leaderboard
            </Link>

            <Link
              to="/admin"
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive('/admin') ? 'bg-green-500/20 text-green-400' : 'text-gray-300 hover:bg-white/5'
              }`}
            >
              <Shield className="w-5 h-5" />
              Admin
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
