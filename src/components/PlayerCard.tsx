import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Player, TIER_COLORS, Tier } from '@/lib/constants'

interface PlayerCardProps {
  player: Player
  tier: Tier
  gamemode?: string
  index?: number
}

export function PlayerCard({ player, tier, gamemode, index = 0 }: PlayerCardProps) {
  const colors = TIER_COLORS[tier]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <Link
        to={`/player/${player.gamertag}`}
        className={cn(
          'block p-4 rounded-xl border transition-all duration-300',
          'bg-card/50 backdrop-blur-sm hover:bg-card',
          'hover:scale-105 hover:shadow-lg',
          colors.border,
          colors.bg
        )}
      >
        <div className="flex items-center gap-4">
          {/* Player Skin */}
          <div className="relative">
            <div
              className={cn(
                'w-16 h-16 rounded-lg overflow-hidden border-2',
                colors.border
              )}
            >
              {player.skinUrl ? (
                <img
                  src={player.skinUrl}
                  alt={player.gamertag}
                  className="w-full h-full object-cover"
                  crossOrigin="anonymous"
                />
              ) : (
                <div className="w-full h-full bg-secondary flex items-center justify-center">
                  <span className="text-2xl font-bold text-muted-foreground">
                    {player.gamertag.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
            </div>
            {/* Tier Badge */}
            <div
              className={cn(
                'absolute -bottom-2 -right-2 px-2 py-0.5 rounded text-xs font-bold',
                colors.bg,
                colors.text,
                'border',
                colors.border
              )}
            >
              {tier}
            </div>
          </div>

          {/* Player Info */}
          <div className="flex-1 min-w-0">
            <h3 className={cn('font-display font-bold text-lg truncate', colors.text)}>
              {player.gamertag}
            </h3>
            {player.bio && (
              <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                {player.bio}
              </p>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
