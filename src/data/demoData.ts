export type DemoMediaType = "movie" | "tv_show";
export type DemoStatus = "in_progress" | "completed" | "planned" | "paused" | "dropped";

export interface DemoEpisode {
  id: string;
  seasonNumber: number;
  episodeNumber: number;
  name: string;
  airDate: string;
  runtimeMinutes: number;
  overview: string;
  watched: boolean;
}

export interface DemoSeason {
  seasonNumber: number;
  name: string;
  airDate: string;
  episodes: DemoEpisode[];
}

export interface DemoMediaItem {
  id: string;
  mediaType: DemoMediaType;
  title: string;
  year: number;
  runtimeMinutes: number;
  rating: number | null;
  tmdbRating: number;
  status: DemoStatus;
  inWatchlist: boolean;
  genres: string[];
  overview: string;
  posterGradient: string;
  posterUrl?: string;
  releaseDate: string;
  seasons?: DemoSeason[];
  watchHistory: Array<{
    id: string;
    watchedAt: string;
    episodeCode?: string;
    episodeName?: string;
    isRewatch?: boolean;
    notes?: string;
  }>;
}

export const DEMO_MEDIA: DemoMediaItem[] = [
  {
    id: "tv-severance",
    mediaType: "tv_show",
    title: "Severance",
    year: 2022,
    runtimeMinutes: 50,
    rating: 9.5,
    tmdbRating: 8.4,
    status: "in_progress",
    inWatchlist: false,
    genres: ["Drama", "Sci-Fi", "Mystery"],
    overview:
      "Mark guida un team di impiegati della Lumon Industries i cui ricordi lavorativi sono stati separati chirurgicamente da quelli personali.",
    posterGradient: "from-sky-900 via-slate-900 to-zinc-950",
    posterUrl: "https://image.tmdb.org/t/p/w500/pPHpeI2X1qEd1CS1SeyrdhZ4qnT.jpg",
    releaseDate: "2022-02-18",
    seasons: [
      {
        seasonNumber: 1,
        name: "Season 1",
        airDate: "2022-02-18",
        episodes: [
          {
            id: "sev-s1e1",
            seasonNumber: 1,
            episodeNumber: 1,
            name: "Good News About Hell",
            airDate: "2022-02-18",
            runtimeMinutes: 57,
            overview: "Mark viene promosso a capo reparto mentre una nuova collega si risveglia sul tavolo.",
            watched: true,
          },
          {
            id: "sev-s1e2",
            seasonNumber: 1,
            episodeNumber: 2,
            name: "Half Loop",
            airDate: "2022-02-18",
            runtimeMinutes: 55,
            overview: "Helly fatica ad accettare le regole del piano scisso.",
            watched: true,
          },
          {
            id: "sev-s1e3",
            seasonNumber: 1,
            episodeNumber: 3,
            name: "In Perpetuity",
            airDate: "2022-02-25",
            runtimeMinutes: 56,
            overview: "Il team visita l'Ala della Perpetuità per scoprire le origini della Lumon.",
            watched: true,
          },
          {
            id: "sev-s1e4",
            seasonNumber: 1,
            episodeNumber: 4,
            name: "The You You Are",
            airDate: "2022-03-04",
            runtimeMinutes: 45,
            overview: "Irving fa una scoperta intrigante al lavoro; Helly chiede con forza di licenziarsi.",
            watched: false,
          },
          {
            id: "sev-s1e5",
            seasonNumber: 1,
            episodeNumber: 5,
            name: "The Grim Barbarity of Optics and Design",
            airDate: "2022-03-11",
            runtimeMinutes: 44,
            overview: "Mark e Helly esplorano i corridoi bianchi alla ricerca di risposte.",
            watched: false,
          },
        ],
      },
      {
        seasonNumber: 2,
        name: "Season 2",
        airDate: "2025-01-17",
        episodes: [
          {
            id: "sev-s2e1",
            seasonNumber: 2,
            episodeNumber: 1,
            name: "Hello, Ms. Cobel",
            airDate: "2025-01-17",
            runtimeMinutes: 52,
            overview: "Mark torna al piano scisso ma trova circostanze del tutto cambiate.",
            watched: false,
          },
        ],
      },
    ],
    watchHistory: [
      {
        id: "w-1",
        watchedAt: "2026-12-12T21:15:00Z",
        episodeCode: "S01E03",
        episodeName: "In Perpetuity",
        notes: "Via Apple TV+",
      },
      {
        id: "w-2",
        watchedAt: "2026-12-10T22:00:00Z",
        episodeCode: "S01E02",
        episodeName: "Half Loop",
        notes: "Via Apple TV+",
      },
      {
        id: "w-3",
        watchedAt: "2026-12-08T21:30:00Z",
        episodeCode: "S01E01",
        episodeName: "Good News About Hell",
      },
    ],
  },
  {
    id: "tv-silo",
    mediaType: "tv_show",
    title: "Silo",
    year: 2023,
    runtimeMinutes: 48,
    rating: 8.5,
    tmdbRating: 8.2,
    status: "in_progress",
    inWatchlist: false,
    genres: ["Sci-Fi", "Drama"],
    overview:
      "In un futuro distopico, diecimila persone vivono in un gigantesco silo sotterraneo senza conoscere chi lo abbia costruito.",
    posterGradient: "from-amber-900 via-stone-900 to-zinc-950",
    posterUrl: "https://image.tmdb.org/t/p/w500/c2OijvbFEXBW1onWWopvwrapper.jpg",
    releaseDate: "2023-05-05",
    seasons: [
      {
        seasonNumber: 1,
        name: "Season 1",
        airDate: "2023-05-05",
        episodes: [
          {
            id: "silo-s1e1",
            seasonNumber: 1,
            episodeNumber: 1,
            name: "Freedom Day",
            airDate: "2023-05-05",
            runtimeMinutes: 60,
            overview: "Lo sceriffo Holston mette in dubbio le regole fondamentali del Silo.",
            watched: true,
          },
          {
            id: "silo-s1e2",
            seasonNumber: 1,
            episodeNumber: 2,
            name: "Holston's Pick",
            airDate: "2023-05-05",
            runtimeMinutes: 49,
            overview: "Juliette indaga sulla morte di un collega nelle profondità del generatore.",
            watched: false,
          },
        ],
      },
    ],
    watchHistory: [
      {
        id: "w-4",
        watchedAt: "2026-12-11T20:45:00Z",
        episodeCode: "S01E01",
        episodeName: "Freedom Day",
        notes: "Via Apple TV+",
      },
    ],
  },
  {
    id: "movie-dune-2",
    mediaType: "movie",
    title: "Dune: Part Two",
    year: 2024,
    runtimeMinutes: 166,
    rating: 9.5,
    tmdbRating: 8.3,
    status: "completed",
    inWatchlist: false,
    genres: ["Sci-Fi", "Adventure"],
    overview:
      "Paul Atreides si unisce a Chani e ai Fremen sul sentiero della vendetta contro i cospiratori che hanno distrutto la sua famiglia.",
    posterGradient: "from-orange-900 via-amber-950 to-zinc-950",
    posterUrl: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    releaseDate: "2024-02-28",
    watchHistory: [
      {
        id: "w-5",
        watchedAt: "2026-12-09T21:00:00Z",
        isRewatch: true,
        notes: "Via Plex · 4K HDR",
      },
      {
        id: "w-6",
        watchedAt: "2024-03-02T20:30:00Z",
        notes: "IMAX Cinema",
      },
    ],
  },
  {
    id: "movie-interstellar",
    mediaType: "movie",
    title: "Interstellar",
    year: 2014,
    runtimeMinutes: 169,
    rating: 10,
    tmdbRating: 8.4,
    status: "completed",
    inWatchlist: false,
    genres: ["Sci-Fi", "Drama"],
    overview:
      "Un gruppo di esploratori sfrutta un wormhole appena scoperto per superare i limiti del viaggio spaziale umano.",
    posterGradient: "from-indigo-950 via-blue-950 to-zinc-950",
    posterUrl: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    releaseDate: "2014-11-05",
    watchHistory: [
      {
        id: "w-7",
        watchedAt: "2026-11-28T21:30:00Z",
        isRewatch: true,
        notes: "Via Jellyfin",
      },
    ],
  },
  {
    id: "movie-blade-runner-2049",
    mediaType: "movie",
    title: "Blade Runner 2049",
    year: 2017,
    runtimeMinutes: 164,
    rating: 9,
    tmdbRating: 7.6,
    status: "planned",
    inWatchlist: true,
    genres: ["Sci-Fi", "Thriller"],
    overview:
      "Un nuovo blade runner della LAPD scopre un segreto sepolto da tempo che potrebbe far precipitare la società nel caos.",
    posterGradient: "from-cyan-950 via-slate-900 to-zinc-950",
    posterUrl: "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
    releaseDate: "2017-10-04",
    watchHistory: [],
  },
  {
    id: "movie-oppenheimer",
    mediaType: "movie",
    title: "Oppenheimer",
    year: 2023,
    runtimeMinutes: 181,
    rating: null,
    tmdbRating: 8.1,
    status: "planned",
    inWatchlist: true,
    genres: ["Drama", "History"],
    overview:
      "La storia del fisico J. Robert Oppenheimer e del suo ruolo decisivo nello sviluppo della prima bomba atomica.",
    posterGradient: "from-red-950 via-orange-950 to-zinc-950",
    posterUrl: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    releaseDate: "2023-07-19",
    watchHistory: [],
  },
];

