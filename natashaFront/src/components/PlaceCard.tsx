import React from 'react';
import { Place } from '../types';
import { useAuth } from '../context/AuthContext';
import { useRouter } from '../context/RouterContext';
import { CATEGORIES, SUB_CATEGORIES } from '../data/mockData';

interface Props {
  place: Place;
  size?: 'normal' | 'small';
}

// Эмодзи для каждого места
const getEmoji = (name: string): string => {
  const emojis: Record<string, string> = {
    'Эрмитаж': '🏛️',
    'Лувр': '🎨',
    'Колизей': '🏟️',
    'Саграда Фамилия': '⛪',
    'Тадж-Махал': '🕌',
    'Большой каньон': '🏞️',
    'Байкал': '💧',
    'Фудзияма': '🗻',
    'Мачу-Пикчу': '⛰️',
    'Акрополь': '🏛️',
    'Стоунхендж': '🗿',
    'Ангкор-Ват': '🛕',
    'Петра': '🏜️',
    'Чичен-Ица': '🗿',
    'Великая стена': '🧱',
    'Венеция': '🛶',
    'Дубровник': '🏰',
    'Сантьяго': '⛪',
    'Рейкьявик': '❄️',
    'Бали': '🏝️',
    'Амстердам': '🚲',
    'Прага': '🏰',
    'Барселона': '🏖️',
    'Токио': '🗼',
    'Сингапур': '🦁',
    'Дубай': '🏙️',
    'Марракеш': '🐪',
    'Киото': '🎋',
    'Стамбул': '🕌',
    'Рим': '🏛️',
  };
  return emojis[name] || '📍';
};

// Красивые градиенты для фона
const getGradient = (name: string): string => {
  const gradients = [
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
    'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    'linear-gradient(135deg, #c471f5 0%, #fa71cd 100%)',
  ];
  const index = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % gradients.length;
  return gradients[index];
};

export default function PlaceCard({ place, size = 'normal' }: Props) {
  const { favorites, toggleFavorite, visitedPlaces } = useAuth();
  const { navigate } = useRouter();

  const isFav = favorites.includes(place.id);
  const isVisited = visitedPlaces.includes(place.id);
  const emoji = getEmoji(place.name);
  const gradient = getGradient(place.name);

  const catLabel = CATEGORIES.find(c => place.categories.includes(c.id))?.label || '';
  const subLabel = Object.values(SUB_CATEGORIES).flat().find(s => place.subCategories.includes(s.id))?.label || '';

  return (
      <div
          className={`place-card ${size}`}
          onClick={() => navigate('place', { placeId: place.id })}
      >
        <div className="card-photo" style={{ background: gradient }}>
          <div className="card-emoji-container">
            <span className="card-emoji">{emoji}</span>
            <span className="card-place-name">{place.name}</span>
          </div>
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
          <div className="card-location">{place.country}, {place.city}</div>
          <div className="card-cats">{catLabel}{subLabel ? ` · ${subLabel}` : ''}</div>
        </div>
      </div>
  );
}