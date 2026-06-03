import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useRouter } from '../context/RouterContext';
import { Application } from '../types';

export default function ApplicationsPage() {
    const { user } = useAuth();
    const { navigate } = useRouter();
    const [applications, setApplications] = useState<Application[]>([]);
    const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
    const [selectedApp, setSelectedApp] = useState<Application | null>(null);

    // Демо-заявки для примера
    const demoApplications: Application[] = [
        {
            id: 'demo-1',
            name: 'Эйфелева башня',
            description: 'Знаменитая металлическая башня в Париже, символ Франции. Построена в 1889 году. Высота 330 метров. Одна из самых посещаемых достопримечательностей мира.',
            country: 'Франция',
            city: 'Париж',
            category: 'cultural',
            photoPreview: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Eiffel_Tower_from_the_Trocadero%2C_March_2014.jpg/400px-Eiffel_Tower_from_the_Trocadero%2C_March_2014.jpg',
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
            photoPreview: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Statue_of_Liberty_7.jpg/400px-Statue_of_Liberty_7.jpg',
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
            photoPreview: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Kilimanjaro_Glaciers.jpg/400px-Kilimanjaro_Glaciers.jpg',
            status: 'pending',
            createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
            userId: 'demo-user-3',
            userNickname: 'adventurer'
        },
        {
            id: 'demo-4',
            name: 'Водопад Анхель',
            description: 'Самый высокий водопад в мире (979 м). Находится в тропических лесах Венесуэлы. Внесён в список Всемирного наследия ЮНЕСКО.',
            country: 'Венесуэла',
            city: 'Канайма',
            category: 'nature',
            photoPreview: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Angel_Falls_from_above.jpg/400px-Angel_Falls_from_above.jpg',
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
            photoPreview: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Temple_of_Heaven%2C_Beijing%2C_China_-_panoramio.jpg/400px-Temple_of_Heaven%2C_Beijing%2C_China_-_panoramio.jpg',
            status: 'pending',
            createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
            userId: 'demo-user-5',
            userNickname: 'china_explorer'
        },
        {
            id: 'demo-6',
            name: 'Опера Хаус',
            description: 'Сиднейский оперный театр — одно из самых узнаваемых зданий мира. Символ Австралии и шедевр архитектуры XX века.',
            country: 'Австралия',
            city: 'Сидней',
            category: 'cultural',
            photoPreview: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Sydney_Opera_House_-_Dec_2008.jpg/400px-Sydney_Opera_House_-_Dec_2008.jpg',
            status: 'approved',
            createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
            userId: 'demo-user-6',
            userNickname: 'aussie_traveler'
        },
        {
            id: 'demo-7',
            name: 'Северное сияние в Тромсё',
            description: 'Уникальное природное явление на севере Норвегии. Лучшее время для наблюдения — с сентября по март.',
            country: 'Норвегия',
            city: 'Тромсё',
            category: 'nature',
            photoPreview: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Aurora_Borealis_-_Troms%C3%B8_2014.jpg/400px-Aurora_Borealis_-_Troms%C3%B8_2014.jpg',
            status: 'pending',
            createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
            userId: 'demo-user-7',
            userNickname: 'aurora_hunter'
        },
        {
            id: 'demo-8',
            name: 'Собор Василия Блаженного',
            description: 'Знаменитый собор на Красной площади в Москве. Построен в 1555–1561 годах. Является символом русской архитектуры.',
            country: 'Россия',
            city: 'Москва',
            category: 'cultural',
            photoPreview: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Saint_Basil%27s_Cathedral_and_the_Red_Square.jpg/400px-Saint_Basil%27s_Cathedral_and_the_Red_Square.jpg',
            status: 'approved',
            createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
            userId: 'demo-user-8',
            userNickname: 'russia_lover'
        }
    ];

    // Загружаем заявки из localStorage или используем демо-заявки
    useEffect(() => {
        const saved = localStorage.getItem('place_applications');
        if (saved) {
            const parsed = JSON.parse(saved);
            if (parsed.length > 0) {
                setApplications(parsed);
            } else {
                setApplications(demoApplications);
                localStorage.setItem('place_applications', JSON.stringify(demoApplications));
            }
        } else {
            setApplications(demoApplications);
            localStorage.setItem('place_applications', JSON.stringify(demoApplications));
        }
    }, []);

    // Сохраняем заявки в localStorage
    const saveApplications = (newApps: Application[]) => {
        setApplications(newApps);
        localStorage.setItem('place_applications', JSON.stringify(newApps));
    };

    const handleApprove = (id: string) => {
        const updated = applications.map(app =>
            app.id === id ? { ...app, status: 'approved' as const } : app
        );
        saveApplications(updated);
        setSelectedApp(null);
    };

    const handleReject = (id: string) => {
        const updated = applications.map(app =>
            app.id === id ? { ...app, status: 'rejected' as const } : app
        );
        saveApplications(updated);
        setSelectedApp(null);
    };

    const filteredApps = applications.filter(app =>
        filter === 'all' ? true : app.status === filter
    );

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'pending': return <span className="status-badge pending">⏳ На рассмотрении</span>;
            case 'approved': return <span className="status-badge approved">✅ Одобрено</span>;
            case 'rejected': return <span className="status-badge rejected">❌ Отклонено</span>;
            default: return null;
        }
    };

    return (
        <div className="page applications-page">
            <div className="page-header">
                <h1 className="page-title">📋 Заявки на добавление достопримечательностей</h1>
                <button className="back-btn" onClick={() => navigate('home')}>← Назад</button>
            </div>

            <div className="applications-filters">
                <button
                    className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                    onClick={() => setFilter('all')}
                >
                    Все ({applications.length})
                </button>
                <button
                    className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
                    onClick={() => setFilter('pending')}
                >
                    ⏳ На рассмотрении ({applications.filter(a => a.status === 'pending').length})
                </button>
                <button
                    className={`filter-btn ${filter === 'approved' ? 'active' : ''}`}
                    onClick={() => setFilter('approved')}
                >
                    ✅ Одобренные ({applications.filter(a => a.status === 'approved').length})
                </button>
                <button
                    className={`filter-btn ${filter === 'rejected' ? 'active' : ''}`}
                    onClick={() => setFilter('rejected')}
                >
                    ❌ Отклоненные ({applications.filter(a => a.status === 'rejected').length})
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
                            <div className="app-location">
                                📍 {app.country}, {app.city}
                            </div>
                            <div className="app-description">
                                {app.description.length > 100
                                    ? app.description.substring(0, 100) + '...'
                                    : app.description}
                            </div>
                            <div className="app-meta">
                                <span>👤 {app.userNickname}</span>
                                <span>📅 {new Date(app.createdAt).toLocaleDateString('ru-RU')}</span>
                            </div>
                            {app.photoPreview && (
                                <div className="app-photo">
                                    <img src={app.photoPreview} alt={app.name} />
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>

            {/* Модальное окно с деталями заявки */}
            {selectedApp && (
                <div className="modal-overlay" onClick={() => setSelectedApp(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close" onClick={() => setSelectedApp(null)}>✕</button>
                        <h2>{selectedApp.name}</h2>
                        <div className="modal-details">
                            <p><strong>📍 Страна:</strong> {selectedApp.country}</p>
                            <p><strong>🏙️ Город:</strong> {selectedApp.city}</p>
                            <p><strong>📂 Категория:</strong> {
                                selectedApp.category === 'cultural' ? 'Культурный' :
                                    selectedApp.category === 'nature' ? 'Природный' :
                                        selectedApp.category === 'sport' ? 'Спортивный' :
                                            selectedApp.category === 'beach' ? 'Пляжный' : selectedApp.category
                            }</p>
                            <p><strong>👤 Заявитель:</strong> {selectedApp.userNickname}</p>
                            <p><strong>📅 Дата:</strong> {new Date(selectedApp.createdAt).toLocaleString('ru-RU')}</p>
                            <p><strong>📝 Описание:</strong></p>
                            <p className="full-description">{selectedApp.description}</p>
                            {selectedApp.photoPreview && (
                                <div className="modal-photo">
                                    <img src={selectedApp.photoPreview} alt={selectedApp.name} />
                                </div>
                            )}
                        </div>
                        {selectedApp.status === 'pending' && (
                            <div className="modal-actions">
                                <button className="btn-approve" onClick={() => handleApprove(selectedApp.id)}>
                                    ✅ Одобрить
                                </button>
                                <button className="btn-reject" onClick={() => handleReject(selectedApp.id)}>
                                    ❌ Отклонить
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}