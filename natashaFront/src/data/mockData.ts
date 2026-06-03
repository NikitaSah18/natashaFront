import { Place } from '../types';

export const CATEGORIES = [
  { id: 'beach', label: 'Пляжный' },
  { id: 'cultural', label: 'Культурный' },
  { id: 'event', label: 'Событийный' },
  { id: 'sport', label: 'Спортивный' },
  { id: 'nature', label: 'Природный' },
];

export const SUB_CATEGORIES: Record<string, { id: string; label: string }[]> = {
  cultural: [
    { id: 'museums', label: 'Музеи' },
    { id: 'galleries', label: 'Галереи' },
    { id: 'arch', label: 'Арх объекты' },
    { id: 'religious', label: 'Религиозные места' },
  ],
  nature: [
    { id: 'forests', label: 'Леса' },
    { id: 'mountains', label: 'Горы' },
    { id: 'waterfalls', label: 'Водопады' },
  ],
  beach: [
    { id: 'sea', label: 'Морские' },
    { id: 'lake', label: 'Озёрные' },
    { id: 'river', label: 'Речные' },
  ],
  sport: [
    { id: 'hiking', label: 'Хайкинг' },
    { id: 'skiing', label: 'Лыжи' },
    { id: 'diving', label: 'Дайвинг' },
  ],
  event: [
    { id: 'festivals', label: 'Фестивали' },
    { id: 'exhibitions', label: 'Выставки' },
    { id: 'concerts', label: 'Концерты' },
  ],
};

export const GEOGRAPHY = ['Россия', 'Европа', 'Азия', 'Америка', 'Австралия', 'Океания', 'Африка'];

const COLORS = [
  '#a8c5a0', '#7ba7bc', '#c9a96e', '#b07ba8', '#7bb87b',
  '#bc907a', '#7a9ebc', '#a8bc7b', '#bc7a7a', '#7abcb0',
];

function makePlaces(): Place[] {
  const places: Place[] = [];
  const names = [
    'Эрмитаж', 'Лувр', 'Колизей', 'Саграда Фамилия', 'Тадж-Махал',
    'Большой каньон', 'Байкал', 'Фудзияма', 'Мачу-Пикчу', 'Акрополь',
    'Стоунхендж', 'Ангкор-Ват', 'Петра', 'Чичен-Ица', 'Великая стена',
    'Венеция', 'Дубровник', 'Сантьяго', 'Рейкьявик', 'Бали',
    'Амстердам', 'Прага', 'Барселона', 'Токио', 'Сингапур',
    'Дубай', 'Марракеш', 'Киото', 'Стамбул', 'Рим',
  ];
  const countries = ['Россия', 'Франция', 'Италия', 'Испания', 'Индия', 'США', 'Япония', 'Греция', 'Великобритания', 'Камбоджа'];
  const cities = ['Санкт-Петербург', 'Париж', 'Рим', 'Барселона', 'Агра', 'Аризона', 'Токио', 'Афины', 'Солсбери', 'Сием-Рип'];
  const cats = ['cultural', 'nature', 'beach', 'sport', 'event'];
  const subCats: Record<string, string[]> = {
    cultural: ['museums', 'galleries', 'arch', 'religious'],
    nature: ['forests', 'mountains', 'waterfalls'],
    beach: ['sea', 'lake'],
    sport: ['hiking', 'skiing'],
    event: ['festivals', 'exhibitions'],
  };

  for (let i = 0; i < 30; i++) {
    const cat = cats[i % cats.length];
    const sub = subCats[cat][i % subCats[cat].length];
    const color = COLORS[i % COLORS.length];
    places.push({
      id: `place-${i}`,
      name: names[i % names.length],
      photo: color,
      rating: parseFloat((3.5 + Math.random() * 1.5).toFixed(1)),
      reviewCount: Math.floor(1000 + Math.random() * 100000),
      country: countries[i % countries.length],
      city: cities[i % cities.length],
      categories: [cat],
      subCategories: [sub],
      description: `Удивительное место, которое покоряет своей красотой и историей. Здесь каждый найдёт что-то своё — от завораживающих пейзажей до богатой культурной жизни.`,
      reviews: [
        {
          id: `rev-${i}-1`,
          userId: 'user-1',
          nickname: 'traveler42',
          rating: 5,
          text: 'Потрясающее место! Обязательно вернусь снова. Виды невероятные, атмосфера волшебная.',
          date: '15.03.2024',
        },
        {
          id: `rev-${i}-2`,
          userId: 'user-2',
          nickname: 'wanderlust_ru',
          rating: 4,
          text: 'Очень красиво, хотя в сезон много туристов. Советую приезжать ранним утром.',
          date: '02.01.2024',
        },
      ],
    });
  }
  return places;
}

export const PLACES: Place[] = makePlaces();

export const VISITED_PLACES: Record<string, string[]> = {
  ЕВРОПА: ['Лувр', 'Колизей'],
  АЗИЯ: ['Фудзияма'],
  АМЕРИКА: ['Большой каньон', 'Мачу-Пикчу'],
  АВСТРАЛИЯ: [],
  ОКЕАНИЯ: ['Бали'],
};
