import { motion } from 'framer-motion'
import { GamemodeId, GAMEMODES } from '@/lib/constants'
import { TierList } from '@/components/TierList'
import { usePlayers } from '@/lib/players-context'

interface GamemodePageProps {
  gamemode: GamemodeId
}

export function GamemodePage({ gamemode }: GamemodePageProps) {
  const { getPlayersByGamemode } = usePlayers()
  const modeInfo = GAMEMODES.find(m => m.id === gamemode)
  const players = getPlayersByGamemode(gamemode)

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 mb-6">
            <span className="text-sm text-cyan-400 font-medium">Gamemode Rankings</span>
          </div>
          
          <h1 className="font-display text-4xl sm:text-5xl font-black mb-4">
            <span className="text-cyan-400">{modeInfo?.name}</span>
          </h1>
          
          <p className="text-muted-foreground max-w-xl mx-auto">
            View all ranked players in {modeInfo?.name} sorted by their tier levels.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary">
            <span className="text-sm text-muted-foreground">
              Total Players: <span className="text-foreground font-semibold">{players.length}</span>
            </span>
          </div>
        </motion.div>

        {/* Tier List */}
        {players.length > 0 ? (
          <TierList gamemode={gamemode} />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center">
              <span className="text-4xl">?</span>
            </div>
            <h3 className="font-display text-xl font-bold text-foreground mb-2">
              No Players Yet
            </h3>
            <p className="text-muted-foreground">
              There are no ranked players in this gamemode yet.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
