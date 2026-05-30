import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Shield,
  Lock,
  Plus,
  Edit2,
  Trash2,
  Upload,
  Save,
  X,
  Search,
  ChevronDown,
  AlertCircle,
} from 'lucide-react'
import { usePlayers } from '@/lib/players-context'
import {
  Player,
  GAMEMODES,
  TIERS,
  Tier,
  GamemodeId,
  PromotionHistoryEntry,
  TIER_COLORS,
} from '@/lib/constants'
import { cn } from '@/lib/utils'

const ADMIN_PASSWORD = 'TheCouncilMP+'

export function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      setError('')
    } else {
      setError('Invalid password')
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md"
        >
          <div className="bg-card border border-border rounded-2xl p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-cyan-500 to-emerald-500 rounded-xl flex items-center justify-center">
                <Shield className="w-8 h-8 text-background" />
              </div>
              <h1 className="font-display text-2xl font-bold text-foreground">
                Admin Panel
              </h1>
              <p className="text-muted-foreground mt-2">
                Enter password to access the admin panel
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 text-red-400 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 text-background font-bold rounded-xl hover:from-cyan-400 hover:to-cyan-500 transition-all"
              >
                Login
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    )
  }

  return <AdminDashboard />
}

function AdminDashboard() {
  const { players, loading, addPlayer, updatePlayer, deletePlayer, uploadSkin } = usePlayers()
  const [search, setSearch] = useState('')
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null)
  const [isAddingPlayer, setIsAddingPlayer] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const filteredPlayers = players.filter((p) =>
    p.gamertag.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground">
              Admin Panel
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage players, tiers, and rankings
            </p>
          </div>

          <button
            onClick={() => setIsAddingPlayer(true)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-background font-bold rounded-xl hover:from-emerald-400 hover:to-emerald-500 transition-all"
          >
            <Plus className="w-5 h-5" />
            Add Player
          </button>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search players..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>
        </motion.div>

        {/* Players Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card border border-border rounded-2xl overflow-hidden"
        >
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : filteredPlayers.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-secondary/50 border-b border-border">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-muted-foreground">
                      Player
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-muted-foreground">
                      Bio
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-muted-foreground">
                      Tiers
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-muted-foreground">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredPlayers.map((player) => (
                    <tr key={player.id} className="hover:bg-secondary/30">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg overflow-hidden border border-border">
                            {player.skinUrl ? (
                              <img
                                src={player.skinUrl}
                                alt={player.gamertag}
                                className="w-full h-full object-cover"
                                crossOrigin="anonymous"
                              />
                            ) : (
                              <div className="w-full h-full bg-secondary flex items-center justify-center">
                                <span className="text-sm font-bold text-muted-foreground">
                                  {player.gamertag.charAt(0).toUpperCase()}
                                </span>
                              </div>
                            )}
                          </div>
                          <span className="font-medium text-foreground">
                            {player.gamertag}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-muted-foreground line-clamp-1 max-w-[200px]">
                          {player.bio || '-'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1">
                          {Object.entries(player.tiers).slice(0, 3).map(([gamemode, tier]) => (
                            <span
                              key={gamemode}
                              className={cn(
                                'px-2 py-0.5 rounded text-xs font-medium',
                                TIER_COLORS[tier as Tier].bg,
                                TIER_COLORS[tier as Tier].text
                              )}
                            >
                              {tier}
                            </span>
                          ))}
                          {Object.keys(player.tiers).length > 3 && (
                            <span className="px-2 py-0.5 rounded text-xs bg-secondary text-muted-foreground">
                              +{Object.keys(player.tiers).length - 3}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setEditingPlayer(player)}
                            className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-cyan-400 transition-colors"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(player.id)}
                            className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-red-400 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-muted-foreground">
                {search ? 'No players found matching your search.' : 'No players yet. Add one to get started!'}
              </p>
            </div>
          )}
        </motion.div>

        {/* Add/Edit Player Modal */}
        <AnimatePresence>
          {(isAddingPlayer || editingPlayer) && (
            <PlayerModal
              player={editingPlayer}
              onClose={() => {
                setIsAddingPlayer(false)
                setEditingPlayer(null)
              }}
              onSave={async (data, skinFile) => {
                if (editingPlayer) {
                  let skinUrl = editingPlayer.skinUrl
                  if (skinFile) {
                    skinUrl = await uploadSkin(skinFile, editingPlayer.id)
                  }
                  await updatePlayer(editingPlayer.id, { ...data, skinUrl })
                } else {
                  const id = await addPlayer({
                    ...data,
                    skinUrl: '',
                    tiers: data.tiers || {},
                    promotionHistory: data.promotionHistory || [],
                  })
                  if (skinFile) {
                    const skinUrl = await uploadSkin(skinFile, id)
                    await updatePlayer(id, { skinUrl })
                  }
                }
                setIsAddingPlayer(false)
                setEditingPlayer(null)
              }}
            />
          )}
        </AnimatePresence>

        {/* Delete Confirmation Modal */}
        <AnimatePresence>
          {deleteConfirm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
              onClick={() => setDeleteConfirm(null)}
            >
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                className="bg-card border border-border rounded-2xl p-6 max-w-sm w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <h3 className="font-display text-xl font-bold text-foreground mb-2">
                  Delete Player?
                </h3>
                <p className="text-muted-foreground mb-6">
                  This action cannot be undone. The player will be permanently removed.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setDeleteConfirm(null)}
                    className="flex-1 py-3 bg-secondary text-foreground font-medium rounded-xl hover:bg-secondary/80 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={async () => {
                      await deletePlayer(deleteConfirm)
                      setDeleteConfirm(null)
                    }}
                    className="flex-1 py-3 bg-red-500 text-white font-medium rounded-xl hover:bg-red-600 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

