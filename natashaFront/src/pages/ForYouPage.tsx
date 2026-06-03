import React, { useState, useEffect } from 'react';
import { PLACES } from '../data/mockData';
import PlaceCard from '../components/PlaceCard';
import { useAuth } from '../context/AuthContext';

export default function ForYouPage() {
    const { user, favorites, visitedPlaces } = useAuth();
    const [activeFilter, setActiveFilter] = useState<'all' | 'recommended' | 'popular'>('recommended');

    // Рекомендации на основе интересов пользователя
    const recommended = user?.categories?.length
        ? PLACES.filter((p) =>
            p.categories.some((c) => user.categories.includes(c))
        ).sort((a, b) => b.rating - a.rating)
        : PLACES.sort((a, b) => b.reviewCount - a.reviewCount);

    // Популярные места
    const popular = [...PLACES].sort((a, b) => b.reviewCount - a.reviewCount);

    // Новые места (в моках просто последние добавленные)
    const newPlaces = [...PLACES].slice(0, 12);

    // Скоро в пути (места из избранного, которые не посещены)
    const soonToVisit = PLACES.filter(p =>
        favorites.includes(p.id) && !visitedPlaces.includes(p.id)
    );

    // Недавно посещенные
    const recentlyVisited = PLACES.filter(p =>
        visitedPlaces.includes(p.id)
    ).slice(0, 8);

    let displayedPlaces: typeof PLACES = [];
    let sectionTitle = '';

    switch (activeFilter) {
        case 'recommended':
            displayedPlaces = recommended;
            sectionTitle = '🔥 Рекомендации для вас';
            break;
        case 'popular':
            displayedPlaces = popular;
            sectionTitle = '⭐ Популярные места';
            break;
        default:
            displayedPlaces = PLACES;
            sectionTitle = '🌍 Все места';
    }

    return (
        <div className="page for-you-page">
            <div className="for-you-header">
                <h1 className="page-title">✨ Персональные рекомендации</h1>
                <p className="page-subtitle">Подборка мест, которые могут вам понравиться</p>
            </div>

            {/* Фильтры */}
            <div className="for-you-filters">
                <button
                    className={`filter-pill ${activeFilter === 'recommended' ? 'active' : ''}`}
                    onClick={() => setActiveFilter('recommended')}
                >
                    🔥 Рекомендации
                </button>
                <button
                    className={`filter-pill ${activeFilter === 'popular' ? 'active' : ''}`}
                    onClick={() => setActiveFilter('popular')}
                >
                    ⭐ Популярное
                </button>
                <button
                    className={`filter-pill ${activeFilter === 'all' ? 'active' : ''}`}
                    onClick={() => setActiveFilter('all')}
                >
                    🌍 Все места
                </button>
            </div>

            {/* Скоро в пути (если есть) */}
            {soonToVisit.length > 0 && activeFilter === 'recommended' && (
                <section className="for-you-section">
                    <h2 className="section-title">
                        📅 Скоро в пути
                        <span className="section-count">{soonToVisit.length} мест</span>
                    </h2>
                    <div className="cards-grid">
                        {soonToVisit.map((place) => (
                            <PlaceCard key={place.id} place={place} />
                        ))}
                    </div>
                </section>
            )}

            {/* Недавно посещенные */}
            {recentlyVisited.length > 0 && activeFilter === 'recommended' && (
                <section className="for-you-section">
                    <h2 className="section-title">
                        ✅ Недавно посещенные
                        <span className="section-count">{recentlyVisited.length} мест</span>
                    </h2>
                    <div className="cards-grid">
                        {recentlyVisited.map((place) => (
                            <PlaceCard key={place.id} place={place} />
                        ))}
                    </div>
                </section>
            )}

            {/* Основная секция */}
            <section className="for-you-section">
                <h2 className="section-title">
                    {sectionTitle}
                    <span className="section-count">{displayedPlaces.length} мест</span>
                </h2>
                <div className="cards-grid">
                    {displayedPlaces.slice(0, 24).map((place) => (
                        <PlaceCard key={place.id} place={place} />
                    ))}
                </div>
            </section>

            {/* Баннер-вдохновение */}
            <div className="inspire-banner">
                <div className="inspire-content">
                    <span className="inspire-icon">✈️</span>
                    <h3>Путешествуйте больше</h3>
                    <p>Откройте для себя новые направления и впечатления</p>
                    <button className="btn-primary" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        Найти вдохновение
                    </button>
                </div>
            </div>
        </div>
    );
}