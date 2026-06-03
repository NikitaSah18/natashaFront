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

            <div className="profile-actions">
                <button className="btn-secondary" onClick={() => navigate('favorites')}>❤️ Моё избранное</button>
                <button className="btn-danger" onClick={() => { logout(); navigate('auth'); }}>Выйти</button>
            </div>
        </div>
    );
}