interface PlayerModalProps {
  player: Player | null
  onClose: () => void
  onSave: (data: Partial<Player>, skinFile: File | null) => Promise<void>
}

function PlayerModal({ player, onClose, onSave }: PlayerModalProps) {
  const [gamertag, setGamertag] = useState(player?.gamertag || '')
  const [bio, setBio] = useState(player?.bio || '')
  const [tiers, setTiers] = useState<Partial<Record<GamemodeId, Tier>>>(
    player?.tiers || {}
  )
  const [promotionHistory, setPromotionHistory] = useState<PromotionHistoryEntry[]>(
    player?.promotionHistory || []
  )
  const [skinFile, setSkinFile] = useState<File | null>(null)
  const [skinPreview, setSkinPreview] = useState<string | null>(player?.skinUrl || null)
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState<'info' | 'tiers' | 'history'>('info')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleSkinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSkinFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setSkinPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleTierChange = (gamemode: GamemodeId, tier: Tier | '') => {
    if (tier === '') {
      const newTiers = { ...tiers }
      delete newTiers[gamemode]
      setTiers(newTiers)
    } else {
      // Add to promotion history if tier changed
      const oldTier = tiers[gamemode]
      if (oldTier !== tier) {
        setPromotionHistory([
          ...promotionHistory,
          {
            date: new Date().toISOString(),
            gamemode,
            fromTier: oldTier || null,
            toTier: tier,
          },
        ])
      }
      setTiers({ ...tiers, [gamemode]: tier })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!gamertag.trim()) return

    setSaving(true)
    try {
      await onSave(
        {
          gamertag: gamertag.trim(),
          bio: bio.trim(),
          tiers,
          promotionHistory,
        },
        skinFile
      )
    } finally {
      setSaving(false)
    }
  }

  const removeHistoryEntry = (index: number) => {
    setPromotionHistory(promotionHistory.filter((_, i) => i !== index))
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        className="bg-card border border-border rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="font-display text-xl font-bold">
            {player ? 'Edit Player' : 'Add Player'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border">
          {[
            { id: 'info', label: 'Info' },
            { id: 'tiers', label: 'Tiers' },
            { id: 'history', label: 'History' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={cn(
                'flex-1 py-3 text-sm font-medium transition-colors',
                activeTab === tab.id
                  ? 'text-cyan-400 border-b-2 border-cyan-400'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="p-6 max-h-[50vh] overflow-y-auto">
            {/* Info Tab */}
            {activeTab === 'info' && (
              <div className="space-y-6">
                {/* Skin Upload */}
                <div className="flex items-center gap-6">
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="w-24 h-24 rounded-xl border-2 border-dashed border-border hover:border-cyan-500 cursor-pointer flex items-center justify-center overflow-hidden transition-colors"
                  >
                    {skinPreview ? (
                      <img
                        src={skinPreview}
                        alt="Skin preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Upload className="w-8 h-8 text-muted-foreground" />
                    )}
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png"
                    onChange={handleSkinChange}
                    className="hidden"
                  />
                  <div>
                    <p className="font-medium text-foreground">Player Skin</p>
                    <p className="text-sm text-muted-foreground">
                      Upload a PNG image
                    </p>
                  </div>
                </div>

                {/* Gamertag */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Gamertag *
                  </label>
                  <input
                    type="text"
                    value={gamertag}
                    onChange={(e) => setGamertag(e.target.value)}
                    placeholder="Enter gamertag"
                    required
                    className="w-full px-4 py-3 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>

                {/* Bio */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Bio
                  </label>
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Enter player bio"
                    rows={3}
                    className="w-full px-4 py-3 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none"
                  />
                </div>
              </div>
            )}

            {/* Tiers Tab */}
            {activeTab === 'tiers' && (
              <div className="space-y-4">
                {GAMEMODES.map((mode) => (
                  <div
                    key={mode.id}
                    className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl"
                  >
                    <span className="font-medium text-foreground">{mode.name}</span>
                    <div className="relative">
                      <select
                        value={tiers[mode.id] || ''}
                        onChange={(e) =>
                          handleTierChange(mode.id, e.target.value as Tier | '')
                        }
                        className="appearance-none px-4 py-2 pr-10 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 cursor-pointer"
                      >
                        <option value="">Unranked</option>
                        {TIERS.map((tier) => (
                          <option key={tier} value={tier}>
                            {tier}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* History Tab */}
            {activeTab === 'history' && (
              <div className="space-y-4">
                {promotionHistory.length > 0 ? (
                  promotionHistory
                    .slice()
                    .reverse()
                    .map((entry, index) => {
                      const modeInfo = GAMEMODES.find((m) => m.id === entry.gamemode)
                      const actualIndex = promotionHistory.length - 1 - index

                      return (
                        <div
                          key={index}
                          className="flex items-center gap-4 p-4 bg-secondary/50 rounded-xl"
                        >
                          <div className="flex-1">
                            <div className="text-sm text-muted-foreground">
                              {new Date(entry.date).toLocaleDateString()}
                            </div>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="font-medium text-foreground">
                                {modeInfo?.name}
                              </span>
                              <span className="text-muted-foreground">:</span>
                              {entry.fromTier && (
                                <>
                                  <span className={TIER_COLORS[entry.fromTier].text}>
                                    {entry.fromTier}
                                  </span>
                                  <span className="text-muted-foreground">→</span>
                                </>
                              )}
                              <span
                                className={cn(
                                  'font-bold',
                                  TIER_COLORS[entry.toTier].text
                                )}
                              >
                                {entry.toTier}
                              </span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeHistoryEntry(actualIndex)}
                            className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-red-400 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )
                    })
                ) : (
                  <p className="text-center text-muted-foreground py-8">
                    No promotion history yet.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex gap-3 px-6 py-4 border-t border-border">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 bg-secondary text-foreground font-medium rounded-xl hover:bg-secondary/80 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || !gamertag.trim()}
              className="flex-1 py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 text-background font-bold rounded-xl hover:from-cyan-400 hover:to-cyan-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {saving ? (
                <div className="w-5 h-5 border-2 border-background border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  Save
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  )
}
