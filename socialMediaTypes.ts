export interface SocialMediaAccount {
  id: string;
  platform: 'instagram' | 'facebook' | 'tiktok' | 'youtube';
  username: string;
  profileUrl: string;
  connected: boolean;
  accessToken?: string;
  refreshToken?: string;
  expiresAt?: number;
  profilePicture?: string;
  followers?: number;
}

export interface SocialMediaPost {
  id: string;
  platform: 'instagram' | 'facebook' | 'tiktok' | 'youtube';
  title?: string;
  caption: string;
  mediaUrl?: string;
  thumbnailUrl?: string;
  hashtags: string[];
  scheduledTime?: Date;
  status: 'draft' | 'scheduled' | 'published' | 'failed';
  publishedAt?: Date;
  postUrl?: string;
  engagement?: {
    likes: number;
    comments: number;
    shares: number;
    views: number;
  };
}

export interface SocialMediaStats {
  platform: 'instagram' | 'facebook' | 'tiktok' | 'youtube';
  totalPosts: number;
  totalFollowers: number;
  totalEngagement: number;
  avgEngagementRate: number;
  recentPosts: SocialMediaPost[];
}

export interface PublishOptions {
  platforms: ('instagram' | 'facebook' | 'tiktok' | 'youtube')[];
  caption: string;
  title?: string;
  hashtags: string[];
  scheduleTime?: Date;
  videoUrl?: string;
  thumbnailUrl?: string;
}
