import React, { useState } from 'react';
import { Place } from '../types';
import { useAuth } from '../context/AuthContext';
import { useRouter } from '../context/RouterContext';
import { CATEGORIES, SUB_CATEGORIES } from '../data/mockData';
import { getPlacePhoto, getPlaceFallback, PLACE_GALLERIES } from '../services/photoService';

interface Props {
  place: Place;
  size?: 'normal' | 'small';
}

export default function PlaceCard({ place, size = 'normal' }: Props) {
  const { favorites, dislikes, toggleFavorite, toggleDislike, visitedPlaces } = useAuth();
  const { navigate } = useRouter();
  const [imgState, setImgState] = useState<'loading' | 'loaded' | 'error'>('loading');
  const [cardPhoto, setCardPhoto] = useState(0);

  const isFav      = favorites.includes(place.id);
  const isDisliked = dislikes?.includes(place.id) ?? false;
  const isVisited  = visitedPlaces.includes(place.id);

  const gallery    = PLACE_GALLERIES[place.name] ?? [getPlacePhoto(place.name)];
  const photoCount = Math.min(gallery.length, 4);
  const photoUrl   = gallery[cardPhoto] ?? getPlacePhoto(place.name);
  const fallback   = getPlaceFallback(place.name);

  const catLabel = CATEGORIES.find(c => place.categories.includes(c.id))?.label || '';
  const subLabel = Object.values(SUB_CATEGORIES).flat()
    .find(s => place.subCategories.includes(s.id))?.label || '';

  const handleFavoriteClick = (e: React.MouseEvent) => { e.stopPropagation(); toggleFavorite(place.id); };
  const handleDislikeClick  = (e: React.MouseEvent) => { e.stopPropagation(); toggleDislike?.(place.id); };

  // Переключение фото по точкам
  const handleDotClick = (e: React.MouseEvent, idx: number) => {
    e.stopPropagation();
    setCardPhoto(idx);
    setImgState('loading');
  };

  return (
    <div
      className={`place-card ${size}`}
      onClick={() => navigate('place', { placeId: place.id })}
    >
      <div className="card-photo" style={{ background: imgState === 'error' ? fallback : '#e8e8e8' }}>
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

        {/* Индикаторы нескольких фото (только если > 1) */}
        {photoCount > 1 && size !== 'small' && (
          <div className="card-photo-dots">
            {Array.from({ length: photoCount }).map((_, i) => (
              <button
                key={i}
                className={`card-dot ${i === cardPhoto ? 'active' : ''}`}
                onClick={e => handleDotClick(e, i)}
              />
            ))}
          </div>
        )}

        {/* Счётчик фото */}
        {photoCount > 1 && size !== 'small' && (
          <div className="card-photo-count">📷 {photoCount}</div>
        )}

        <div className="card-buttons">
          <button
            className={`card-btn fav-btn-card ${isFav ? 'active' : ''}`}
            onClick={handleFavoriteClick}
            title={isFav ? 'Убрать из избранного' : 'В избранное'}
          >
            {isFav ? '♥' : '♡'}
          </button>
          {toggleDislike && (
            <button
              className={`card-btn dislike-btn-card ${isDisliked ? 'active' : ''}`}
              onClick={handleDislikeClick}
              title={isDisliked ? 'Убрать дизлайк' : 'Не нравится'}
            >
              {isDisliked ? '💔' : '🖤'}
            </button>
          )}
        </div>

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
