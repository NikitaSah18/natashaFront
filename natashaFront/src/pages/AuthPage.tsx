import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useRouter } from '../context/RouterContext';

export default function AuthPage() {
  const { login, register } = useAuth();
  const { navigate } = useRouter();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');
  const [registered, setRegistered] = useState(false);

  const handleLogin = () => {
    setError('');
    const ok = login(email, password);
    if (ok) navigate('home');
    else setError('Неверный email или пароль');
  };

  const handleRegister = () => {
    setError('');
    if (password !== confirm) { setError('Пароли не совпадают'); return; }
    if (!nickname.trim()) { setError('Введите никнейм'); return; }
    const ok = register(email, password, nickname);
    if (ok) {
      setRegistered(true);
      setTimeout(() => navigate('home'), 1500);
    } else setError('Email уже используется');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <span className="logo-icon">🧭</span>
          <span className="logo-text">Компас</span>
        </div>

        {registered ? (
          <div className="success-msg">
            <div className="success-icon">✉️</div>
            <p>Мы отправили письмо со ссылкой...</p>
            <button className="link-btn" onClick={() => navigate('home')}>Войти</button>
          </div>
        ) : (
          <>
            {mode === 'register' && (
              <input
                className="auth-input"
                placeholder="Никнейм английский"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
              />
            )}
            <input
              className="auth-input"
              placeholder="Эл. почта"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              className="auth-input"
              placeholder="Пароль"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && mode === 'login' && handleLogin()}
            />
            {mode === 'register' && (
              <input
                className="auth-input"
                placeholder="Подтверждение пароля"
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
              />
            )}

            {error && <div className="auth-error">{error}</div>}

            <button
              className="btn-primary auth-btn"
              onClick={mode === 'login' ? handleLogin : handleRegister}
            >
              {mode === 'login' ? 'Войти' : 'Зарегистрироваться'}
            </button>

            <button
              className="link-btn register-link"
              onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}
            >
              {mode === 'login' ? 'Зарегистрироваться' : 'Уже есть аккаунт? Войти'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
