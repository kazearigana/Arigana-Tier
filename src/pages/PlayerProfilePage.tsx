import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Trophy, Calendar, TrendingUp } from 'lucide-react'
import { usePlayers } from '@/lib/players-context'
import { GAMEMODES, TIER_COLORS, TIER_POINTS, calculateTotalPoints, getHighestTier } from '@/lib/constants'
import { cn } from '@/lib/utils'

export function PlayerProfilePage() {
  const { gamertag } = useParams<{ gamertag: string }>()
  const { getPlayerByGamertag, loading } = usePlayers()

  const player = gamertag ? getPlayerByGamertag(gamertag) : undefined
  const totalPoints = player ? calculateTotalPoints(player.tiers) : 0
  const highestTier = player ? getHighestTier(player.tiers) : null

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!player) {
    return (
      <div className="min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center">
            <span className="text-4xl">?</span>
          </div>
          <h1 className="font-display text-2xl font-bold mb-4">Player Not Found</h1>
          <p className="text-muted-foreground mb-8">
            The player &quot;{gamertag}&quot; could not be found.
          </p>
          <Link
            to="/leaderboard"
            className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 text-background font-bold rounded-xl hover:bg-cyan-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Leaderboard
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          to="/leaderboard"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Leaderboard
        </Link>

        {/* Player Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border rounded-2xl p-8 mb-8"
        >
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Skin */}
            <div className="relative">
              <div className="w-32 h-32 rounded-xl overflow-hidden border-2 border-cyan-500">
                {player.skinUrl ? (
                  <img
                    src={player.skinUrl}
                    alt={player.gamertag}
                    className="w-full h-full object-cover"
                    crossOrigin="anonymous"
                  />
                ) : (
                  <div className="w-full h-full bg-secondary flex items-center justify-center">
                    <span className="text-4xl font-bold text-muted-foreground">
                      {player.gamertag.charAt(0).toUpperCase()}
                    </span>
                  </div>
                )}
              </div>
              {highestTier && (
                <div
                  className={cn(
                    'absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full font-bold text-sm',
                    TIER_COLORS[highestTier].bg,
                    TIER_COLORS[highestTier].text,
                    'border',
                    TIER_COLORS[highestTier].border
                  )}
                >
                  {highestTier}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 text-center sm:text-left">
              <h1 className="font-display text-3xl sm:text-4xl font-black text-cyan-400 mb-2">
                {player.gamertag}
              </h1>
              {player.bio && (
                <p className="text-muted-foreground mb-4">{player.bio}</p>
              )}
              <div className="flex flex-wrap justify-center sm:justify-start gap-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg">
                  <Trophy className="w-4 h-4 text-amber-400" />
                  <span className="font-bold text-foreground">{totalPoints}</span>
                  <span className="text-sm text-muted-foreground">Total Points</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  <span className="font-bold text-foreground">
                    {Object.keys(player.tiers).length}
                  </span>
                  <span className="text-sm text-muted-foreground">Gamemodes</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Gamemode Tiers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card border border-border rounded-2xl p-8 mb-8"
        >
          <h2 className="font-display text-xl font-bold mb-6 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-cyan-400" />
            Gamemode Rankings
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {GAMEMODES.map((mode) => {
              const tier = player.tiers[mode.id]
              const colors = tier ? TIER_COLORS[tier] : null

              return (
                <div
                  key={mode.id}
                  className={cn(
                    'p-4 rounded-xl border',
                    tier
                      ? cn(colors?.bg, colors?.border)
                      : 'bg-secondary/50 border-border'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">{mode.name}</span>
                    {tier ? (
                      <span className={cn('font-display font-bold', colors?.text)}>
                        {tier}
                        <span className="text-xs ml-1 text-muted-foreground">
                          ({TIER_POINTS[tier]} pts)
                        </span>
                      </span>
                    ) : (
                      <span className="text-sm text-muted-foreground">Unranked</span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* Promotion History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card border border-border rounded-2xl p-8"
        >
          <h2 className="font-display text-xl font-bold mb-6 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-cyan-400" />
            Promotion History
          </h2>

          {player.promotionHistory && player.promotionHistory.length > 0 ? (
            <div className="space-y-4">
              {player.promotionHistory
                .slice()
                .reverse()
                .map((entry, index) => {
                  const toColors = TIER_COLORS[entry.toTier]
                  const modeInfo = GAMEMODES.find(m => m.id === entry.gamemode)

                  return (
                    <div
                      key={index}
                      className="flex items-center gap-4 p-4 bg-secondary/50 rounded-xl"
                    >
                      <div className="flex-shrink-0 w-24 text-sm text-muted-foreground">
                        {new Date(entry.date).toLocaleDateString()}
                      </div>
                      <div className="flex-1">
                        <span className="text-foreground font-medium">
                          {modeInfo?.name}
                        </span>
                        <span className="text-muted-foreground mx-2">:</span>
                        {entry.fromTier && (
                          <>
                            <span className={TIER_COLORS[entry.fromTier].text}>
                              {entry.fromTier}
                            </span>
                            <span className="text-muted-foreground mx-2">→</span>
                          </>
                        )}
                        <span className={cn('font-bold', toColors.text)}>
                          {entry.toTier}
                        </span>
                      </div>
                      {entry.note && (
                        <div className="text-sm text-muted-foreground italic">
                          {entry.note}
                        </div>
                      )}
                    </div>
                  )
                })}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">
              No promotion history available.
            </p>
          )}
        </motion.div>
      </div>
    </div>
  )
}
