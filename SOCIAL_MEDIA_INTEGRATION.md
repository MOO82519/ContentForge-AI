# Social Media Integration Guide

## Overview

Your ContentForge AI application now includes a comprehensive social media integration system that allows you to:

- Connect and manage multiple social media accounts (Instagram, Facebook, TikTok, YouTube)
- Publish content directly to your social platforms
- Track analytics and performance metrics across all platforms
- Generate AI-optimized captions and hashtags
- Schedule posts for optimal engagement

## Connected Accounts

Your social media accounts are pre-configured:

### Instagram
- **Username**: @mogad85
- **Profile URL**: https://www.instagram.com/mogad85?igsh=MXVkN3lzNzJjMzJ6Mw%3D%3D&utm_source=qr
- **Platform**: Instagram Stories, Reels, Posts

### Facebook
- **Username**: @mogad85
- **Profile URL**: https://www.facebook.com/share/1BHKzmZZji/?mibextid=wwXIfr
- **Platform**: Facebook Posts, Videos, Stories

### TikTok
- **Username**: @mogad85
- **Profile URL**: https://www.tiktok.com/@mogad85?_r=1&_t=ZS-956f869ZyOP
- **Platform**: TikTok Videos, Shorts

## Features

### 1. Social Media Hub (🌐)

Access the Social Media Hub from the sidebar navigation. This is your central dashboard for all social media operations.

#### Account Management
- View all connected accounts at a glance
- See follower counts and profile information
- Disconnect accounts if needed
- Quick access to profile URLs

#### Platform Analytics
- **Total Posts**: Number of published posts per platform
- **Total Followers**: Combined follower count
- **Total Engagement**: Likes, comments, shares, and views
- **Engagement Rate**: Average engagement per post

### 2. Content Publishing

#### Quick Publish Workflow

1. **Create Content**:
   - Navigate to "Studio Ops" (🎬)
   - Select a video idea
   - Generate a script
   - Produce your video with Veo

2. **Publish to Social Media**:
   - Go to "Social Hub" (🌐)
   - Click "📤 Publish Content"
   - Select target platforms (Instagram, Facebook, TikTok)
   - Choose to auto-generate or write custom caption
   - Add hashtags
   - Click "Publish Now"

#### AI Caption Generation

The system can automatically generate platform-optimized captions:

- **Instagram**: Engaging, emoji-rich captions with call-to-action
- **Facebook**: Story-driven, shareable content
- **TikTok**: Trending, viral-focused with popular hashtags
- **YouTube**: SEO-optimized descriptions with timestamps

To use AI caption generation:
1. Select your target platforms
2. Click "✨ AI Generate"
3. Review and edit the generated caption
4. Customize hashtags as needed

### 3. Publishing Status

Track your content's publishing status:
- **Draft**: Content being prepared
- **Scheduled**: Set to publish at a specific time
- **Published**: Live on platform
- **Failed**: Publishing encountered an error

### 4. Cross-Platform Strategy

#### Best Practices by Platform

**Instagram** (📸)
- Optimal post times: 11 AM - 1 PM, 7 PM - 9 PM
- Content type: High-quality visuals, Reels, Stories
- Hashtags: 10-15 relevant tags
- Caption length: 125-150 characters for optimal engagement

**Facebook** (👤)
- Optimal post times: 1 PM - 4 PM
- Content type: Native videos, shareable content
- Hashtags: 2-3 branded or trending tags
- Caption length: Longer form (100-250 words)

**TikTok** (🎵)
- Optimal post times: 6 AM - 10 AM, 7 PM - 11 PM
- Content type: Short-form video (15-60 seconds)
- Hashtags: 3-5 trending + niche tags
- Caption length: Concise (50-100 characters)

## Technical Implementation

### File Structure

```
/vercel/sandbox/
├── socialMediaTypes.ts      # TypeScript interfaces and types
├── socialMediaService.ts    # API integration and business logic
├── SocialMediaPanel.tsx     # UI component for social hub
├── App.tsx                  # Updated with social media view
├── types.ts                 # Added SocialMedia ViewState
└── constants.ts             # Social media account URLs
```

### Data Storage

The integration uses localStorage for data persistence:

- `cf_social_accounts`: Connected social media accounts
- `cf_social_posts`: Published and scheduled posts
- Account states persist across browser sessions

### API Integration Points

Currently using mock data for demonstration. To connect to real APIs:

1. **Instagram Graph API**
   - OAuth authentication required
   - Requires Facebook Business Account
   - Update `connectAccount()` in socialMediaService.ts

2. **Facebook Graph API**
   - OAuth 2.0 authentication
   - Page access tokens needed
   - Update `publishToSocialMedia()` with actual endpoints

3. **TikTok API**
   - TikTok for Developers account required
   - Content Posting API access
   - Implement OAuth flow

## Future Enhancements

### Planned Features

1. **Scheduled Publishing**
   - Calendar view for scheduled posts
   - Optimal time suggestions based on analytics
   - Bulk scheduling for content batches

2. **Advanced Analytics**
   - Engagement trends over time
   - Best performing content analysis
   - Audience demographics
   - Competitor benchmarking

3. **Content Optimization**
   - A/B testing for captions
   - Hashtag performance tracking
   - Automatic best-time posting
   - Cross-platform content adaptation

4. **Team Collaboration**
   - Multi-user account access
   - Approval workflows
   - Content calendar sharing
   - Comment management

5. **Integration Expansion**
   - LinkedIn
   - Twitter/X
   - Pinterest
   - YouTube Shorts

## Troubleshooting

### Common Issues

**Q: Why can't I see my social accounts?**
A: Make sure localStorage is enabled in your browser. Check browser console for any errors.

**Q: Publishing fails with "Platform not connected"**
A: Reconnect your account from the Social Media Hub.

**Q: Generated captions don't match my brand voice**
A: You can always edit AI-generated captions. Consider creating custom caption templates.

**Q: How do I add a new platform?**
A: Currently, the four main platforms are supported. Additional platforms can be added by extending the types in `socialMediaTypes.ts`.

## Support

For issues or feature requests related to social media integration:
1. Check this documentation
2. Review the code in `socialMediaService.ts`
3. Test with mock data first
4. Ensure all dependencies are installed (`npm install`)

## Security Notes

- Never commit API keys or access tokens to the repository
- Use environment variables for sensitive credentials
- Implement proper OAuth flows for production
- Regularly rotate access tokens
- Follow platform API rate limits

---

**Happy Publishing! 🚀**

Your faceless content empire is now connected across all major social platforms!
