import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Trophy, Search, Medal, ChevronUp, ChevronDown } from 'lucide-react'
import { usePlayers } from '@/lib/players-context'
import { calculateTotalPoints, getHighestTier, TIER_COLORS, GAMEMODES } from '@/lib/constants'
import { cn } from '@/lib/utils'

type SortField = 'points' | 'gamertag'
type SortDirection = 'asc' | 'desc'

export function LeaderboardPage() {
  const { players, loading } = usePlayers()
  const [search, setSearch] = useState('')
  const [sortField, setSortField] = useState<SortField>('points')
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc')

  const sortedPlayers = [...players]
    .map(player => ({
      ...player,
      totalPoints: calculateTotalPoints(player.tiers),
      highestTier: getHighestTier(player.tiers),
    }))
    .filter(player =>
      player.gamertag.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortField === 'points') {
        return sortDirection === 'desc'
          ? b.totalPoints - a.totalPoints
          : a.totalPoints - b.totalPoints
      }
      return sortDirection === 'desc'
        ? b.gamertag.localeCompare(a.gamertag)
        : a.gamertag.localeCompare(b.gamertag)
    })

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortField(field)
      setSortDirection('desc')
    }
  }

  const getRankBadge = (rank: number) => {
    if (rank === 1) return { color: 'text-amber-400', bg: 'bg-amber-500/20' }
    if (rank === 2) return { color: 'text-zinc-300', bg: 'bg-zinc-400/20' }
    if (rank === 3) return { color: 'text-amber-600', bg: 'bg-amber-600/20' }
    return null
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 mb-6">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span className="text-sm text-amber-400 font-medium">Global Rankings</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl font-black mb-4">
            <span className="text-cyan-400">Global</span>{' '}
            <span className="text-emerald-400">Leaderboard</span>
          </h1>

          <p className="text-muted-foreground max-w-xl mx-auto">
            Combined rankings across all gamemodes. Points are calculated based on tier levels.
          </p>
        </motion.div>

        {/* Search and Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4 mb-8"
        >
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search players..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
            />
          </div>

          <div className="flex items-center gap-2 px-4 py-3 bg-card border border-border rounded-xl">
            <Medal className="w-5 h-5 text-cyan-400" />
            <span className="text-muted-foreground">Total Players:</span>
            <span className="font-bold text-foreground">{players.length}</span>
          </div>
        </motion.div>

        {/* Leaderboard Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card border border-border rounded-2xl overflow-hidden"
        >
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-secondary/50 border-b border-border text-sm font-semibold text-muted-foreground">
            <div className="col-span-1 text-center">#</div>
            <div className="col-span-5 sm:col-span-4">
              <button
                onClick={() => handleSort('gamertag')}
                className="flex items-center gap-1 hover:text-foreground transition-colors"
              >
                Player
                {sortField === 'gamertag' &&
                  (sortDirection === 'asc' ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  ))}
              </button>
            </div>
            <div className="col-span-3 sm:col-span-4 hidden sm:block">Highest Tier</div>
            <div className="col-span-6 sm:col-span-3 text-right">
              <button
                onClick={() => handleSort('points')}
                className="flex items-center gap-1 ml-auto hover:text-foreground transition-colors"
              >
                Points
                {sortField === 'points' &&
                  (sortDirection === 'asc' ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  ))}
              </button>
            </div>
          </div>

          {/* Table Body */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : sortedPlayers.length > 0 ? (
            <div className="divide-y divide-border">
              {sortedPlayers.map((player, index) => {
                const rank = index + 1
                const badge = getRankBadge(rank)
                const tierColors = player.highestTier
                  ? TIER_COLORS[player.highestTier]
                  : null

                return (
                  <Link
                    key={player.id}
                    to={`/player/${player.gamertag}`}
                    className="grid grid-cols-12 gap-4 px-6 py-4 hover:bg-secondary/30 transition-colors items-center"
                  >
                    {/* Rank */}
                    <div className="col-span-1 text-center">
                      {badge ? (
                        <span
                          className={cn(
                            'inline-flex items-center justify-center w-8 h-8 rounded-full font-bold',
                            badge.bg,
                            badge.color
                          )}
                        >
                          {rank}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">{rank}</span>
                      )}
                    </div>

                    {/* Player */}
                    <div className="col-span-5 sm:col-span-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden border border-border flex-shrink-0">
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
                      <span className="font-medium text-foreground truncate">
                        {player.gamertag}
                      </span>
                    </div>

                    {/* Highest Tier */}
                    <div className="col-span-3 sm:col-span-4 hidden sm:block">
                      {player.highestTier && tierColors ? (
                        <span
                          className={cn(
                            'inline-flex px-3 py-1 rounded-full text-sm font-bold',
                            tierColors.bg,
                            tierColors.text,
                            'border',
                            tierColors.border
                          )}
                        >
                          {player.highestTier}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </div>

                    {/* Points */}
                    <div className="col-span-6 sm:col-span-3 text-right">
                      <span className="font-display font-bold text-lg text-cyan-400">
                        {player.totalPoints.toLocaleString()}
                      </span>
                      <span className="text-sm text-muted-foreground ml-1">pts</span>
                    </div>
                  </Link>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-muted-foreground">
                {search ? 'No players found matching your search.' : 'No players ranked yet.'}
              </p>
            </div>
          )}
        </motion.div>

        {/* Points Reference */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 p-6 bg-card border border-border rounded-2xl"
        >
          <h3 className="font-display font-bold text-lg mb-4">Points per Tier</h3>
          <div className="flex flex-wrap gap-3">
            {[
              { tier: 'HT1', points: 1000 },
              { tier: 'LT1', points: 900 },
              { tier: 'HT2', points: 800 },
              { tier: 'LT2', points: 700 },
              { tier: 'HT3', points: 600 },
              { tier: 'LT3', points: 500 },
              { tier: 'HT4', points: 400 },
              { tier: 'LT4', points: 300 },
              { tier: 'HT5', points: 200 },
              { tier: 'LT5', points: 100 },
            ].map(({ tier, points }) => (
              <div
                key={tier}
                className="flex items-center gap-2 px-3 py-1.5 bg-secondary rounded-lg text-sm"
              >
                <span className="font-bold">{tier}</span>
                <span className="text-muted-foreground">=</span>
                <span className="text-cyan-400">{points}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
