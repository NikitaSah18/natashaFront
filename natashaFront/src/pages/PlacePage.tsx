import React, { useState, useRef, useCallback } from 'react';
import { useRouter } from '../context/RouterContext';
import { useAuth } from '../context/AuthContext';
import { PLACES } from '../data/mockData';
import PlaceCard from '../components/PlaceCard';
import { getPlaceGallery, getPlaceFallback } from '../services/photoService';
import { Review } from '../types';

// ─── Карусель ────────────────────────────────────────────────────────────────
function Carousel({ images, name }: { images: string[]; name: string }) {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState<boolean[]>(images.map((_, i) => i === 0 ? false : false));

  const prev = () => setCurrent(c => (c - 1 + images.length) % images.length);
  const next = () => setCurrent(c => (c + 1) % images.length);

  const markLoaded = (i: number) =>
    setLoaded(prev => { const n = [...prev]; n[i] = true; return n; });

  return (
    <div className="carousel">
      <div className="carousel-track" style={{ transform: `translateX(-${current * 100}%)` }}>
        {images.map((url, i) => (
          <div key={i} className="carousel-slide">
            {!loaded[i] && <div className="photo-skeleton" />}
            <img
              src={url}
              alt={`${name} ${i + 1}`}
              onLoad={() => markLoaded(i)}
              style={{ opacity: loaded[i] ? 1 : 0 }}
            />
          </div>
        ))}
      </div>

      {images.length > 1 && (
        <>
          <button className="carousel-btn prev" onClick={prev}>‹</button>
          <button className="carousel-btn next" onClick={next}>›</button>
          <div className="carousel-dots">
            {images.map((_, i) => (
              <button
                key={i}
                className={`carousel-dot ${i === current ? 'active' : ''}`}
                onClick={() => setCurrent(i)}
              />
            ))}
          </div>
          <div className="carousel-counter">{current + 1} / {images.length}</div>
        </>
      )}
    </div>
  );
}

