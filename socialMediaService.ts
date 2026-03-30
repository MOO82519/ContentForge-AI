import { SocialMediaAccount, SocialMediaPost, PublishOptions, SocialMediaStats } from './socialMediaTypes';

// Mock social media accounts - in production, these would come from OAuth
const MOCK_ACCOUNTS: SocialMediaAccount[] = [
  {
    id: 'ig_1',
    platform: 'instagram',
    username: 'mogad85',
    profileUrl: 'https://www.instagram.com/mogad85?igsh=MXVkN3lzNzJjMzJ6Mw%3D%3D&utm_source=qr',
    connected: true,
    profilePicture: '📸',
    followers: 1250
  },
  {
    id: 'fb_1',
    platform: 'facebook',
    username: 'mogad85',
    profileUrl: 'https://www.facebook.com/share/1BHKzmZZji/?mibextid=wwXIfr',
    connected: true,
    profilePicture: '👤',
    followers: 2340
  },
  {
    id: 'tt_1',
    platform: 'tiktok',
    username: 'mogad85',
    profileUrl: 'https://www.tiktok.com/@mogad85?_r=1&_t=ZS-956f869ZyOP',
    connected: true,
    profilePicture: '🎵',
    followers: 5680
  }
];

/**
 * Get all connected social media accounts
 */
export async function getConnectedAccounts(): Promise<SocialMediaAccount[]> {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 500));

  // Get from localStorage if available
  const saved = localStorage.getItem('cf_social_accounts');
  if (saved) {
    return JSON.parse(saved);
  }

  // Return mock accounts and save to localStorage
  localStorage.setItem('cf_social_accounts', JSON.stringify(MOCK_ACCOUNTS));
  return MOCK_ACCOUNTS;
}

/**
 * Connect a new social media account
 */
export async function connectAccount(platform: 'instagram' | 'facebook' | 'tiktok' | 'youtube'): Promise<SocialMediaAccount> {
  // In production, this would redirect to OAuth flow
  // For now, return a mock connected account
  await new Promise(resolve => setTimeout(resolve, 1000));

  const account: SocialMediaAccount = {
    id: `${platform}_${Date.now()}`,
    platform,
    username: 'your_username',
    profileUrl: `https://${platform}.com/your_username`,
    connected: true,
    profilePicture: '👤',
    followers: Math.floor(Math.random() * 10000)
  };

  const accounts = await getConnectedAccounts();
  accounts.push(account);
  localStorage.setItem('cf_social_accounts', JSON.stringify(accounts));

  return account;
}

/**
 * Disconnect a social media account
 */
export async function disconnectAccount(accountId: string): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 500));

  const accounts = await getConnectedAccounts();
  const filtered = accounts.filter(acc => acc.id !== accountId);
  localStorage.setItem('cf_social_accounts', JSON.stringify(filtered));
}

/**
 * Publish content to social media platforms
 */
export async function publishToSocialMedia(options: PublishOptions): Promise<SocialMediaPost[]> {
  // Simulate publishing delay
  await new Promise(resolve => setTimeout(resolve, 2000));

  const posts: SocialMediaPost[] = [];

  for (const platform of options.platforms) {
    const post: SocialMediaPost = {
      id: `post_${platform}_${Date.now()}`,
      platform,
      title: options.title,
      caption: options.caption,
      hashtags: options.hashtags,
      mediaUrl: options.videoUrl,
      thumbnailUrl: options.thumbnailUrl,
      status: options.scheduleTime ? 'scheduled' : 'published',
      scheduledTime: options.scheduleTime,
      publishedAt: options.scheduleTime ? undefined : new Date(),
      postUrl: `https://${platform}.com/p/${Date.now()}`,
      engagement: {
        likes: 0,
        comments: 0,
        shares: 0,
        views: 0
      }
    };

    posts.push(post);
  }

  // Save to localStorage
  const existingPosts = JSON.parse(localStorage.getItem('cf_social_posts') || '[]');
  const allPosts = [...existingPosts, ...posts];
  localStorage.setItem('cf_social_posts', JSON.stringify(allPosts));

  return posts;
}

/**
 * Get all published posts
 */
export async function getPublishedPosts(): Promise<SocialMediaPost[]> {
  await new Promise(resolve => setTimeout(resolve, 300));
  const posts = localStorage.getItem('cf_social_posts');
  return posts ? JSON.parse(posts) : [];
}

/**
 * Get social media analytics
 */
export async function getSocialMediaStats(): Promise<SocialMediaStats[]> {
  await new Promise(resolve => setTimeout(resolve, 500));

  const accounts = await getConnectedAccounts();
  const posts = await getPublishedPosts();

  return accounts.map(account => {
    const accountPosts = posts.filter(p => p.platform === account.platform && p.status === 'published');
    const totalEngagement = accountPosts.reduce((sum, post) =>
      sum + (post.engagement?.likes || 0) + (post.engagement?.comments || 0) + (post.engagement?.shares || 0),
      0
    );

    return {
      platform: account.platform,
      totalPosts: accountPosts.length,
      totalFollowers: account.followers || 0,
      totalEngagement,
      avgEngagementRate: accountPosts.length > 0 ? totalEngagement / accountPosts.length : 0,
      recentPosts: accountPosts.slice(-5)
    };
  });
}

/**
 * Generate optimal posting caption with AI
 */
export async function generateSocialCaption(
  videoTitle: string,
  videoScript: string,
  platform: 'instagram' | 'facebook' | 'tiktok' | 'youtube'
): Promise<{ caption: string; hashtags: string[] }> {
  // Simulate AI generation
  await new Promise(resolve => setTimeout(resolve, 1000));

  const platformCaptions: Record<string, string> = {
    instagram: `${videoTitle}\n\n✨ New content alert! Check out this amazing story.\n\nDrop a 💙 if you agree!`,
    facebook: `${videoTitle}\n\nDive into this incredible journey! Share your thoughts in the comments below. 🚀`,
    tiktok: `${videoTitle} 🔥\n\nPart of the faceless creator movement! #ContentCreator #Viral`,
    youtube: `${videoTitle}\n\nFull video available now! Don't forget to like and subscribe for more content like this.`
  };

  const platformHashtags: Record<string, string[]> = {
    instagram: ['#ContentCreator', '#ViralVideo', '#Storytelling', '#AIContent', '#FacelessChannel'],
    facebook: ['ContentCreation', 'VideoMarketing', 'DigitalCreator', 'SocialMedia'],
    tiktok: ['#FYP', '#Viral', '#ContentCreator', '#AIGenerated', '#Trending'],
    youtube: ['ContentCreation', 'VideoProduction', 'YouTuber', 'NewVideo']
  };

  return {
    caption: platformCaptions[platform],
    hashtags: platformHashtags[platform]
  };
}
