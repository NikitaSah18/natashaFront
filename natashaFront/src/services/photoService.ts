const PLACE_PHOTOS: Record<string, string> = {
    'Эрмитаж':                 'https://images.unsplash.com/photo-1560816565-c1e12f1b0d38?w=600&q=80',
    'Лувр':                    'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=600&q=80',
    'Колизей':                 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600&q=80',
    'Саграда Фамилия':         'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=600&q=80',
    'Тадж-Махал':              'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&q=80',
    'Большой каньон':          'https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=600&q=80',
    'Байкал':                  'https://images.unsplash.com/photo-1551524559-8af4e6624178?w=600&q=80',
    'Фудзияма':                'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=600&q=80',
    'Мачу-Пикчу':              'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=600&q=80',
    'Акрополь':                'https://images.unsplash.com/photo-1555993539-1732b0258235?w=600&q=80',
    'Стоунхендж':              'https://images.unsplash.com/photo-1565060169194-19fabf63012c?w=600&q=80',
    'Ангкор-Ват':              'https://images.unsplash.com/photo-1548013146-72479768bada?w=600&q=80',
    'Петра':                   'https://images.unsplash.com/photo-1563177978-4c5186b43ba2?w=600&q=80',
    'Чичен-Ица':               'https://images.unsplash.com/photo-1518638150340-f706e86654de?w=600&q=80',
    'Великая стена':           'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=600&q=80',
    'Венеция':                 'https://images.unsplash.com/photo-1514890547357-a9ee288728e0?w=600&q=80',
    'Дубровник':               'https://images.unsplash.com/photo-1555990793-da11153b2473?w=600&q=80',
    'Сантьяго де Компостела':  'https://images.unsplash.com/photo-1568454537842-d933259bb258?w=600&q=80',
    'Рейкьявик':               'https://images.unsplash.com/photo-1551966775-a4daa4151edf?w=600&q=80',
    'Бали':                    'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80',
    'Амстердам':               'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=600&q=80',
    'Прага':                   'https://images.unsplash.com/photo-1592906209472-a36b1f3782ef?w=600&q=80',
    'Барселона':               'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=600&q=80',
    'Токио':                   'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80',
    'Сингапур':                'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600&q=80',
    'Дубай':                   'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80',
    'Марракеш':                'https://images.unsplash.com/photo-1597212618440-806262de4f2b?w=600&q=80',
    'Киото':                   'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80',
    'Стамбул':                 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&q=80',
    'Рим':                     'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=600&q=80',
};

const GRADIENTS = [
    'linear-gradient(135deg,#4a9b6f,#2d6b4a)',
    'linear-gradient(135deg,#7ba7bc,#2d5f7a)',
    'linear-gradient(135deg,#c9a96e,#8a6a30)',
    'linear-gradient(135deg,#b07ba8,#6a3a6a)',
    'linear-gradient(135deg,#7bb87b,#3a7a3a)',
];

function fallbackGradient(name: string): string {
    const idx = name.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % GRADIENTS.length;
    return GRADIENTS[idx];
}

const FALLBACK_URL = 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80';

export function getPlacePhoto(name: string): string {
    return PLACE_PHOTOS[name] ?? FALLBACK_URL;
}

export function getPlacePhotoLarge(name: string): string {
    const url = PLACE_PHOTOS[name] ?? FALLBACK_URL;
    return url.replace('w=600', 'w=1200').replace('q=80', 'q=85');
}

export function getPlaceFallback(name: string): string {
    return fallbackGradient(name);
}