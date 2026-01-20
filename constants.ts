
import { League, NewsItem, TeamStats } from './types';

const MOCK_STATS_GENERIC: TeamStats = { form: ['W', 'D', 'W', 'L', 'W'], wins: 10, draws: 5, losses: 3 };

export const MOCK_LEAGUES: League[] = [
  {
    name: "الدوري الإنجليزي الممتاز",
    logo: "https://upload.wikimedia.org/wikipedia/en/f/f2/Premier_League_Logo.svg",
    matches: [
      {
        id: "1",
        homeTeam: { 
          name: "برايتون", 
          logo: "https://upload.wikimedia.org/wikipedia/en/f/fd/Brighton_%26_Hove_Albion_logo.svg",
          stats: MOCK_STATS_GENERIC
        },
        awayTeam: { 
          name: "بورنموث", 
          logo: "https://upload.wikimedia.org/wikipedia/en/e/e5/AFC_Bournemouth_%282013%29.svg",
          stats: MOCK_STATS_GENERIC
        },
        score: "1 - 1",
        status: "إنتهت المباراة",
        isLive: false,
        hasVideo: true,
        // Fix: Added missing date property required by Match interface
        date: "2024-05-19"
      }
    ]
  },
  {
    name: "الدوري الإسباني",
    logo: "https://upload.wikimedia.org/wikipedia/commons/b/bb/LaLiga_Logo_2023.svg",
    matches: [
      {
        id: "2",
        homeTeam: { 
          name: "إلتشى", 
          logo: "https://upload.wikimedia.org/wikipedia/en/a/a7/Elche_CF_logo.svg",
          stats: MOCK_STATS_GENERIC
        },
        awayTeam: { 
          name: "إشبيلية", 
          logo: "https://upload.wikimedia.org/wikipedia/en/3/3b/Sevilla_FC_logo.svg",
          stats: MOCK_STATS_GENERIC
        },
        score: "2 - 2",
        status: "إنتهت المباراة",
        isLive: false,
        hasVideo: true,
        // Fix: Added missing date property required by Match interface
        date: "2024-05-19"
      }
    ]
  },
  {
    name: "الدوري الإيطالي",
    logo: "https://upload.wikimedia.org/wikipedia/commons/e/e9/Serie_A_logo_2022.svg",
    matches: [
      {
        id: "3",
        homeTeam: { 
          name: "كريمونيسي", 
          logo: "https://upload.wikimedia.org/wikipedia/en/7/7b/US_Cremonese_logo.svg",
          stats: MOCK_STATS_GENERIC
        },
        awayTeam: { 
          name: "هيلاس فيرونا", 
          logo: "https://upload.wikimedia.org/wikipedia/en/9/92/Hellas_Verona_FC_logo.svg",
          stats: MOCK_STATS_GENERIC
        },
        score: "0 - 0",
        status: "إنتهت المباراة",
        isLive: false,
        hasVideo: true,
        // Fix: Added missing date property required by Match interface
        date: "2024-05-19"
      },
      {
        id: "4",
        homeTeam: { 
          name: "لاتسيو", 
          logo: "https://upload.wikimedia.org/wikipedia/en/c/ce/S.S._Lazio_badge.svg",
          stats: MOCK_STATS_GENERIC
        },
        awayTeam: { 
          name: "كومو", 
          logo: "https://upload.wikimedia.org/wikipedia/en/a/ad/Como_1907_logo.svg",
          stats: MOCK_STATS_GENERIC
        },
        score: "0 - 3",
        status: "إنتهت المباراة",
        isLive: false,
        hasVideo: true,
        // Fix: Added missing date property required by Match interface
        date: "2024-05-19"
      }
    ]
  },
  {
    name: "الدوري التركي الممتاز",
    logo: "https://upload.wikimedia.org/wikipedia/en/0/01/S%C3%BCper_Lig_logo.svg",
    matches: [
      {
        id: "6",
        homeTeam: { 
          name: "بشكتاش", 
          logo: "https://upload.wikimedia.org/wikipedia/en/7/7b/Be%C5%9Fikta%C5%9F_JK_logo.svg",
          stats: MOCK_STATS_GENERIC
        },
        awayTeam: { 
          name: "قيصرى سبور", 
          logo: "https://upload.wikimedia.org/wikipedia/en/a/a2/Kayserispor_logo.svg",
          stats: MOCK_STATS_GENERIC
        },
        score: "0 - 1",
        status: "إنتهت المباراة",
        isLive: false,
        hasVideo: false,
        // Fix: Added missing date property required by Match interface
        date: "2024-05-19"
      }
    ]
  }
];

export const MOCK_NEWS: NewsItem[] = [
  {
    id: "n1",
    title: "رسمياً.. نتائج قرعة ربع نهائي كأس ملك إسبانيا",
    description: "أقيمت اليوم الاثنين قرعة دور ربع النهائي لبطولة كأس ملك إسبانيا والتي أسفرت عن مواجهات نارية...",
    image: "https://picsum.photos/seed/copa/800/400",
    date: "2026-01-19",
    category: "كأس ملك إسبانيا",
    featured: true
  }
];