export const DEMO_COLLECTIONS = [
  {
    id: "col-scifi",
    name: "Sci-Fi Essentials",
    description: "I migliori film e serie di fantascienza da vedere e rivedere.",
    visibility: "shared",
    itemIds: ["movie-dune-2", "movie-interstellar", "tv-severance", "movie-blade-runner-2049"],
  },
  {
    id: "col-weekend",
    name: "Weekend Watchlist",
    description: "Titoli in coda per le serate del weekend.",
    visibility: "private",
    itemIds: ["movie-oppenheimer", "tv-silo"],
  },
];

export const DEMO_UPCOMING = [
  {
    mediaId: "tv-severance",
    title: "Severance",
    episodeCode: "S01E04",
    episodeName: "The You You Are",
    dateLabel: "Friday",
  },
  {
    mediaId: "tv-silo",
    title: "Silo",
    episodeCode: "S01E02",
    episodeName: "Holston's Pick",
    dateLabel: "Next week",
  },
];

export function generateDemoHeatmap(): Array<{ dateKey: string; count: number }> {
  const days: Array<{ dateKey: string; count: number }> = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 363; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    // Deterministic realistic-looking activity pattern
    const seed = (i * 37 + d.getDay() * 13) % 19;
    const count = seed < 11 ? 0 : seed < 15 ? 1 : seed < 18 ? 2 : 4;
    days.push({ dateKey: key, count });
  }
  return days;
}
