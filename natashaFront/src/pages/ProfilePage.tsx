import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useRouter } from '../context/RouterContext';
import WorldMap from '../components/WorldMap.tsx';
import { PLACES } from '../data/mockData';
import type {Place} from "../types";

export default function ProfilePage() {
    const { user, updateUser, logout, visitedPlaces } = useAuth();
    const { navigate } = useRouter();
    const [editing, setEditing] = useState(false);
    const [nickname, setNickname] = useState(user?.nickname || '');
    const [email, setEmail] = useState(user?.email || '');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    // Состояния для формы подачи заявки
    const [showApplicationForm, setShowApplicationForm] = useState(false);
    const [applicationData, setApplicationData] = useState({
        name: '',
        description: '',
        country: '',
        city: '',
        category: '',
        photo: null as File | null,
        photoPreview: ''
    });
    const [applicationError, setApplicationError] = useState('');
    const [applicationSuccess, setApplicationSuccess] = useState(false);

    if (!user) return null;

    const visitedPlacesObjects = visitedPlaces
        .map((name: string) => PLACES.find(p => p.name === name))
        .filter((p): p is Place => p !== undefined);

    const handleSave = () => {
        setError('');
        if (!nickname.trim()) {
            setError('Никнейм не может быть пустым');
            return;
        }
        if (!email.trim() || !email.includes('@')) {
            setError('Введите корректный email');
            return;
        }
        if (password && password !== confirmPassword) {
            setError('Пароли не совпадают');
            return;
        }
        const updates: any = {
            nickname: nickname.trim(),
            email: email.trim()
        };
        if (password) {
            updates.password = password;
        }
        updateUser(updates);
        setEditing(false);
        setPassword('');
        setConfirmPassword('');
    };

    const handleCancel = () => {
        setNickname(user.nickname || '');
        setEmail(user.email || '');
        setPassword('');
        setConfirmPassword('');
        setError('');
        setEditing(false);
    };

    // Обработчики для формы заявки
    const handleApplicationChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setApplicationData({
            ...applicationData,
            [e.target.name]: e.target.value
        });
        setApplicationError('');
    };

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                setApplicationError('Фото не должно превышать 5MB');
                return;
            }
            if (!file.type.startsWith('image/')) {
                setApplicationError('Загрузите изображение');
                return;
            }
            setApplicationData({
                ...applicationData,
                photo: file,
                photoPreview: URL.createObjectURL(file)
            });
        }
    };

    const handleSubmitApplication = (e: React.FormEvent) => {
        e.preventDefault();

        if (!applicationData.name.trim()) {
            setApplicationError('Введите название достопримечательности');
            return;
        }
        if (!applicationData.country.trim()) {
            setApplicationError('Введите страну');
            return;
        }
        if (!applicationData.city.trim()) {
            setApplicationError('Введите город');
            return;
        }
        if (!applicationData.description.trim()) {
            setApplicationError('Введите описание');
            return;
        }

        // Здесь можно отправить данные на сервер
        console.log('Заявка отправлена:', applicationData);

        setApplicationSuccess(true);
        setTimeout(() => {
            setShowApplicationForm(false);
            setApplicationSuccess(false);
            setApplicationData({
                name: '',
                description: '',
                country: '',
                city: '',
                category: '',
                photo: null,
                photoPreview: ''
            });
        }, 2000);
    };

    return (
        <div className="page profile-page">
            <div className="profile-header">
                <div className="profile-avatar-big">
                    {user.nickname?.charAt(0).toUpperCase() || '?'}
                </div>
                <div className="profile-info">
                    {editing ? (
                        <div className="edit-fields">
                            <input className="auth-input" placeholder="Никнейм" value={nickname} onChange={(e) => setNickname(e.target.value)} />
                            <input className="auth-input" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                            <input className="auth-input" type="password" placeholder="Новый пароль" value={password} onChange={(e) => setPassword(e.target.value)} />
                            <input className="auth-input" type="password" placeholder="Подтвердите пароль" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                            {error && <div className="error-message">{error}</div>}
                            <div className="edit-actions">
                                <button className="btn-primary" onClick={handleSave}>Сохранить</button>
                                <button className="btn-secondary" onClick={handleCancel}>Отмена</button>
                            </div>
                        </div>
                    ) : (
                        <>
                            <h1 className="profile-name">@{user.nickname || 'пользователь'}</h1>
                            <p className="profile-email">{user.email || 'email@example.com'}</p>
                            <button className="btn-secondary edit-btn" onClick={() => setEditing(true)}>Редактировать профиль</button>
                        </>
                    )}
                </div>
            </div>

            <div className="visited-section">
                <h2 className="section-title">
                    🗺️ Карта путешествий
                    <span className="visited-count">({visitedPlacesObjects.length} мест)</span>
                </h2>
                <WorldMap visitedPlaces={visitedPlacesObjects} />
            </div>

            {/* Форма подачи заявки */}
            <div className="application-section">
                {!showApplicationForm ? (
                    <button
                        className="btn-application"
                        onClick={() => setShowApplicationForm(true)}
                    >
                        📝 Подать заявку на достопримечательность
                    </button>
                ) : (
                    <div className="application-form">
                        <div className="form-header">
                            <h3>📝 Добавить достопримечательность</h3>
                            <button
                                className="close-form"
                                onClick={() => {
                                    setShowApplicationForm(false);
                                    setApplicationError('');
                                    setApplicationData({
                                        name: '',
                                        description: '',
                                        country: '',
                                        city: '',
                                        category: '',
                                        photo: null,
                                        photoPreview: ''
                                    });
                                }}
                            >
                                ✕
                            </button>
                        </div>

                        {applicationSuccess ? (
                            <div className="success-message">
                                ✅ Заявка успешно отправлена! Модератор рассмотрит её в ближайшее время.
                            </div>
                        ) : (
                            <form onSubmit={handleSubmitApplication}>
                                <div className="form-group">
                                    <label>Название *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={applicationData.name}
                                        onChange={handleApplicationChange}
                                        placeholder="Например: Эйфелева башня"
                                    />
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Страна *</label>
                                        <input
                                            type="text"
                                            name="country"
                                            value={applicationData.country}
                                            onChange={handleApplicationChange}
                                            placeholder="Франция"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Город *</label>
                                        <input
                                            type="text"
                                            name="city"
                                            value={applicationData.city}
                                            onChange={handleApplicationChange}
                                            placeholder="Париж"
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Категория</label>
                                    <select
                                        name="category"
                                        value={applicationData.category}
                                        onChange={handleApplicationChange}
                                    >
                                        <option value="">Выберите категорию</option>
                                        <option value="cultural">Культурный туризм</option>
                                        <option value="nature">Природный туризм</option>
                                        <option value="sport">Спортивный туризм</option>
                                        <option value="beach">Пляжный туризм</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>Описание *</label>
                                    <textarea
                                        name="description"
                                        value={applicationData.description}
                                        onChange={handleApplicationChange}
                                        placeholder="Расскажите об этом месте..."
                                        rows={4}
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Фото (не обязательно)</label>
                                    <div className="photo-upload">
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handlePhotoChange}
                                            id="photo-upload"
                                            style={{ display: 'none' }}
                                        />
                                        {applicationData.photoPreview ? (
                                            <div className="photo-preview">
                                                <img src={applicationData.photoPreview} alt="Preview" />
                                                <button
                                                    type="button"
                                                    onClick={() => setApplicationData({
                                                        ...applicationData,
                                                        photo: null,
                                                        photoPreview: ''
                                                    })}
                                                >
                                                    ✕
                                                </button>
                                            </div>
                                        ) : (
                                            <label htmlFor="photo-upload" className="upload-label">
                                                📸 Загрузить фото
                                            </label>
                                        )}
                                    </div>
                                </div>

                                {applicationError && (
                                    <div className="error-message">{applicationError}</div>
                                )}

                                <div className="form-actions">
                                    <button type="submit" className="btn-primary">
                                        Отправить заявку
                                    </button>
                                    <button
                                        type="button"
                                        className="btn-secondary"
                                        onClick={() => setShowApplicationForm(false)}
                                    >
                                        Отмена
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                )}
            </div>

            <div className="profile-actions">
                <button className="btn-secondary" onClick={() => navigate('favorites')}>❤️ Моё избранное</button>
                <button className="btn-danger" onClick={() => { logout(); navigate('auth'); }}>Выйти</button>
            </div>
        </div>
    );
}