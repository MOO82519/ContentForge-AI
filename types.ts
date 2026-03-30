
export interface UserChannelInfo {
  niche: string;
  platform: 'YouTube' | 'Facebook' | 'Instagram' | 'TikTok' | 'All';
  frequency: string;
  onboardingComplete: boolean;
  socialAccounts: {
    instagram?: string;
    facebook?: string;
    tiktok?: string;
  };
}

export interface ProgressStats {
  youtube: {
    subs: number;
    watchTime: number;
  };
  facebook: {
    followers: number;
    viewMinutes: number;
  };
  instagram: {
    followers: number;
    engagementRate: number;
  };
  tiktok: {
    followers: number;
    videoViews: number;
  };
}

export interface VideoConcept {
  title: string;
  hook: string;
  structure: string;
  visualDirection: string;
  platformNotes?: string;
  seo: {
    description: string;
    tags: string[];
  };
  sources?: GroundingSource[];
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface StoryboardScene {
  id: string;
  text: string;
  visualPrompt: string;
  imageUrl?: string;
  duration: number;
}

export interface StrategyPlan {
  weeks: {
    range: string;
    phase: string;
    focus: string[];
  }[];
}

export interface NicheAnalysis {
  name: string;
  trendScore: number;
  competition: 'Low' | 'Medium' | 'High';
  monetization: string;
  longevity: string;
  platformFit: string;
  sources?: GroundingSource[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum ViewState {
  Dashboard = 'dashboard',
  NicheSelector = 'niche',
  Strategy = 'strategy',
  Creator = 'creator',
  Monetization = 'monetization',
}