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
      description: 'Самый высокий водопад в мире (979 м). Находится в тропических лесах Венесуэлы. Внесён в список Всемирного наследия ЮНЕСКО.',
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
      description: 'Сиднейский оперный театр — одно из самых узнаваемых зданий мира. Символ Австралии и шедевр архитектуры XX века.',
      country: 'Австралия',
      city: 'Сидней',
      category: 'cultural',
      photoPreview: '',
      status: 'approved',
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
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
      description: 'Знаменитый собор на Красной площади в Москве. Построен в 1555–1561 годах. Является символом русской архитектуры.',
      country: 'Россия',
      city: 'Москва',
      category: 'cultural',
      photoPreview: '',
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

  const getCategoryName = (category: string) => {
    switch (category) {
      case 'cultural': return '🏛️ Культурный';
      case 'nature': return '🌿 Природный';
      case 'sport': return '⚽ Спортивный';
      case 'beach': return '🏖️ Пляжный';
      default: return category;
    }
  };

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
                  </div>
              ))
          )}
        </div>

        {/* Модальное окно с деталями заявки */}
        {selectedApp && (
            <div className="modal-overlay" onClick={() => setSelectedApp(null)}>
              <div className="modal-content applications-modal" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={() => setSelectedApp(null)}>✕</button>
                <h2>{selectedApp.name}</h2>
                <div className="modal-details">
                  <div className="detail-row">
                    <span className="detail-label">📍 Страна:</span>
                    <span className="detail-value">{selectedApp.country}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">🏙️ Город:</span>
                    <span className="detail-value">{selectedApp.city}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">📂 Категория:</span>
                    <span className="detail-value">{getCategoryName(selectedApp.category)}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">👤 Заявитель:</span>
                    <span className="detail-value">{selectedApp.userNickname}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">📅 Дата:</span>
                    <span className="detail-value">{new Date(selectedApp.createdAt).toLocaleString('ru-RU')}</span>
                  </div>
                  <div className="detail-description">
                    <span className="detail-label">📝 Описание:</span>
                    <p className="full-description">{selectedApp.description}</p>
                  </div>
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