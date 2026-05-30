import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PlayersProvider } from './context/PlayersContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Leaderboard from './pages/Leaderboard';
import PlayerProfile from './pages/PlayerProfile';
import GamemodePage from './pages/GamemodePage';
import AdminPanel from './pages/AdminPanel';

const gamemodes = ['sumo', 'smp', 'spearmace', 'sword', 'mace', 'uhc', 'nethpot', 'vanilla', 'dmpot'];

export default function App() {
  return (
    <PlayersProvider>
      <Router>
        <div className="min-h-screen bg-gray-900 text-white">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/player/:id" element={<PlayerProfile />} />
            <Route path="/admin" element={<AdminPanel />} />
            {gamemodes.map(mode => (
              <Route 
                key={mode} 
                path={`/${mode}`} 
                element={<GamemodePage />} 
              />
            ))}
          </Routes>
        </div>
      </Router>
    </PlayersProvider>
  );
}
