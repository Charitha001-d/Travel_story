import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

// Create the context
const FavoritesContext = createContext();

// Custom hook to use the favorites context
export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};

// Favorites provider component
export const FavoritesProvider = ({ children, userId, authToken }) => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load favorites from backend on mount
  useEffect(() => {
    if (!userId) {
      setFavorites([]);
      setLoading(false);
      return;
    }

    const fetchFavorites = async () => {
      try {
        const res = await axios.get(`/api/auth/${userId}/saved`, {
          headers: authToken
            ? { Authorization: `Bearer ${authToken}` }
            : undefined,
        });
        setFavorites(res.data.savedDestinations.map(dest => dest._id)); // assuming _id field
      } catch (error) {
        console.error('Failed to load favorites from backend:', error);
        setFavorites([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, [userId, authToken]);

  // Check if a destination is favorited
  const isFavorite = (destinationId) => {
    return favorites.includes(destinationId);
  };

  // Toggle favorite status and sync with backend
  const toggleFavorite = async (destinationId) => {
    if (!userId) {
      console.warn('No userId provided, cannot save favorite');
      return;
    }

    try {
      if (favorites.includes(destinationId)) {
        // Remove from UI immediately
        setFavorites(prev => prev.filter(id => id !== destinationId));

        // Remove from backend
        await axios.delete(`/api/auth/${userId}/favorites`, {
          headers: authToken
            ? { Authorization: `Bearer ${authToken}` }
            : undefined,
          data: { destinationId }
        });
      } else {
        // Add to UI immediately
        setFavorites(prev => [...prev, destinationId]);

        // Save to backend
        await axios.post(`/api/auth/${userId}/favorites`, {
          destinationId
        }, {
          headers: authToken
            ? { Authorization: `Bearer ${authToken}` }
            : undefined,
        });
      }
    } catch (error) {
      console.error('Error syncing favorites with backend:', error.response?.data || error.message);
      // Optionally revert UI change on failure (advanced)
    }
  };

  const value = {
    favorites,
    isFavorite,
    toggleFavorite,
    loading,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};
