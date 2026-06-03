import React from 'react';
import { useAuth } from '../context/AuthContext';
import { PLACES } from '../data/mockData';
import PlaceCard from '../components/PlaceCard';

export default function FavoritesPage() {
  const { favorites } = useAuth();
  const favPlaces = PLACES.filter((p) => favorites.includes(p.id));

  return (
    <div className="page favorites-page">
      <h1 className="page-title">ИЗБРАННОЕ</h1>
      {favPlaces.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">♡</span>
          <p>Вы ещё ничего не добавили в избранное</p>
        </div>
      ) : (
        <div className="favorites-grid">
          {favPlaces.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      )}
    </div>
  );
}
