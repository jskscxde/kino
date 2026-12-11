import { Film } from "../models/film";

export const DEMO_FILMS: Film[] = [
    {
        kinopoiskId: 301,
        nameRu: 'Матрица',
        nameEn: 'Matrix',
        nameOriginal: 'The Matrix',
        posterUrl: 'https://avatars.mds.yandex.net/get-kinopoisk-image/4774061/cf1970bc-3f08-4e0e-a095-2fb57c3aa7c6/600x900',
        posterUrlPreview: 'https://avatars.mds.yandex.net/get-kinopoisk-image/4774061/cf1970bc-3f08-4e0e-a095-2fb57c3aa7c6/600x900',
        ratingKinopoisk: 8.5,
        ratingImdb: 8.6,
        year: 1999,
        type: 'FILM',
        genres: [{genre: 'Фантастика'}],
        countries: [{country: 'США'}],
    },
    {
        kinopoiskId: 25000,
        nameRu: 'Музыкант',
        nameEn: 'Matrix',
        nameOriginal: 'The Matrix',
        posterUrl: 'https://avatars.mds.yandex.net/get-kinopoisk-image/10809116/3f9b997e-7f25-46b8-81e5-340c83ada530/600x900',
        posterUrlPreview: 'https://avatars.mds.yandex.net/get-kinopoisk-image/10809116/3f9b997e-7f25-46b8-81e5-340c83ada530/600x900',
        ratingKinopoisk: 6.5,
        ratingImdb: 6.6,
        year: 1993,
        type: 'FILM',
        genres: [{genre: 'Боевик'}],
        countries: [{country: 'США'}],
    },
]