import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import Navbar from './components/Navbar';
import OnboardingModal from './components/OnboardingModal';
import AuthPage from './pages/AuthPage';
import HomePage from './pages/HomePage';
import FavoritesPage from './pages/FavoritesPage';
import SearchPage from './pages/SearchPage';
import PlacePage from './pages/PlacePage';
import ProfilePage from './pages/ProfilePage';
import ForYouPage from './pages/ForYouPage.tsx';
import './App.css';
import ApplicationsPage from "./pages/ApplicationsPage.tsx";

function AppInner() {
    const { page } = useRouter();
    const { showOnboarding } = useAuth();

    if (page === 'auth') return <AuthPage />;

    return (
        <div className="app-shell">
            <Navbar />
            <main className="app-main">
                {page === 'home' && <HomePage />}
                {page === 'favorites' && <FavoritesPage />}
                {page === 'search' && <SearchPage />}
                {page === 'place' && <PlacePage />}
                {page === 'profile' && <ProfilePage />}
                {page === 'for-you' && <ForYouPage />}
                {page === 'applications' && <ApplicationsPage />}
            </main>
            {showOnboarding && <OnboardingModal />}
        </div>
    );
}

export default function App() {
    return (
        <AuthProvider>
            <RouterProvider>
                <AppInner />
            </RouterProvider>
        </AuthProvider>
    );
}