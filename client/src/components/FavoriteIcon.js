import React from 'react';
import { useFavorites } from '../context/FavoritesContext';
import './FavoriteIcon.css';

const FavoriteIcon = ({ destinationId, className = '' }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
     
  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(destinationId);
  };

  return (
    <button
      onClick={handleClick}
      className={`favorite-btn ${className}`}
      aria-label={isFavorite(destinationId) ? 'Remove from favorites' : 'Add to favorites'}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill={isFavorite(destinationId) ? '#ff6b6b' : 'none'}
        stroke={isFavorite(destinationId) ? '#ff6b6b' : '#666'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </button>
  );
};

export default FavoriteIcon;