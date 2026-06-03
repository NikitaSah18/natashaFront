import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useRouter } from '../context/RouterContext';
import { CATEGORIES, SUB_CATEGORIES } from '../data/mockData';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { navigate, setFilters, filters, searchQuery, setSearchQuery, page } = useRouter();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showCategorySidebar, setShowCategorySidebar] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setShowUserMenu(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate('search');
    }
  };

  const handleSubCategorySelect = (categoryId: string, subId: string) => {
    setFilters({ ...filters, category: categoryId, subCategory: subId });
    setShowCategorySidebar(false);
    navigate('search');
  };

  const goToHome = () => {
    setSearchQuery('');
    navigate('home');
  };

  const goToForYou = () => {
    navigate('for-you');
  };

  const goToApplications = () => {
    navigate('applications');
  };

  const goToProfile = () => {
    setShowUserMenu(false);
    navigate('profile');
  };

  const goToFavorites = () => {
    setShowUserMenu(false);
    navigate('favorites');
  };

  const handleLogout = () => {
    setShowUserMenu(false);
    logout();
    navigate('auth');
  };

  return (
      <>
        {/* Category sidebar overlay */}
        {showCategorySidebar && (
            <div className="sidebar-overlay" onClick={() => setShowCategorySidebar(false)}>
              <div className="category-sidebar" onClick={(e) => e.stopPropagation()}>
                <div className="sidebar-inner">
                  <div className="cat-list">
                    {CATEGORIES.map((cat) => (
                        <div
                            key={cat.id}
                            className={`cat-item ${hoveredCategory === cat.id ? 'active' : ''}`}
                            onMouseEnter={() => setHoveredCategory(cat.id)}
                            onClick={() => {
                              if (!SUB_CATEGORIES[cat.id]) {
                                setFilters({ ...filters, category: cat.id, subCategory: null });
                                setShowCategorySidebar(false);
                                navigate('search');
                              }
                            }}
                        >
                          {cat.label}
                        </div>
                    ))}
                  </div>
                  {hoveredCategory && SUB_CATEGORIES[hoveredCategory] && (
                      <div className="subcat-list">
                        {SUB_CATEGORIES[hoveredCategory].map((sub) => (
                            <div
                                key={sub.id}
                                className="subcat-item"
                                onClick={() => handleSubCategorySelect(hoveredCategory, sub.id)}
                            >
                              {sub.label}
                            </div>
                        ))}
                      </div>
                  )}
                </div>
              </div>
            </div>
        )}

        <nav className="navbar">
          <div className="navbar-left">
            <div className="nav-buttons-group">
              <button className="btn-categories" onClick={() => setShowCategorySidebar(!showCategorySidebar)}>
                <span className="cat-icon">≡</span> Категории
              </button>

              <button
                  className={`btn-nav ${page === 'home' ? 'active' : ''}`}
                  onClick={goToHome}
                  title="На главную"
              >
                <span className="nav-icon">🏠</span> Главная
              </button>

              <button
                  className={`btn-nav ${page === 'for-you' ? 'active' : ''}`}
                  onClick={goToForYou}
                  title="Для вас"
              >
                <span className="nav-icon">✨</span> Для вас
              </button>


            </div>
          </div>

          <div className="navbar-center">
            <div className="search-wrap">
              <span className="search-icon">🔍</span>
              <input
                  className="search-input"
                  placeholder="Поиск"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleSearch}
              />
            </div>
          </div>

          <div className="navbar-right">
            {user ? (
                <div className="user-menu-wrap" ref={userMenuRef}>
                  <button className="avatar-btn" onClick={() => setShowUserMenu(!showUserMenu)}>
                    <div className="avatar-circle">
                      {user.nickname?.charAt(0).toUpperCase() || '?'}
                    </div>
                  </button>
                  {showUserMenu && (
                      <div className="user-dropdown">
                        <div className="dropdown-header">{user.nickname}</div>
                        <button className="dropdown-item" onClick={goToProfile}>
                          👤 Профиль
                        </button>
                        <button className="dropdown-item" onClick={goToFavorites}>
                          ❤️ Избранное
                        </button>
                        <button className="dropdown-item" onClick={goToApplications}>
                          📋 Заявки
                        </button>
                        <div className="dropdown-divider" />
                        <button className="dropdown-item danger" onClick={handleLogout}>
                          Выйти
                        </button>
                      </div>
                  )}
                </div>
            ) : (
                <div className="auth-links">
                  <button className="link-btn" onClick={() => navigate('auth')}>Вход</button>
                  <span className="sep">·</span>
                  <button className="link-btn" onClick={() => navigate('auth')}>Регистрация</button>
                </div>
            )}
          </div>
        </nav>
      </>
  );
}