import React, { useEffect, useRef } from 'react';
import { Place } from '../types';

// Координаты для меток
const PLACE_COORDINATES: Record<string, { lat: number; lon: number }> = {
    'Эрмитаж': { lat: 59.940, lon: 30.313 },
    'Лувр': { lat: 48.861, lon: 2.336 },
    'Колизей': { lat: 41.890, lon: 12.492 },
    'Саграда Фамилия': { lat: 41.403, lon: 2.174 },
    'Тадж-Махал': { lat: 27.175, lon: 78.042 },
    'Большой каньон': { lat: 36.106, lon: -112.113 },
    'Байкал': { lat: 53.500, lon: 108.167 },
    'Фудзияма': { lat: 35.360, lon: 138.727 },
    'Мачу-Пикчу': { lat: -13.163, lon: -72.545 },
    'Акрополь': { lat: 37.971, lon: 23.726 },
    'Стоунхендж': { lat: 51.179, lon: -1.826 },
    'Ангкор-Ват': { lat: 13.412, lon: 103.867 },
    'Петра': { lat: 30.328, lon: 35.444 },
    'Чичен-Ица': { lat: 20.682, lon: -88.569 },
    'Великая стена': { lat: 40.431, lon: 116.570 },
    'Венеция': { lat: 45.440, lon: 12.315 },
    'Дубровник': { lat: 42.650, lon: 18.094 },
    'Сантьяго': { lat: -33.448, lon: -70.669 },
    'Рейкьявик': { lat: 64.147, lon: -21.940 },
    'Бали': { lat: -8.340, lon: 115.092 },
    'Амстердам': { lat: 52.367, lon: 4.904 },
    'Прага': { lat: 50.073, lon: 14.418 },
    'Барселона': { lat: 41.385, lon: 2.173 },
    'Токио': { lat: 35.676, lon: 139.764 },
    'Сингапур': { lat: 1.352, lon: 103.820 },
    'Дубай': { lat: 25.204, lon: 55.270 },
    'Марракеш': { lat: 31.629, lon: -7.981 },
    'Киото': { lat: 35.011, lon: 135.768 },
    'Стамбул': { lat: 41.008, lon: 28.978 },
    'Рим': { lat: 41.902, lon: 12.496 },
};

interface Props {
    visitedPlaces: Place[];
}

declare global {
    interface Window {
        ymaps: any;
    }
}

export default function WorldMap({ visitedPlaces }: Props) {
    const mapRef = useRef<HTMLDivElement>(null);
    const mapInstanceRef = useRef<any>(null);
    const markersRef = useRef<any[]>([]);

    // Демо места для показа
    const demoPlaces = [
        {id: 1, name: 'Эрмитаж', country: 'Россия'},
        {id: 2, name: 'Лувр', country: 'Франция'},
        {id: 3, name: 'Колизей', country: 'Италия'},
        {id: 4, name: 'Тадж-Махал', country: 'Индия'},
        {id: 5, name: 'Большой каньон', country: 'США'},
    ] as unknown as Place[];

    const placesToShow = visitedPlaces.length > 0 ? visitedPlaces : demoPlaces;

    useEffect(() => {
        // Загружаем API Яндекс.Карт
        if (!document.querySelector('#yandex-maps-script')) {
            const script = document.createElement('script');
            script.id = 'yandex-maps-script';
            script.src = 'https://api-maps.yandex.ru/2.1/?apikey=YOUR_API_KEY&lang=ru_RU';
            script.onload = () => {
                if (window.ymaps) {
                    window.ymaps.ready(initMap);
                }
            };
            document.head.appendChild(script);
        } else if (window.ymaps) {
            window.ymaps.ready(initMap);
        }

        function initMap() {
            if (mapRef.current && !mapInstanceRef.current && window.ymaps) {
                // Создаем карту
                const map = new window.ymaps.Map(mapRef.current, {
                    center: [20, 0],
                    zoom: 2,
                    controls: ['zoomControl', 'fullscreenControl']
                });

                mapInstanceRef.current = map;

                // Очищаем старые метки
                markersRef.current.forEach(marker => {
                    map.geoObjects.remove(marker);
                });
                markersRef.current = [];

                // Добавляем метки для каждого места
                placesToShow.forEach(place => {
                    const coords = PLACE_COORDINATES[place.name];
                    if (coords) {
                        // Создаем метку
                        const marker = new window.ymaps.Placemark(
                            [coords.lat, coords.lon],
                            {
                                balloonContentHeader: place.name,
                                balloonContentBody: place.country || 'Достопримечательность',
                                balloonContentFooter: '<span style="color: #4a9b6f;">✓ Посещено</span>',
                                hintContent: place.name
                            },
                            {
                                preset: 'islands#redIcon',
                                iconColor: '#e74c3c'
                            }
                        );

                        // Добавляем метку на карту
                        map.geoObjects.add(marker);
                        markersRef.current.push(marker);
                    }
                });

                // Если есть метки, центрируем карту
                if (markersRef.current.length > 0) {
                    const bounds = map.geoObjects.getBounds();
                    if (bounds) {
                        map.setBounds(bounds, {
                            checkZoomRange: true,
                            zoomMargin: 50
                        });
                    }
                }
            }
        }

        return () => {
            if (mapInstanceRef.current) {
                mapInstanceRef.current.destroy();
                mapInstanceRef.current = null;
            }
            markersRef.current = [];
        };
    }, [placesToShow]);

    return (
        <div style={{ width: '100%', marginTop: '20px' }}>
            <div
                ref={mapRef}
                style={{
                    width: '100%',
                    height: '500px',
                    borderRadius: '12px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    backgroundColor: '#f0f0f0'
                }}
            />
            <div style={{
                marginTop: '12px',
                textAlign: 'center',
                fontSize: '14px',
                color: '#555',
                padding: '10px',
                background: '#f5f5f5',
                borderRadius: '8px'
            }}>
                📍 Отмечено мест: {placesToShow.filter(p => PLACE_COORDINATES[p.name]).length}
            </div>
        </div>
    );
}