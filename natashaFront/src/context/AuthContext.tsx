import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  register: (email: string, password: string, nickname: string) => boolean;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  favorites: string[];
  toggleFavorite: (placeId: string) => void;
  dislikes: string[];
  toggleDislike: (placeId: string) => void;
  visitedPlaces: string[];
  toggleVisited: (placeId: string) => void;
  showOnboarding: boolean;
  setShowOnboarding: (v: boolean) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const MOCK_USERS: User[] = [
  {
    id: 'user-1',
    email: 'test@test.com',
    password: '123456',
    nickname: 'traveler42',
    firstName: 'Иван',
    lastName: 'Петров',
    categories: ['cultural', 'nature'],
    subCategories: { cultural: ['museums', 'galleries'], nature: ['mountains'] },
  } as any,
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<any[]>(MOCK_USERS);
  const [favorites, setFavorites] = useState<string[]>(['place-0', 'place-3', 'place-7']);
  const [dislikes, setDislikes] = useState<string[]>([]);
  const [visitedPlaces, setVisitedPlaces] = useState<string[]>([]);
  const [showOnboarding, setShowOnboarding] = useState(false);

  const login = (email: string, password: string) => {
    const found = users.find((u) => u.email === email && (u as any).password === password);
    if (found) {
      setUser(found);
      return true;
    }
    return false;
  };

  const register = (email: string, password: string, nickname: string) => {
    const exists = users.find((u) => u.email === email);
    if (exists) return false;
    const newUser: any = {
      id: `user-${Date.now()}`,
      email,
      password,
      nickname,
      firstName: '',
      lastName: '',
      categories: [],
      subCategories: {},
    };
    setUsers((prev) => [...prev, newUser]);
    setUser(newUser);
    setShowOnboarding(true);
    return true;
  };

  const logout = () => {
    setUser(null);
    // Не сбрасываем favorites/dislikes при выходе, чтобы сохранить для следующего входа
  };

  const updateUser = (updates: Partial<User>) => {
    setUser((prev) => prev ? { ...prev, ...updates } : null);
  };

  const toggleFavorite = (placeId: string) => {
    setFavorites((prev) =>
        prev.includes(placeId) ? prev.filter((id) => id !== placeId) : [...prev, placeId]
    );
  };

  const toggleDislike = (placeId: string) => {
    setDislikes((prev) =>
        prev.includes(placeId) ? prev.filter((id) => id !== placeId) : [...prev, placeId]
    );
  };

  const toggleVisited = (placeId: string) => {
    setVisitedPlaces((prev) =>
        prev.includes(placeId) ? prev.filter((id) => id !== placeId) : [...prev, placeId]
    );
  };

  return (
      <AuthContext.Provider value={{
        user,
        login,
        register,
        logout,
        updateUser,
        favorites,
        toggleFavorite,
        dislikes,
        toggleDislike,
        visitedPlaces,
        toggleVisited,
        showOnboarding,
        setShowOnboarding,
      }}>
        {children}
      </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}