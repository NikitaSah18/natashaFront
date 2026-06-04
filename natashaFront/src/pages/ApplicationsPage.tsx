import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useRouter } from '../context/RouterContext';
import { Application } from '../types';

export default function ApplicationsPage() {
    const { user } = useAuth();
    const { navigate } = useRouter();
    const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
    const [selectedApp, setSelectedApp] = useState<Application | null>(null);

    // Состояние для заявок (хранится только в памяти, не в localStorage)
    const [applications, setApplications] = useState<Application[]>(() => {
        // Демо-заявки - всегда одни и те же при загрузке
        return [
            {
                id: 'demo-1',
                name: 'Эйфелева башня',
                description: 'Знаменитая металлическая башня в Париже, символ Франции. Построена в 1889 году. Высота 330 метров. Одна из самых посещаемых достопримечательностей мира.',
                country: 'Франция',
                city: 'Париж',
                category: 'cultural',
                photoPreview: '',
                status: 'pending',
                createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
                userId: 'demo-user-1',
                userNickname: 'paris_lover'
            },
            {
                id: 'demo-2',
                name: 'Статуя Свободы',
                description: 'Монументальная статуя на острове Свободы в Нью-Йоркской гавани. Подарок от Франции к 100-летию Декларации независимости США.',
                country: 'США',
                city: 'Нью-Йорк',
                category: 'cultural',
                photoPreview: '',
                status: 'approved',
                createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
                userId: 'demo-user-2',
                userNickname: 'nyc_traveler'
            },
            {
                id: 'demo-3',
                name: 'Гора Килиманджаро',
                description: 'Высочайшая гора Африки (5895 м). Находится на северо-востоке Танзании. Популярное место для треккинга и альпинизма.',
                country: 'Танзания',
                city: 'Аруша',
                category: 'nature',
                photoPreview: '',
                status: 'pending',
                createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
                userId: 'demo-user-3',
                userNickname: 'adventurer'
            },
            {
                id: 'demo-4',
                name: 'Водопад Анхель',
                description: 'Самый высокий водопад в мире (979 м). Находится в тропических лесах Венесуэлы.',
                country: 'Венесуэла',
                city: 'Канайма',
                category: 'nature',
                photoPreview: '',
                status: 'rejected',
                createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
                userId: 'demo-user-4',
                userNickname: 'nature_lover'
            },
            {
                id: 'demo-5',
                name: 'Храм Неба',
                description: 'Храмовый комплекс в центре Пекина, построенный в 1420 году. Использовался для жертвоприношений и молитв о богатом урожае.',
                country: 'Китай',
                city: 'Пекин',
                category: 'cultural',
                photoPreview: '',
                status: 'pending',
                createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
                userId: 'demo-user-5',
                userNickname: 'china_explorer'
            },
            {
                id: 'demo-6',
                name: 'Сиднейский оперный театр',
                description: 'Сиднейский оперный театр — одно из самых узнаваемых зданий мира. Символ Австралии.',
                country: 'Австралия',
                city: 'Сидней',
                category: 'cultural',
                photoPreview: '',
                status: 'approved',
                createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
                userId: 'demo-user-6',
                userNickname: 'aussie_traveler'
            },
            {
                id: 'demo-7',
                name: 'Северное сияние',
                description: 'Уникальное природное явление на севере Норвегии. Лучшее время для наблюдения — с сентября по март.',
                country: 'Норвегия',
                city: 'Тромсё',
                category: 'nature',
                photoPreview: '',
                status: 'pending',
                createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
                userId: 'demo-user-7',
                userNickname: 'aurora_hunter'
            },
            {
                id: 'demo-8',
                name: 'Собор Василия Блаженного',
                description: 'Знаменитый собор на Красной площади в Москве. Построен в 1555–1561 годах.',
                country: 'Россия',
                city: 'Москва',
                category: 'cultural',
                photoPreview: '',
                status: 'rejected',
                createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
                userId: 'demo-user-8',
                userNickname: 'russia_lover'
            },
            {
                id: 'demo-9',
                name: 'Великая Китайская стена',
                description: 'Огромное оборонительное сооружение, протянувшееся на тысячи километров через весь Китай.',
                country: 'Китай',
                city: 'Пекин',
                category: 'cultural',
                photoPreview: '',
                status: 'pending',
                createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
                userId: 'demo-user-9',
                userNickname: 'great_wall_fan'
            },
            {
                id: 'demo-10',
                name: 'Мачу-Пикчу',
                description: 'Древний город инков в Перу, расположенный высоко в Андах. Одно из новых чудес света.',
                country: 'Перу',
                city: 'Куско',
                category: 'cultural',
                photoPreview: '',
                status: 'pending',
                createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
                userId: 'demo-user-10',
                userNickname: 'inca_trail'
            }
        ];
    });

    // Просто меняем статус в памяти, ничего не сохраняем
    const changeStatus = (id: string, newStatus: 'pending' | 'approved' | 'rejected') => {
        const updated = applications.map(app =>
            app.id === id ? { ...app, status: newStatus } : app
        );
        setApplications(updated);
        if (selectedApp && selectedApp.id === id) {
            setSelectedApp({ ...selectedApp, status: newStatus });
        }
    };

    const filteredApps = applications.filter(app =>
        filter === 'all' ? true : app.status === filter
    );

    const getCategoryName = (category: string) => {
        switch (category) {
            case 'cultural': return 'Культурный';
            case 'nature': return 'Природный';
            case 'sport': return 'Спортивный';
            case 'beach': return 'Пляжный';
            default: return category;
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'pending': return <span className="status-badge pending">На рассмотрении</span>;
            case 'approved': return <span className="status-badge approved">Одобрено</span>;
            case 'rejected': return <span className="status-badge rejected">Отклонено</span>;
            default: return null;
        }
    };

    return (
        <div className="page applications-page">
            <div className="page-header">
                <h1 className="page-title">Заявки на добавление достопримечательностей</h1>
                <button className="back-btn" onClick={() => navigate('home')}>Назад</button>
            </div>

            <div className="applications-filters">
                <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
                    Все ({applications.length})
                </button>
                <button className={`filter-btn ${filter === 'pending' ? 'active' : ''}`} onClick={() => setFilter('pending')}>
                    На рассмотрении ({applications.filter(a => a.status === 'pending').length})
                </button>
                <button className={`filter-btn ${filter === 'approved' ? 'active' : ''}`} onClick={() => setFilter('approved')}>
                    Одобренные ({applications.filter(a => a.status === 'approved').length})
                </button>
                <button className={`filter-btn ${filter === 'rejected' ? 'active' : ''}`} onClick={() => setFilter('rejected')}>
                    Отклоненные ({applications.filter(a => a.status === 'rejected').length})
                </button>
            </div>

            <div className="applications-grid">
                {filteredApps.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">📭</div>
                        <p>Нет заявок</p>
                    </div>
                ) : (
                    filteredApps.map(app => (
                        <div key={app.id} className="application-card" onClick={() => setSelectedApp(app)}>
                            <div className="app-header">
                                <h3>{app.name}</h3>
                                {getStatusBadge(app.status)}
                            </div>
                            <div className="app-location">{app.country}, {app.city}</div>
                            <div className="app-description">
                                {app.description.length > 100 ? app.description.substring(0, 100) + '...' : app.description}
                            </div>
                            <div className="app-meta">
                                <span>{app.userNickname}</span>
                                <span>{new Date(app.createdAt).toLocaleDateString('ru-RU')}</span>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Модальное окно */}
            {selectedApp && (
                <div className="modal-overlay" onClick={() => setSelectedApp(null)}>
                    <div className="onboarding-modal applications-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header-custom">
                            <h2>{selectedApp.name}</h2>
                            <button className="modal-close-custom" onClick={() => setSelectedApp(null)}>✕</button>
                        </div>

                        <div className="modal-body-custom">
                            <div className="info-row-custom">
                                <span className="info-label-custom">Страна:</span>
                                <span>{selectedApp.country}</span>
                            </div>
                            <div className="info-row-custom">
                                <span className="info-label-custom">Город:</span>
                                <span>{selectedApp.city}</span>
                            </div>
                            <div className="info-row-custom">
                                <span className="info-label-custom">Категория:</span>
                                <span>{getCategoryName(selectedApp.category)}</span>
                            </div>
                            <div className="info-row-custom">
                                <span className="info-label-custom">Заявитель:</span>
                                <span>{selectedApp.userNickname}</span>
                            </div>
                            <div className="info-row-custom">
                                <span className="info-label-custom">Дата:</span>
                                <span>{new Date(selectedApp.createdAt).toLocaleString('ru-RU')}</span>
                            </div>
                            <div className="info-row-custom">
                                <span className="info-label-custom">Статус:</span>
                                <span>{getStatusBadge(selectedApp.status)}</span>
                            </div>
                        </div>

                        <div className="description-custom">
                            <div className="info-label-custom">Описание:</div>
                            <p>{selectedApp.description}</p>
                        </div>

                        <div className="modal-actions-custom">
                            <button
                                className={`status-btn ${selectedApp.status === 'pending' ? 'active' : ''}`}
                                onClick={() => changeStatus(selectedApp.id, 'pending')}
                            >
                                На рассмотрении
                            </button>
                            <button
                                className={`status-btn ${selectedApp.status === 'approved' ? 'active' : ''}`}
                                onClick={() => changeStatus(selectedApp.id, 'approved')}
                            >
                                Одобрить
                            </button>
                            <button
                                className={`status-btn ${selectedApp.status === 'rejected' ? 'active' : ''}`}
                                onClick={() => changeStatus(selectedApp.id, 'rejected')}
                            >
                                Отклонить
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}