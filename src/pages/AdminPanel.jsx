import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, Lock, Users, Plus, Edit2, Trash2, Save, X, 
  Search, LogOut, AlertCircle, CheckCircle, User, Loader2
} from 'lucide-react';
import { usePlayers } from '../context/PlayersContext';
import SkinUploader from '../components/SkinUploader';

const ADMIN_PASSWORD = 'TheCouncilMP+';

const tiers = ['HT1', 'LT1', 'HT2', 'LT2', 'HT3', 'LT3', 'HT4', 'LT4', 'HT5', 'LT5'];
const gamemodes = ['sumo', 'smp', 'spearmace', 'sword', 'mace', 'uhc', 'nethpot', 'vanilla', 'dmpot'];

const emptyPlayer = {
  gamertag: '',
  bio: '',
  skinUrl: '',
  tiers: {},
  promotionHistory: []
};

export default function AdminPanel() {
  const { players, loading, addPlayer, updatePlayer, deletePlayer } = usePlayers();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [editingPlayer, setEditingPlayer] = useState(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [formData, setFormData] = useState(emptyPlayer);
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState(null);
  const [newHistoryEntry, setNewHistoryEntry] = useState('');

  // Check session storage for auth
  useEffect(() => {
    const auth = sessionStorage.getItem('arigana_admin_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem('arigana_admin_auth', 'true');
      setPasswordError('');
    } else {
      setPasswordError('Invalid password');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('arigana_admin_auth');
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const filteredPlayers = players.filter(player =>
    player.gamertag.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEdit = (player) => {
    setEditingPlayer(player.id);
    setFormData({
      gamertag: player.gamertag || '',
      bio: player.bio || '',
      skinUrl: player.skinUrl || '',
      tiers: { ...player.tiers } || {},
      promotionHistory: [...(player.promotionHistory || [])]
    });
    setIsAddingNew(false);
  };

  const handleAddNew = () => {
    setIsAddingNew(true);
    setEditingPlayer(null);
    setFormData({ ...emptyPlayer, tiers: {}, promotionHistory: [] });
  };

  const handleCancel = () => {
    setEditingPlayer(null);
    setIsAddingNew(false);
    setFormData(emptyPlayer);
    setNewHistoryEntry('');
  };

  const handleSave = async () => {
    if (!formData.gamertag.trim()) {
      showNotification('Gamertag is required', 'error');
      return;
    }

    setSaving(true);
    try {
      if (isAddingNew) {
        await addPlayer(formData);
        showNotification('Player added successfully!');
      } else if (editingPlayer) {
        await updatePlayer(editingPlayer, formData);
        showNotification('Player updated successfully!');
      }
      handleCancel();
    } catch (error) {
      console.error('Save error:', error);
      showNotification('Failed to save player', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (playerId, gamertag) => {
    if (window.confirm(`Are you sure you want to delete ${gamertag}? This action cannot be undone.`)) {
      try {
        await deletePlayer(playerId);
        showNotification('Player deleted successfully!');
        if (editingPlayer === playerId) {
          handleCancel();
        }
      } catch (error) {
        console.error('Delete error:', error);
        showNotification('Failed to delete player', 'error');
      }
    }
  };

  const handleTierChange = (gamemode, tier) => {
    setFormData(prev => ({
      ...prev,
      tiers: {
        ...prev.tiers,
        [gamemode]: tier || undefined
      }
    }));
  };

  const handleAddHistoryEntry = () => {
    if (newHistoryEntry.trim()) {
      const entry = {
        description: newHistoryEntry.trim(),
        date: new Date().toLocaleDateString()
      };
      setFormData(prev => ({
        ...prev,
        promotionHistory: [entry, ...(prev.promotionHistory || [])]
      }));
      setNewHistoryEntry('');
    }
  };

  const handleRemoveHistoryEntry = (index) => {
    setFormData(prev => ({
      ...prev,
      promotionHistory: prev.promotionHistory.filter((_, i) => i !== index)
    }));
  };

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md px-4"
        >
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-cyan-500/20">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-green-500 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-cyan-500/30">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white mb-2">Admin Panel</h1>
              <p className="text-gray-400">Enter the admin password to continue</p>
            </div>

            <form onSubmit={handleLogin}>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full pl-10 pr-4 py-3 bg-gray-700/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>
                {passwordError && (
                  <p className="mt-2 text-red-400 text-sm flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {passwordError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-green-500 text-white font-bold rounded-xl hover:from-cyan-400 hover:to-green-400 transition-all shadow-lg shadow-cyan-500/30"
              >
                Login
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    );
  }

  // Admin Dashboard
  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Notification */}
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-24 right-4 z-50 px-4 py-3 rounded-xl flex items-center gap-2 shadow-lg ${
              notification.type === 'error' 
                ? 'bg-red-500/90 text-white' 
                : 'bg-green-500/90 text-white'
            }`}
          >
            {notification.type === 'error' ? (
              <AlertCircle className="w-5 h-5" />
            ) : (
              <CheckCircle className="w-5 h-5" />
            )}
            {notification.message}
          </motion.div>
        )}

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Admin Panel</h1>
            <p className="text-gray-400">Manage players, tiers, and rankings</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleAddNew}
              className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-green-500 text-white font-semibold rounded-xl hover:from-cyan-400 hover:to-green-400 transition-all flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add Player
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-gray-700 text-gray-300 font-semibold rounded-xl hover:bg-gray-600 transition-all flex items-center gap-2"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Player List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-1"
          >
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 overflow-hidden">
              <div className="p-4 border-b border-gray-700/50">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search players..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="max-h-[600px] overflow-y-auto">
                {loading ? (
                  <div className="p-8 text-center">
                    <Loader2 className="w-8 h-8 text-cyan-400 animate-spin mx-auto mb-2" />
                    <p className="text-gray-400">Loading players...</p>
                  </div>
                ) : filteredPlayers.length === 0 ? (
                  <div className="p-8 text-center">
                    <Users className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                    <p className="text-gray-400">
                      {searchQuery ? 'No players found' : 'No players yet'}
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-700/50">
                    {filteredPlayers.map(player => (
                      <div
                        key={player.id}
                        className={`p-4 hover:bg-gray-700/30 transition-colors cursor-pointer ${
                          editingPlayer === player.id ? 'bg-cyan-500/10 border-l-2 border-cyan-500' : ''
                        }`}
                        onClick={() => handleEdit(player)}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-700 flex-shrink-0">
                            {player.skinUrl ? (
                              <img
                                src={player.skinUrl}
                                alt={player.gamertag}
                                className="w-full h-full object-contain"
                                crossOrigin="anonymous"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <User className="w-5 h-5 text-gray-500" />
                              </div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-white font-medium truncate">{player.gamertag}</div>
                            <div className="text-gray-500 text-sm">
                              {player.tiers ? Object.keys(player.tiers).length : 0} gamemodes
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEdit(player);
                              }}
                              className="p-1 text-gray-400 hover:text-cyan-400 transition-colors"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(player.id, player.gamertag);
                              }}
                              className="p-1 text-gray-400 hover:text-red-400 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Edit Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            {(editingPlayer || isAddingNew) ? (
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-white">
                    {isAddingNew ? 'Add New Player' : 'Edit Player'}
                  </h2>
                  <button
                    onClick={handleCancel}
                    className="p-2 text-gray-400 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Basic Info */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Gamertag *
                      </label>
                      <input
                        type="text"
                        value={formData.gamertag}
                        onChange={(e) => setFormData(prev => ({ ...prev, gamertag: e.target.value }))}
                        placeholder="Enter gamertag"
                        className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                    <div>
                      <SkinUploader
                        currentSkinUrl={formData.skinUrl}
                        onUpload={(url) => setFormData(prev => ({ ...prev, skinUrl: url }))}
                        playerId={editingPlayer || 'new'}
                      />
                    </div>
                  </div>

                  {/* Bio */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Bio
                    </label>
                    <textarea
                      value={formData.bio}
                      onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                      placeholder="Enter player bio..."
                      rows={3}
                      className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 resize-none"
                    />
                  </div>

                  {/* Gamemode Tiers */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-3">
                      Gamemode Tiers
                    </label>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {gamemodes.map(gamemode => (
                        <div key={gamemode} className="flex items-center gap-2">
                          <span className="text-gray-400 text-sm capitalize w-20">{gamemode}</span>
                          <select
                            value={formData.tiers?.[gamemode] || ''}
                            onChange={(e) => handleTierChange(gamemode, e.target.value)}
                            className="flex-1 px-3 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                          >
                            <option value="">Not Ranked</option>
                            {tiers.map(tier => (
                              <option key={tier} value={tier}>{tier}</option>
                            ))}
                          </select>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Promotion History */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-3">
                      Promotion History
                    </label>
                    <div className="flex gap-2 mb-3">
                      <input
                        type="text"
                        value={newHistoryEntry}
                        onChange={(e) => setNewHistoryEntry(e.target.value)}
                        placeholder="e.g., Promoted to HT2 in Sumo"
                        className="flex-1 px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500"
                        onKeyPress={(e) => e.key === 'Enter' && handleAddHistoryEntry()}
                      />
                      <button
                        type="button"
                        onClick={handleAddHistoryEntry}
                        className="px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                    {formData.promotionHistory && formData.promotionHistory.length > 0 && (
                      <div className="space-y-2 max-h-40 overflow-y-auto">
                        {formData.promotionHistory.map((entry, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-2 px-3 py-2 bg-gray-700/30 rounded-lg"
                          >
                            <span className="flex-1 text-gray-300 text-sm">
                              {typeof entry === 'string' ? entry : entry.description}
                            </span>
                            {entry.date && (
                              <span className="text-gray-500 text-xs">{entry.date}</span>
                            )}
                            <button
                              type="button"
                              onClick={() => handleRemoveHistoryEntry(index)}
                              className="text-gray-400 hover:text-red-400 transition-colors"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-4 border-t border-gray-700/50">
                    <button
                      onClick={handleSave}
                      disabled={saving}
                      className="flex-1 py-3 bg-gradient-to-r from-cyan-500 to-green-500 text-white font-bold rounded-xl hover:from-cyan-400 hover:to-green-400 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {saving ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <Save className="w-5 h-5" />
                      )}
                      {saving ? 'Saving...' : (isAddingNew ? 'Add Player' : 'Save Changes')}
                    </button>
                    <button
                      onClick={handleCancel}
                      className="px-6 py-3 bg-gray-700 text-gray-300 font-semibold rounded-xl hover:bg-gray-600 transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-12 text-center">
                <Users className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-400 mb-2">Select a Player</h3>
                <p className="text-gray-500 mb-6">
                  Choose a player from the list to edit, or add a new player.
                </p>
                <button
                  onClick={handleAddNew}
                  className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-green-500 text-white font-bold rounded-xl hover:from-cyan-400 hover:to-green-400 transition-all flex items-center gap-2 mx-auto"
                >
                  <Plus className="w-5 h-5" />
                  Add New Player
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
