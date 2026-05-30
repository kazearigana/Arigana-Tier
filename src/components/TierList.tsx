import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { TIERS, TIER_COLORS, Tier, GamemodeId, Player } from '@/lib/constants'
import { PlayerCard } from './PlayerCard'
import { usePlayers } from '@/lib/players-context'

interface TierSectionProps {
  tier: Tier
  gamemode: GamemodeId
  players: Player[]
}

function TierSection({ tier, gamemode, players }: TierSectionProps) {
  const colors = TIER_COLORS[tier]

  if (players.length === 0) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mb-8"
    >
      <div className={cn('flex items-center gap-4 mb-4 pb-2 border-b', colors.border)}>
        <div
          className={cn(
            'px-4 py-2 rounded-lg font-display font-bold text-lg',
            colors.bg,
            colors.text,
            'border',
            colors.border
          )}
        >
          {tier}
        </div>
        <span className="text-muted-foreground text-sm">
          {players.length} player{players.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {players.map((player, index) => (
          <PlayerCard
            key={player.id}
            player={player}
            tier={tier}
            gamemode={gamemode}
            index={index}
          />
        ))}
      </div>
    </motion.div>
  )
}

interface TierListProps {
  gamemode: GamemodeId
}

export function TierList({ gamemode }: TierListProps) {
  const { getPlayersByTier, loading } = usePlayers()

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {TIERS.map((tier) => {
        const players = getPlayersByTier(gamemode, tier)
        return (
          <TierSection
            key={tier}
            tier={tier}
            gamemode={gamemode}
            players={players}
          />
        )
      })}
    </div>
  )
}
