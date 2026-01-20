
export interface TeamStats {
  form: readonly ('W' | 'D' | 'L')[];
  wins: number;
  draws: number;
  losses: number;
}

export interface Team {
  name: string;
  logo: string;
  stats?: TeamStats;
}

export interface MatchEvent {
  id: string;
  type: 'goal' | 'yellow_card' | 'red_card' | 'substitution';
  minute: number;
  player: string;
  playerIn?: string; // For substitutions
  team: 'home' | 'away';
  isFeatured: boolean;
}

export interface Match {
  id: string;
  homeTeam: Team;
  awayTeam: Team;
  score: string;
  status: string;
  time?: string;
  hasVideo?: boolean;
  isLive?: boolean;
  minute?: number;
  date: string; // ISO format YYYY-MM-DD
  events?: MatchEvent[];
}

export interface League {
  name: string;
  logo: string;
  matches: Match[];
}

export interface DailyMatches {
  [date: string]: League[];
}

export interface NewsItem {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
  category: string;
  featured?: boolean;
}
