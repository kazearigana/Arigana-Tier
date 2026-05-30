import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
} from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage'
import { db, storage } from './firebase'
import { Player, GamemodeId, Tier, PromotionHistoryEntry } from './constants'

interface PlayersContextType {
  players: Player[]
  loading: boolean
  error: string | null
  addPlayer: (player: Omit<Player, 'id' | 'createdAt' | 'updatedAt'>) => Promise<string>
  updatePlayer: (id: string, data: Partial<Player>) => Promise<void>
  deletePlayer: (id: string) => Promise<void>
  uploadSkin: (file: File, playerId: string) => Promise<string>
  getPlayerById: (id: string) => Player | undefined
  getPlayerByGamertag: (gamertag: string) => Player | undefined
  getPlayersByGamemode: (gamemode: GamemodeId) => Player[]
  getPlayersByTier: (gamemode: GamemodeId, tier: Tier) => Player[]
}

const PlayersContext = createContext<PlayersContextType | null>(null)

export function PlayersProvider({ children }: { children: ReactNode }) {
  const [players, setPlayers] = useState<Player[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const q = query(collection(db, 'players'), orderBy('gamertag'))
    
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const playersData: Player[] = []
        snapshot.forEach((doc) => {
          playersData.push({ id: doc.id, ...doc.data() } as Player)
        })
        setPlayers(playersData)
        setLoading(false)
      },
      (err) => {
        console.error('Error fetching players:', err)
        setError(err.message)
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [])

  const addPlayer = async (playerData: Omit<Player, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
    const now = new Date().toISOString()
    const docRef = await addDoc(collection(db, 'players'), {
      ...playerData,
      createdAt: now,
      updatedAt: now,
    })
    return docRef.id
  }

  const updatePlayer = async (id: string, data: Partial<Player>): Promise<void> => {
    const docRef = doc(db, 'players', id)
    await updateDoc(docRef, {
      ...data,
      updatedAt: new Date().toISOString(),
    })
  }

  const deletePlayer = async (id: string): Promise<void> => {
    const player = players.find(p => p.id === id)
    if (player?.skinUrl) {
      try {
        const skinRef = ref(storage, `skins/${id}`)
        await deleteObject(skinRef)
      } catch (err) {
        console.error('Error deleting skin:', err)
      }
    }
    await deleteDoc(doc(db, 'players', id))
  }

  const uploadSkin = async (file: File, playerId: string): Promise<string> => {
    const skinRef = ref(storage, `skins/${playerId}`)
    await uploadBytes(skinRef, file)
    const url = await getDownloadURL(skinRef)
    return url
  }

  const getPlayerById = (id: string): Player | undefined => {
    return players.find(p => p.id === id)
  }

  const getPlayerByGamertag = (gamertag: string): Player | undefined => {
    return players.find(p => p.gamertag.toLowerCase() === gamertag.toLowerCase())
  }

  const getPlayersByGamemode = (gamemode: GamemodeId): Player[] => {
    return players.filter(p => p.tiers[gamemode])
  }

  const getPlayersByTier = (gamemode: GamemodeId, tier: Tier): Player[] => {
    return players.filter(p => p.tiers[gamemode] === tier)
  }

  return (
    <PlayersContext.Provider
      value={{
        players,
        loading,
        error,
        addPlayer,
        updatePlayer,
        deletePlayer,
        uploadSkin,
        getPlayerById,
        getPlayerByGamertag,
        getPlayersByGamemode,
        getPlayersByTier,
      }}
    >
      {children}
    </PlayersContext.Provider>
  )
}

export function usePlayers() {
  const context = useContext(PlayersContext)
  if (!context) {
    throw new Error('usePlayers must be used within a PlayersProvider')
  }
  return context
}
