import React, { useState, useEffect } from 'react';
import { PLACES } from '../data/mockData';
import PlaceCard from '../components/PlaceCard';
import { useAuth } from '../context/AuthContext';

// Функция для получения случайного фото из Unsplash (без API ключа)
const getPlaceholderImage = (query: string): string => {
    // Используем Lorem Picsum для надежности (всегда работает)
    const hash = query.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return `https://picsum.photos/seed/${hash}/400/300`;
};

// Или используем Unsplash через прокси (работает без ключа)
const getUnsplashImage = (query: string): string => {
    return `https://source.unsplash.com/featured/400x300?${encodeURIComponent(query)}`;
};

export default function HomePage() {
    const { user, favorites } = useAuth();
    const [imagesLoaded, setImagesLoaded] = useState<Record<string, boolean>>({});
    const [selectedRegion, setSelectedRegion] = useState<string>('all');
    const [currentTipIndex, setCurrentTipIndex] = useState(0);

    const regions = [
        { id: 'all', name: '🌍 Все', icon: '🌍' },
        { id: 'europe', name: '🇪🇺 Европа', icon: '🇪🇺' },
        { id: 'asia', name: '🇯🇵 Азия', icon: '🇯🇵' },
        { id: 'america', name: '🇺🇸 Америка', icon: '🇺🇸' },
        { id: 'russia', name: '🇷🇺 Россия', icon: '🇷🇺' },
    ];

    const travelTips = [
        { title: '✈️ Лучшее время для путешествий', text: 'Весна и осень — идеальное время для посещения большинства стран.' },
        { title: '💰 Экономьте на билетах', text: 'Бронируйте авиабилеты за 2-3 месяца до вылета для лучших цен.' },
        { title: '📱 Полезные приложения', text: 'Google Maps, Google Translate и местные карты оффлайн.' },
        { title: '🎒 Что взять в поездку', text: 'Power bank, аптечка, адаптер для розеток и страховка.' },
    ];

    // "For you" — по интересам пользователя
    const forYou = user?.categories?.length
        ? PLACES.filter((p) => p.categories.some((c) => user.categories.includes(c))).slice(0, 12)
        : PLACES.slice(0, 12);

    // Популярные — по рейтингу
    const popular = [...PLACES].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 12);

    // Новые места (первые в списке)
    const newPlaces = [...PLACES].slice(0, 8);

    // Рекомендации по регионам
    const getPlacesByRegion = () => {
        if (selectedRegion === 'all') return PLACES.slice(0, 8);
        const regionMap: Record<string, string[]> = {
            europe: ['Франция', 'Италия', 'Испания', 'Великобритания', 'Греция', 'Германия'],
            asia: ['Япония', 'Китай', 'Таиланд', 'Индия', 'Сингапур', 'ОАЭ'],
            america: ['США', 'Бразилия', 'Аргентина', 'Канада', 'Мексика', 'Перу'],
            russia: ['Россия'],
        };
        const countries = regionMap[selectedRegion] || [];
        return PLACES.filter(p => countries.includes(p.country)).slice(0, 8);
    };

    useEffect(() => {
        // Автоматическая смена советов каждые 5 секунд
        const interval = setInterval(() => {
            setCurrentTipIndex((prev) => (prev + 1) % travelTips.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    // Предзагрузка изображений
    useEffect(() => {
        const allPlaces = [...forYou, ...popular, ...newPlaces, ...getPlacesByRegion()];
        allPlaces.forEach(place => {
            const img = new Image();
            img.src = getPlaceholderImage(place.name);
            img.onload = () => setImagesLoaded(prev => ({ ...prev, [place.id]: true }));
        });
    }, []);

    return (
        <div className="page home-page">
            {/* Hero баннер */}
            <div className="hero-banner">
                <div className="hero-content">
                    <h1>Откройте мир с нами</h1>
                    <p>Путешествуйте, открывайте новые места и делитесь впечатлениями</p>
                    <div className="hero-stats">
                        <div className="stat">
                            <span className="stat-number">{PLACES.length}+</span>
                            <span className="stat-label">Направлений</span>
                        </div>
                        <div className="stat">
                            <span className="stat-number">{PLACES.reduce((sum, p) => sum + p.reviewCount, 0).toLocaleString()}+</span>
                            <span className="stat-label">Отзывов</span>
                        </div>
                        <div className="stat">
                            <span className="stat-number">24/7</span>
                            <span className="stat-label">Поддержка</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Для вас */}
            <section className="home-section">
                <div className="section-header">
                    <h2 className="section-title">🎯 Для вас</h2>
                    <span className="section-subtitle">Персональные рекомендации</span>
                </div>
                <div className="cards-row">
                    {forYou.map((place) => (
                        <PlaceCard key={place.id} place={place} />
                    ))}
                </div>
            </section>

            {/* Популярное */}
            <section className="home-section">
                <div className="section-header">
                    <h2 className="section-title">⭐ Популярное у пользователей</h2>
                    <span className="section-subtitle">Лучшее по версии путешественников</span>
                </div>
                <div className="cards-row">
                    {popular.map((place) => (
                        <PlaceCard key={place.id} place={place} />
                    ))}
                </div>
            </section>

            {/* Подборка по регионам */}
            <section className="home-section">
                <div className="section-header">
                    <h2 className="section-title">🗺️ Путешествия по регионам</h2>
                    <div className="region-filters">
                        {regions.map(region => (
                            <button
                                key={region.id}
                                className={`region-btn ${selectedRegion === region.id ? 'active' : ''}`}
                                onClick={() => setSelectedRegion(region.id)}
                            >
                                {region.name}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="cards-row">
                    {getPlacesByRegion().map((place) => (
                        <PlaceCard key={place.id} place={place} />
                    ))}
                </div>
            </section>

            {/* Блог/Статьи секция */}
            <section className="blog-section">
                <div className="section-header">
                    <h2 className="section-title">📝 Блог путешественников</h2>
                    <span className="section-subtitle">Советы и вдохновение</span>
                </div>
                <div className="blog-grid">
                    <div className="blog-card">
                        <div className="blog-image">🏔️</div>
                        <div className="blog-content">
                            <span className="blog-category">Советы</span>
                            <h3>10 мест, которые нужно увидеть</h3>
                            <p>Подборка самых впечатляющих достопримечательностей мира...</p>
                            <button className="read-more">Читать →</button>
                        </div>
                    </div>
                    <div className="blog-card">
                        <div className="blog-image">🍜</div>
                        <div className="blog-content">
                            <span className="blog-category">Гастрономия</span>
                            <h3>Кулинарные традиции народов мира</h3>
                            <p>Что попробовать в разных странах: от суши до паэльи...</p>
                            <button className="read-more">Читать →</button>
                        </div>
                    </div>
                    <div className="blog-card">
                        <div className="blog-image">🎒</div>
                        <div className="blog-content">
                            <span className="blog-category">Лайфхаки</span>
                            <h3>Как путешествовать бюджетно</h3>
                            <p>Секреты экономных путешествий и лучшие предложения...</p>
                            <button className="read-more">Читать →</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Советы путешественникам (карусель) */}
            <section className="tips-section">
                <div className="tips-card">
                    <div className="tips-icon">💡</div>
                    <div className="tips-content">
                        <h3>{travelTips[currentTipIndex].title}</h3>
                        <p>{travelTips[currentTipIndex].text}</p>
                    </div>
                    <div className="tips-dots">
                        {travelTips.map((_, index) => (
                            <span
                                key={index}
                                className={`dot ${currentTipIndex === index ? 'active' : ''}`}
                                onClick={() => setCurrentTipIndex(index)}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Рассылка / Подписка */}
            <section className="newsletter-section">
                <div className="newsletter-card">
                    <div className="newsletter-icon">✉️</div>
                    <h3>Подпишитесь на новости</h3>
                    <p>Получайте лучшие предложения и советы первыми</p>
                    <div className="newsletter-form">
                        <input type="email" placeholder="Ваш email" />
                        <button className="btn-primary">Подписаться</button>
                    </div>
                    <span className="newsletter-note">Никакого спама, только полезная информация</span>
                </div>
            </section>
        </div>
    );
}