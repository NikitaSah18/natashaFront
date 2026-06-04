import React, { useState } from 'react';
import { useRouter } from '../context/RouterContext';
import { useAuth } from '../context/AuthContext';
import { PLACES } from '../data/mockData';
import PlaceCard from '../components/PlaceCard';

// Same photo map as PlaceCard
const PLACE_PHOTOS: Record<string, string> = {
  'Эрмитаж':          'https://images.unsplash.com/photo-1560816565-c1e12f1b0d38?w=900&q=85',
  'Лувр':             'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=900&q=85',
  'Колизей':          'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=900&q=85',
  'Саграда Фамилия':  'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=900&q=85',
  'Тадж-Махал':       'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=900&q=85',
  'Большой каньон':   'https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=900&q=85',
  'Байкал':           'https://images.unsplash.com/photo-1551524559-8af4e6624178?w=900&q=85',
  'Фудзияма':         'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=900&q=85',
  'Мачу-Пикчу':       'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=900&q=85',
  'Акрополь':         'https://images.unsplash.com/photo-1555993539-1732b0258235?w=900&q=85',
  'Стоунхендж':       'https://images.unsplash.com/photo-1565060169194-19fabf63012c?w=900&q=85',
  'Ангкор-Ват':       'https://images.unsplash.com/photo-1548013146-72479768bada?w=900&q=85',
  'Петра':            'https://images.unsplash.com/photo-1563177978-4c5186b43ba2?w=900&q=85',
  'Чичен-Ица':        'https://images.unsplash.com/photo-1518638150340-f706e86654de?w=900&q=85',
  'Великая стена':    'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=900&q=85',
  'Венеция':          'https://images.unsplash.com/photo-1514890547357-a9ee288728e0?w=900&q=85',
  'Дубровник':        'https://images.unsplash.com/photo-1555990793-da11153b2473?w=900&q=85',
  'Сантьяго':         'https://images.unsplash.com/photo-1568454537842-d933259bb258?w=900&q=85',
  'Рейкьявик':        'https://images.unsplash.com/photo-1551966775-a4daa4151edf?w=900&q=85',
  'Бали':             'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900&q=85',
  'Амстердам':        'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=900&q=85',
  'Прага':            'https://images.unsplash.com/photo-1592906209472-a36b1f3782ef?w=900&q=85',
  'Барселона':        'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=900&q=85',
  'Токио':            'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=900&q=85',
  'Сингапур':         'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=900&q=85',
  'Дубай':            'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900&q=85',
  'Марракеш':         'https://images.unsplash.com/photo-1597212618440-806262de4f2b?w=900&q=85',
  'Киото':            'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=900&q=85',
  'Стамбул':          'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=900&q=85',
  'Рим':              'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=900&q=85',
};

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
    const photoUrl = PLACE_PHOTOS[place.name];

    const handleSubmitReview = () => {
        if (!reviewText.trim()) {
            alert('Напишите текст отзыва');
            return;
        }
        const newReview = {
            id: `review-${Date.now()}`,
            userId: user?.id || 'anon',
            nickname: user?.nickname || 'Пользователь',
            rating: reviewRating,
            text: reviewText,
            date: new Date().toLocaleDateString('ru-RU'),
        };
        setReviews([newReview, ...reviews]);
        setReviewText('');
        setReviewRating(5);
        const n = document.createElement('div');
        n.className = 'review-notification';
        n.textContent = '✅ Отзыв добавлен!';
        document.body.appendChild(n);
        setTimeout(() => n.remove(), 2000);
    };

    return (
        <div className="page place-page">
            <button className="back-btn" onClick={() => navigate('home')}>← Назад</button>

            {/* Hero image */}
            <div className="place-hero-img">
                {photoUrl
                    ? <img src={photoUrl} alt={place.name} className="place-hero-photo" />
                    : <div className="place-hero-fallback" style={{ background: place.photo }} />
                }
                <div className="place-hero-overlay">
                    <h1 className="place-title-hero">{place.name}</h1>
                    <div className="place-hero-meta">
                        <span>📍 {place.country}, {place.city}</span>
                        <span className="hero-rating">⭐ {place.rating} · {place.reviewCount.toLocaleString()} отзывов</span>
                    </div>
                </div>
            </div>

            {/* Action bar */}
            <div className="place-actions-bar">
                <div className="action-btns">
                    <button
                        className={`action-btn fav-action ${isFav ? 'active' : ''}`}
                        onClick={() => toggleFavorite(place.id)}
                    >
                        {isFav ? '♥ В избранном' : '♡ В избранное'}
                    </button>
                    <button
                        className={`action-btn visited-action ${isVisited ? 'active' : ''}`}
                        onClick={() => toggleVisited(place.id)}
                    >
                        {isVisited ? '✓ Был тут!' : '📍 Был тут!'}
                    </button>
                </div>
            </div>

            <div className="place-description">{place.description}</div>

            {/* Reviews */}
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
                    {similar.map((p) => <PlaceCard key={p.id} place={p} size="small" />)}
                </div>
            </div>
        </div>
    );
}
