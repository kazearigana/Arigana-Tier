export const TIERS = ['HT1', 'LT1', 'HT2', 'LT2', 'HT3', 'LT3', 'HT4', 'LT4', 'HT5', 'LT5'] as const
export type Tier = typeof TIERS[number]

export const TIER_POINTS: Record<Tier, number> = {
  HT1: 1000,
  LT1: 900,
  HT2: 800,
  LT2: 700,
  HT3: 600,
  LT3: 500,
  HT4: 400,
  LT4: 300,
  HT5: 200,
  LT5: 100,
}

export const TIER_COLORS: Record<Tier, { bg: string; border: string; text: string }> = {
  HT1: { bg: 'bg-amber-500/20', border: 'border-amber-500', text: 'text-amber-400' },
  LT1: { bg: 'bg-amber-600/20', border: 'border-amber-600', text: 'text-amber-500' },
  HT2: { bg: 'bg-cyan-500/20', border: 'border-cyan-500', text: 'text-cyan-400' },
  LT2: { bg: 'bg-cyan-600/20', border: 'border-cyan-600', text: 'text-cyan-500' },
  HT3: { bg: 'bg-emerald-500/20', border: 'border-emerald-500', text: 'text-emerald-400' },
  LT3: { bg: 'bg-emerald-600/20', border: 'border-emerald-600', text: 'text-emerald-500' },
  HT4: { bg: 'bg-violet-500/20', border: 'border-violet-500', text: 'text-violet-400' },
  LT4: { bg: 'bg-violet-600/20', border: 'border-violet-600', text: 'text-violet-500' },
  HT5: { bg: 'bg-zinc-500/20', border: 'border-zinc-500', text: 'text-zinc-400' },
  LT5: { bg: 'bg-zinc-600/20', border: 'border-zinc-600', text: 'text-zinc-500' },
}

export const GAMEMODES = [
  { id: 'sumo', name: 'Sumo', path: '/sumo' },
  { id: 'smp', name: 'SMP', path: '/smp' },
  { id: 'spearmace', name: 'Spearmace', path: '/spearmace' },
  { id: 'sword', name: 'Sword', path: '/sword' },
  { id: 'mace', name: 'Mace', path: '/mace' },
  { id: 'uhc', name: 'UHC', path: '/uhc' },
  { id: 'nethpot', name: 'NethPot', path: '/nethpot' },
  { id: 'vanilla', name: 'Vanilla', path: '/vanilla' },
  { id: 'dmpot', name: 'DMPot', path: '/dmpot' },
] as const

export type GamemodeId = typeof GAMEMODES[number]['id']

export interface PromotionHistoryEntry {
  date: string
  gamemode: GamemodeId
  fromTier: Tier | null
  toTier: Tier
  note?: string
}

export interface Player {
  id: string
  gamertag: string
  bio: string
  skinUrl: string
  tiers: Partial<Record<GamemodeId, Tier>>
  promotionHistory: PromotionHistoryEntry[]
  createdAt: string
  updatedAt: string
}

export function calculateTotalPoints(tiers: Partial<Record<GamemodeId, Tier>>): number {
  return Object.values(tiers).reduce((total, tier) => {
    if (tier) {
      return total + TIER_POINTS[tier]
    }
    return total
  }, 0)
}

export function getHighestTier(tiers: Partial<Record<GamemodeId, Tier>>): Tier | null {
  const tierEntries = Object.values(tiers).filter(Boolean) as Tier[]
  if (tierEntries.length === 0) return null
  
  return tierEntries.reduce((highest, current) => {
    return TIER_POINTS[current] > TIER_POINTS[highest] ? current : highest
  })
}
