import React, { createContext, useContext, useState, ReactNode } from 'react';
import { FilterState } from '../types';

type Page = 'auth' | 'home' | 'favorites' | 'profile' | 'place' | 'search' | 'for-you' | 'applications';

interface RouterContextType {
  page: Page;
  navigate: (page: Page, params?: any) => void;
  params: any;
  filters: FilterState;
  setFilters: (f: FilterState) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

const RouterContext = createContext<RouterContextType | null>(null);

export function RouterProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<Page>('auth');
  const [params, setParams] = useState<any>({});
  const [filters, setFilters] = useState<FilterState>({
    category: null,
    subCategory: null,
    geography: [],
    sortByRating: null,
  });
  const [searchQuery, setSearchQuery] = useState('');

  const navigate = (p: Page, newParams?: any) => {
    console.log('🔀 Navigate called to:', p); // Добавь это
    setPage(p);
    setParams(newParams || {});
  };

  return (
    <RouterContext.Provider value={{ page, navigate, params, filters, setFilters, searchQuery, setSearchQuery }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used within RouterProvider');
  return ctx;
}
