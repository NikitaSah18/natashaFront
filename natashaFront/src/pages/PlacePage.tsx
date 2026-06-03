import React, { useState } from 'react';
import { useRouter } from '../context/RouterContext';
import { useAuth } from '../context/AuthContext';
import { PLACES } from '../data/mockData';
import PlaceCard from '../components/PlaceCard';

export default function PlacePage() {
    const { params, navigate } = useRouter();
    const { favorites, toggleFavorite, visitedPlaces, toggleVisited, user } = useAuth();
    const [reviewText, setReviewText] = useState('');
    const [reviewRating, setReviewRating] = useState(5);
    const [showAll, setShowAll] = useState(false);
    const [reviews, setReviews] = useState(() => {
        const place = PLACES.find((p) => p.id === params.placeId);
        return place?.reviews || [];
    });

    const place = PLACES.find((p) => p.id === params.placeId);
    if (!place) return <div className="page"><p>Место не найдено</p></div>;

    const isFav = favorites.includes(place.id);
    const isVisited = visitedPlaces.includes(place.id);
    const similar = PLACES.filter((p) => p.id !== place.id && p.categories.some(c => place.categories.includes(c))).slice(0, 5);
    const displayedReviews = showAll ? reviews : reviews.slice(0, 2);

    const handleSubmitReview = () => {
        if (!reviewText.trim()) {
            alert('Напишите текст отзыва');
            return;
        }

        const newReview = {
            id: `review-${Date.now()}`,
            nickname: user?.nickname || 'Пользователь',
            rating: reviewRating,
            text: reviewText,
            date: new Date().toLocaleDateString('ru-RU')
        };

        setReviews([newReview, ...reviews]);
        setReviewText('');
        setReviewRating(5);

        // Показываем уведомление
        const notification = document.createElement('div');
        notification.className = 'review-notification';
        notification.textContent = '✅ Отзыв добавлен!';
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 2000);
    };

    return (
        <div className="page place-page">
            <button className="back-btn" onClick={() => navigate('home')}>← Назад</button>

            <h1 className="place-title">{place.name}</h1>

            <div className="place-hero">
                <div className="place-photo-main" style={{ background: place.photo }}>
                    <div className="photo-label">Фото</div>
                </div>

                <div className="place-actions-bar">
                    <div className="place-rating-big">
                        ⭐ {place.rating}
                        <span className="review-count-big">({place.reviewCount.toLocaleString()} отзывов)</span>
                    </div>
                    <div className="action-btns">
                        <button
                            className={`action-btn fav-action ${isFav ? 'active' : ''}`}
                            onClick={() => toggleFavorite(place.id)}
                            title={isFav ? 'Убрать из избранного' : 'В избранное'}
                        >
                            {isFav ? '♥' : '♡'}
                        </button>
                        <button
                            className={`action-btn visited-action ${isVisited ? 'active' : ''}`}
                            onClick={() => toggleVisited(place.id)}
                        >
                            {isVisited ? '✓ Был тут!' : '📍 Был тут!'}
                        </button>
                    </div>
                </div>
            </div>

            <div className="place-meta">
                <div className="meta-item">📍 {place.country}, {place.city}</div>
            </div>

            <div className="place-description">{place.description}</div>

            <div className="reviews-section">
                <h3>Отзывы ({reviews.length})</h3>
                {displayedReviews.map((rev) => (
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
                    </div>
                ))}
                {reviews.length > 2 && (
                    <button className="show-more-btn" onClick={() => setShowAll(!showAll)}>
                        {showAll ? 'Скрыть' : `Ещё ${reviews.length - 2} отзыва...`}
                    </button>
                )}
            </div>

            {user && (
                <div className="leave-review">
                    <h4>Оставить отзыв</h4>
                    <div className="review-rating-select">
                        <span>Ваша оценка:</span>
                        {[1,2,3,4,5].map((n) => (
                            <button
                                key={n}
                                className={`star-btn ${reviewRating >= n ? 'lit' : ''}`}
                                onClick={() => setReviewRating(n)}
                            >★</button>
                        ))}
                    </div>
                    <textarea
                        className="review-textarea"
                        placeholder="Поделитесь впечатлениями о посещении этого места..."
                        value={reviewText}
                        onChange={(e) => setReviewText(e.target.value)}
                        rows={4}
                    />
                    <button className="btn-primary review-submit" onClick={handleSubmitReview}>
                        📤 Отправить отзыв
                    </button>
                </div>
            )}

            <div className="similar-section">
                <h2 className="section-title">Похожие места</h2>
                <div className="similar-row">
                    {similar.map((p) => (
                        <PlaceCard key={p.id} place={p} size="small" />
                    ))}
                </div>
            </div>
        </div>
    );
}