// ─── PlacePage ────────────────────────────────────────────────────────────────
export default function PlacePage() {
  const { params, navigate } = useRouter();
  const { favorites, toggleFavorite, visitedPlaces, toggleVisited, user } = useAuth();

  const [reviewText, setReviewText]     = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [showAll, setShowAll]           = useState(false);
  const [reviewPhotos, setReviewPhotos] = useState<{ file: File; preview: string }[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [reviews, setReviews] = useState<Review[]>(() => {
    const place = PLACES.find(p => p.id === params.placeId);
    return place?.reviews || [];
  });

  const place = PLACES.find(p => p.id === params.placeId);
  if (!place) return <div className="page"><p>Место не найдено</p></div>;

  const isFav     = favorites.includes(place.id);
  const isVisited = visitedPlaces.includes(place.id);
  const similar   = PLACES.filter(p => p.id !== place.id && p.categories.some(c => place.categories.includes(c))).slice(0, 5);
  const displayedReviews = showAll ? reviews : reviews.slice(0, 2);
  const gallery   = getPlaceGallery(place.name);
  const fallback  = getPlaceFallback(place.name);

  // ─── фото в отзыве ───────────────────────────────────────────────────────
  const handleAddPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const newPhotos = files.map(file => ({ file, preview: URL.createObjectURL(file) }));
    setReviewPhotos(prev => [...prev, ...newPhotos].slice(0, 5));
    e.target.value = '';
  };

  const removeReviewPhoto = (idx: number) => {
    setReviewPhotos(prev => {
      URL.revokeObjectURL(prev[idx].preview);
      return prev.filter((_, i) => i !== idx);
    });
  };

  const handleSubmitReview = () => {
    if (!reviewText.trim()) { alert('Напишите текст отзыва'); return; }
    const newReview: Review = {
      id: `review-${Date.now()}`,
      userId: user?.id || 'anon',
      nickname: user?.nickname || 'Пользователь',
      rating: reviewRating,
      text: reviewText,
      date: new Date().toLocaleDateString('ru-RU'),
      photos: reviewPhotos.map(p => p.preview),
    };
    setReviews(prev => [newReview, ...prev]);
    setReviewText('');
    setReviewRating(5);
    setReviewPhotos([]);

    const n = document.createElement('div');
    n.className = 'review-notification';
    n.textContent = '✅ Отзыв добавлен!';
    document.body.appendChild(n);
    setTimeout(() => n.remove(), 2000);
  };

  return (
    <div className="page place-page">
      <button className="back-btn" onClick={() => navigate('home')}>← Назад</button>

      {/* ── Карусель ── */}
      <div className="place-carousel-wrap">
        <Carousel images={gallery} name={place.name} />
        <div className="place-hero-overlay">
          <h1 className="place-title-hero">{place.name}</h1>
          <div className="place-hero-meta">
            <span>📍 {place.city}</span>
            <span>🌍 {place.country}</span>
            <span className="hero-rating">⭐ {place.rating} · {place.reviewCount.toLocaleString()} отзывов</span>
          </div>
        </div>
      </div>

      {/* ── Кнопки действий ── */}
      <div className="place-actions-bar">
        <div className="action-btns">
          <button className={`action-btn fav-action ${isFav ? 'active' : ''}`} onClick={() => toggleFavorite(place.id)}>
            {isFav ? '♥ В избранном' : '♡ В избранное'}
          </button>
          <button className={`action-btn visited-action ${isVisited ? 'active' : ''}`} onClick={() => toggleVisited(place.id)}>
            {isVisited ? '✓ Был тут!' : '📍 Был тут!'}
          </button>
        </div>
      </div>

      <div className="place-description">{place.description}</div>

      {/* ── Отзывы ── */}
      <div className="reviews-section">
        <h3>Отзывы ({reviews.length})</h3>
        {displayedReviews.map(rev => (
          <div key={rev.id} className="review-card">
            <div className="rev-header">
              <div className="rev-avatar">{rev.nickname.charAt(0).toUpperCase()}</div>
              <div className="rev-meta">
                <span className="rev-nick">{rev.nickname}</span>
                <span className="rev-rating">⭐ {rev.rating}</span>
              </div>
              <span className="rev-date">{rev.date}</span>
            </div>
            <p className="rev-text">{rev.text}</p>
            {rev.photos && rev.photos.length > 0 && (
              <div className="review-photos-grid">
                {rev.photos.map((url, i) => (
                  <img key={i} src={url} alt={`Фото отзыва ${i + 1}`} className="review-photo-thumb" />
                ))}
              </div>
            )}
          </div>
        ))}
        {reviews.length > 2 && (
          <button className="show-more-btn" onClick={() => setShowAll(!showAll)}>
            {showAll ? 'Скрыть' : `Ещё ${reviews.length - 2} отзыва...`}
          </button>
        )}
      </div>

      {/* ── Форма отзыва ── */}
      {user && (
        <div className="leave-review">
          <h4>Оставить отзыв</h4>
          <div className="review-rating-select">
            <span>Ваша оценка:</span>
            {[1,2,3,4,5].map(n => (
              <button key={n} className={`star-btn ${reviewRating >= n ? 'lit' : ''}`} onClick={() => setReviewRating(n)}>★</button>
            ))}
          </div>
          <textarea
            className="review-textarea"
            placeholder="Поделитесь впечатлениями о посещении этого места..."
            value={reviewText}
            onChange={e => setReviewText(e.target.value)}
            rows={4}
          />

          {/* Прикрепить фото */}
          <div className="review-photo-upload">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              style={{ display: 'none' }}
              onChange={handleAddPhoto}
            />
            <button className="btn-attach-photo" onClick={() => fileInputRef.current?.click()}>
              📷 Прикрепить фото {reviewPhotos.length > 0 ? `(${reviewPhotos.length}/5)` : ''}
            </button>
            {reviewPhotos.length > 0 && (
              <div className="review-photo-previews">
                {reviewPhotos.map((p, i) => (
                  <div key={i} className="preview-thumb-wrap">
                    <img src={p.preview} alt="превью" className="preview-thumb" />
                    <button className="remove-preview" onClick={() => removeReviewPhoto(i)}>×</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button className="btn-primary review-submit" onClick={handleSubmitReview}>
            📤 Отправить отзыв
          </button>
        </div>
      )}

      {/* ── Похожие места ── */}
      <div className="similar-section">
        <h2 className="section-title">Похожие места</h2>
        <div className="similar-row">
          {similar.map(p => <PlaceCard key={p.id} place={p} size="small" />)}
        </div>
      </div>
    </div>
  );
}
