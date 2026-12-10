export type DivisionKey = 'VALORANT' | 'CS2' | 'APEX' | 'BGMI';

export interface DivisionMeta {
  title: string;
  subtitle: string;
  winrate: string;
}

export interface PlayerGear {
  mouse: string;
  keyboard: string;
  sens: string;
}

export interface Player {
  id: string;
  game: DivisionKey;
  ign: string; // Discord ID
  name: string;
  role: string;
  age: number | string;
  social: string;
  flag?: string;
  country?: string;
  avatarUrl?: string;
}

export interface UpcomingMatch {
  id: string;
  game: string;
  event: string;
  opponent: string;
  oppTag: string;
  date: string;
  format: string;
  status: 'UPCOMING' | 'LIVE';
}

export interface MatchResult {
  id: string;
  game: string;
  event: string;
  opponent: string;
  oppTag: string;
  score: string;
  outcome: string;
  date: string;
}

export interface Achievement {
  id: string;
  year: string;
  date: string;
  title: string;
  tournament: string;
  game: DivisionKey;
  placement: '1ST' | '2ND' | '3RD' | 'RESULT';
  prize: string;
  tier: string;
  highlightNote: string;
}

export interface MerchItem {
  id: string;
  name: string;
  category: string;
  price: number;
  sizes?: string[];
  tag: string;
  imageUrl?: string;
  url: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  size: string;
  qty: number;
}

export interface NewsArticle {
  id: string;
  category: string;
  date: string;
  title: string;
  summary: string;
  content: string;
}

export interface ToastMessage {
  id: string;
  message: string;
}

export interface OrgPillar {
  id: string;
  code: string;
  title: string;
  description: string;
  iconName: 'flame' | 'target' | 'shield' | 'globe';
}

export interface OrgMilestone {
  year: string;
  title: string;
  detail: string;
}

export interface AboutData {
  tag: string;
  headline: string;
  highlightedHeadline: string;
  storyLead: string;
  storyBody: string;
  foundedYear: string;
  headquarters: string;
  mission: {
    title: string;
    statement: string;
    points: string[];
  };
  vision: {
    title: string;
    statement: string;
    points: string[];
  };
  pillars: OrgPillar[];
  timeline: OrgMilestone[];
}