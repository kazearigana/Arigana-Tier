import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  collection, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc 
} from 'firebase/firestore';
import { db } from '../firebase';

const PlayersContext = createContext(null);

export function usePlayers() {
  const context = useContext(PlayersContext);
  if (!context) {
    throw new Error('usePlayers must be used within a PlayersProvider');
  }
  return context;
}

export function PlayersProvider({ children }) {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Subscribe to Firestore players collection
  useEffect(() => {
    const playersRef = collection(db, 'players');
    
    const unsubscribe = onSnapshot(
      playersRef,
      (snapshot) => {
        const playersData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setPlayers(playersData);
        setLoading(false);
        setError(null);
      },
      (err) => {
        console.error('Firestore error:', err);
        setError(err.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Add a new player
  const addPlayer = async (playerData) => {
    try {
      const playersRef = collection(db, 'players');
      const docRef = await addDoc(playersRef, {
        ...playerData,
        createdAt: new Date().toISOString()
      });
      return docRef.id;
    } catch (err) {
      console.error('Error adding player:', err);
      throw err;
    }
  };

  // Update an existing player
  const updatePlayer = async (playerId, playerData) => {
    try {
      const playerRef = doc(db, 'players', playerId);
      await updateDoc(playerRef, {
        ...playerData,
        updatedAt: new Date().toISOString()
      });
    } catch (err) {
      console.error('Error updating player:', err);
      throw err;
    }
  };

  // Delete a player
  const deletePlayer = async (playerId) => {
    try {
      const playerRef = doc(db, 'players', playerId);
      await deleteDoc(playerRef);
    } catch (err) {
      console.error('Error deleting player:', err);
      throw err;
    }
  };

  // Get a single player by ID
  const getPlayer = (playerId) => {
    return players.find(p => p.id === playerId);
  };

  const value = {
    players,
    loading,
    error,
    addPlayer,
    updatePlayer,
    deletePlayer,
    getPlayer
  };

  return (
    <PlayersContext.Provider value={value}>
      {children}
    </PlayersContext.Provider>
  );
}
