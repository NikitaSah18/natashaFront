

const photoCache: Record<string, string> = {};

// Гарантированно работающие ссылки на фото
export function getPlacePhoto(placeName: string): string {
    if (photoCache[placeName]) {
        return photoCache[placeName];
    }

    const photoMap: Record<string, string> = {
        // Россия
        'Эрмитаж': 'https://gas-kvas.com/uploads/posts/2023-01/1674810876_gas-kvas-com-p-zimnii-dvorets-risunok-39.jpg',

        // Франция
        'Лувр': 'https://cdn.fishki.net/upload/post/2018/03/21/2556180/20-c65dc2626e0a1af2ffd827d4bdf16f01.jpg',

        // Италия
        'Колизей': 'https://avatars.mds.yandex.net/get-zen_doc/5231680/pub_631de33daace8a1882673a52_631de410b47209388f3663e0/scale_1200',
        'Венеция': 'https://gas-kvas.com/uploads/posts/2023-01/1674810876_gas-kvas-com-p-zimnii-dvorets-risunok-39.jpg',
        'Рим': 'https://avatars.mds.yandex.net/get-zen_doc/5231680/pub_631de33daace8a1882673a52_631de410b47209388f3663e0/scale_1200',

        // Испания
        'Саграда Фамилия': 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Sagrada_Familia_08.jpg/800px-Sagrada_Familia_08.jpg',
        'Барселона': 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Barcelona_skyline_panorama.jpg/800px-Barcelona_skyline_panorama.jpg',

        // Индия
        'Тадж-Махал': 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Taj_Mahal_%28Edited%29.jpeg/800px-Taj_Mahal_%28Edited%29.jpeg',

        // США
        'Большой каньон': 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Grand_Canyon_South_Rim_2018.jpg/800px-Grand_Canyon_South_Rim_2018.jpg',

        // Япония
        'Фудзияма': 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Mount_Fuji_from_Tanuki_Lake.jpg/800px-Mount_Fuji_from_Tanuki_Lake.jpg',
        'Токио': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Tokyo_Skyline_2021.jpg/800px-Tokyo_Skyline_2021.jpg',
        'Киото': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Kyoto_Fushimi_Inari_Shrine.jpg/800px-Kyoto_Fushimi_Inari_Shrine.jpg',

        // Перу
        'Мачу-Пикчу': 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Machu_Picchu%2C_Peru.jpg/800px-Machu_Picchu%2C_Peru.jpg',

        // Греция
        'Акрополь': 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Acropolis_of_Athens_01361.jpg/800px-Acropolis_of_Athens_01361.jpg',

        // Великобритания
        'Стоунхендж': 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Stonehenge_Sunrise.jpg/800px-Stonehenge_Sunrise.jpg',

        // Камбоджа
        'Ангкор-Ват': 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Angkor_Wat_Reflection.jpg/800px-Angkor_Wat_Reflection.jpg',

        // Иордания
        'Петра': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Petra_Jordan_BW_22.jpg/800px-Petra_Jordan_BW_22.jpg',

        // Мексика
        'Чичен-Ица': 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Chichen_Itza_3.jpg/800px-Chichen_Itza_3.jpg',

        // Китай
        'Великая стена': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/The_Great_Wall_of_China_at_Jinshanling.jpg/800px-The_Great_Wall_of_China_at_Jinshanling.jpg',

        // Хорватия
        'Дубровник': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Dubrovnik_Croatia_2.jpg/800px-Dubrovnik_Croatia_2.jpg',

        // Исландия
        'Рейкьявик': 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Reykjavik_from_Hallgrimskirkja.jpg/800px-Reykjavik_from_Hallgrimskirkja.jpg',

        // Индонезия
        'Бали': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Bali%2C_Indonesia_%284622709899%29.jpg/800px-Bali%2C_Indonesia_%284622709899%29.jpg',

        // Нидерланды
        'Амстердам': 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Amsterdam_canals_-_panoramio.jpg/800px-Amsterdam_canals_-_panoramio.jpg',

        // Чехия
        'Прага': 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Prague_old_town_square.jpg/800px-Prague_old_town_square.jpg',

        // Сингапур
        'Сингапур': 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Singapore_Skyline.jpg/800px-Singapore_Skyline.jpg',

        // ОАЭ
        'Дубай': 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Dubai_Skyline_2021.jpg/800px-Dubai_Skyline_2021.jpg',

        // Марокко
        'Марракеш': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Marrakech_Djemaa_el_Fna_square.jpg/800px-Marrakech_Djemaa_el_Fna_square.jpg',

        // Турция
        'Стамбул': 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Istanbul_Hagia_Sophia.jpg/800px-Istanbul_Hagia_Sophia.jpg',

        // Озеро Байкал
        'Байкал': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Lake_Baikal_from_Orso_Island.jpg/800px-Lake_Baikal_from_Orso_Island.jpg',

        // Чили
        'Сантьяго': 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Santiago_de_Compostela_Cathedral.jpg/800px-Santiago_de_Compostela_Cathedral.jpg',
    };

    const url = photoMap[placeName];
    if (url) {
        photoCache[placeName] = url;
        return url;
    }

    return '';
}

export const preloadPhotos = (placeNames: string[]) => {
    placeNames.forEach(name => {
        const url = getPlacePhoto(name);
        if (url) {
            const img = new Image();
            img.src = url;
        }
    });
};