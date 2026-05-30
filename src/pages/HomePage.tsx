import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Trophy, Users, Swords, Shield, ChevronRight, Zap } from 'lucide-react'
import { GAMEMODES } from '@/lib/constants'
import { usePlayers } from '@/lib/players-context'

export function HomePage() {
  const { players } = usePlayers()

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 via-transparent to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 mb-8">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-cyan-400 font-medium">Minecraft Bedrock Competitive Rankings</span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight mb-6">
              <span className="text-glow-cyan text-cyan-400">ARIGANA</span>
              <br />
              <span className="text-glow-green text-emerald-400">TIER</span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              The ultimate ranking system for Minecraft Bedrock competitive players. 
              Track your progress across multiple gamemodes and climb the tiers.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/leaderboard"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 text-background font-bold rounded-xl hover:from-cyan-400 hover:to-cyan-500 transition-all shadow-lg shadow-cyan-500/25"
              >
                <Trophy className="w-5 h-5" />
                View Leaderboard
              </Link>
              <Link
                to="/sumo"
                className="inline-flex items-center gap-2 px-8 py-4 bg-secondary border border-border text-foreground font-bold rounded-xl hover:bg-secondary/80 transition-all"
              >
                <Swords className="w-5 h-5" />
                Browse Gamemodes
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-20"
          >
            <StatCard
              icon={<Users className="w-6 h-6" />}
              value={players.length.toString()}
              label="Ranked Players"
              color="cyan"
            />
            <StatCard
              icon={<Trophy className="w-6 h-6" />}
              value={GAMEMODES.length.toString()}
              label="Gamemodes"
              color="emerald"
            />
            <StatCard
              icon={<Shield className="w-6 h-6" />}
              value="10"
              label="Tier Levels"
              color="cyan"
            />
            <StatCard
              icon={<Swords className="w-6 h-6" />}
              value="24/7"
              label="Active Rankings"
              color="emerald"
            />
          </motion.div>
        </div>
      </section>

      {/* Gamemodes Section */}
      <section className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              <span className="text-cyan-400">Competitive</span> Gamemodes
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Explore rankings across various PvP gamemodes and find your place in the competitive scene.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {GAMEMODES.map((mode, index) => (
              <motion.div
                key={mode.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  to={mode.path}
                  className="group block p-6 bg-card border border-border rounded-xl hover:border-cyan-500/50 hover:bg-card/80 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-display font-bold text-xl text-foreground group-hover:text-cyan-400 transition-colors">
                        {mode.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        View rankings
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tier System Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              <span className="text-emerald-400">Tier</span> System
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Our ranking system uses a comprehensive tier structure to accurately represent skill levels.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {[
              { tier: 'HT1', points: 1000, color: 'amber' },
              { tier: 'HT2', points: 800, color: 'cyan' },
              { tier: 'HT3', points: 600, color: 'emerald' },
              { tier: 'HT4', points: 400, color: 'violet' },
              { tier: 'HT5', points: 200, color: 'zinc' },
            ].map((item, index) => (
              <motion.div
                key={item.tier}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`p-4 rounded-xl border bg-${item.color}-500/10 border-${item.color}-500/50 text-center`}
                style={{
                  backgroundColor: `rgba(${item.color === 'amber' ? '245, 158, 11' : item.color === 'cyan' ? '34, 211, 238' : item.color === 'emerald' ? '16, 185, 129' : item.color === 'violet' ? '139, 92, 246' : '113, 113, 122'}, 0.1)`,
                  borderColor: `rgba(${item.color === 'amber' ? '245, 158, 11' : item.color === 'cyan' ? '34, 211, 238' : item.color === 'emerald' ? '16, 185, 129' : item.color === 'violet' ? '139, 92, 246' : '113, 113, 122'}, 0.5)`,
                }}
              >
                <div className="font-display font-bold text-2xl mb-1" style={{
                  color: item.color === 'amber' ? '#f59e0b' : item.color === 'cyan' ? '#22d3ee' : item.color === 'emerald' ? '#10b981' : item.color === 'violet' ? '#8b5cf6' : '#71717a'
                }}>
                  {item.tier}
                </div>
                <div className="text-sm text-muted-foreground">
                  {item.points} pts
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

function StatCard({
  icon,
  value,
  label,
  color,
}: {
  icon: React.ReactNode
  value: string
  label: string
  color: 'cyan' | 'emerald'
}) {
  return (
    <div className={`p-6 rounded-xl border ${color === 'cyan' ? 'bg-cyan-500/5 border-cyan-500/20' : 'bg-emerald-500/5 border-emerald-500/20'}`}>
      <div className={`${color === 'cyan' ? 'text-cyan-400' : 'text-emerald-400'} mb-2`}>
        {icon}
      </div>
      <div className="font-display font-bold text-3xl text-foreground">
        {value}
      </div>
      <div className="text-sm text-muted-foreground">
        {label}
      </div>
    </div>
  )
}
