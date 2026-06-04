import React, { useState } from 'react';
import { Place } from '../types';
import { useAuth } from '../context/AuthContext';
import { useRouter } from '../context/RouterContext';
import { CATEGORIES, SUB_CATEGORIES } from '../data/mockData';
import { getPlacePhoto, getPlaceFallback } from '../services/photoService';

interface Props {
  place: Place;
  size?: 'normal' | 'small';
}

export default function PlaceCard({ place, size = 'normal' }: Props) {
  const { favorites, toggleFavorite, visitedPlaces } = useAuth();
  const { navigate } = useRouter();
  const [imgState, setImgState] = useState<'loading' | 'loaded' | 'error'>('loading');

  const isFav     = favorites.includes(place.id);
  const isVisited = visitedPlaces.includes(place.id);
  const photoUrl  = getPlacePhoto(place.name);
  const fallback  = getPlaceFallback(place.name);

  const catLabel = CATEGORIES.find(c => place.categories.includes(c.id))?.label || '';
  const subLabel = Object.values(SUB_CATEGORIES).flat()
      .find(s => place.subCategories.includes(s.id))?.label || '';

  return (
      <div
          className={`place-card ${size}`}
          onClick={() => navigate('place', { placeId: place.id })}
      >
        <div
            className="card-photo"
            style={{ background: imgState === 'error' ? fallback : '#e8e8e8' }}
        >
          {imgState !== 'error' && (
              <img
                  src={photoUrl}
                  alt={place.name}
                  onLoad={() => setImgState('loaded')}
                  onError={() => setImgState('error')}
                  style={{ opacity: imgState === 'loaded' ? 1 : 0 }}
              />
          )}
          {imgState === 'loading' && <div className="photo-skeleton" />}
          <div className="card-photo-overlay" />
          <div className="card-photo-label">{place.name}</div>
          <button
              className={`fav-btn ${isFav ? 'active' : ''}`}
              onClick={(e) => { e.stopPropagation(); toggleFavorite(place.id); }}
              title={isFav ? 'Убрать из избранного' : 'В избранное'}
          >
            {isFav ? '♥' : '♡'}
          </button>
          {isVisited && <div className="visited-badge">✓ Был тут</div>}
        </div>

        <div className="card-info">
          <div className="card-name">{place.name}</div>
          <div className="card-rating">
            <span className="rating-val">⭐ {place.rating}</span>
            <span className="review-count">({place.reviewCount.toLocaleString()} отзывов)</span>
          </div>
          <div className="card-location">📍 {place.city}</div>
          <div className="card-cats">{catLabel}{subLabel ? ` · ${subLabel}` : ''}</div>
        </div>
      </div>
  );
}