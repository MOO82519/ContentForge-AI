<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# ContentForge AI - The Faceless Empire Builder

AI-powered content creation platform with integrated social media management.

View your app in AI Studio: https://ai.studio/apps/6d671a0f-090e-4d1d-9630-1ba8fada5bb4

## Features

- **AI-Powered Content Generation**: Generate video scripts, concepts, and strategies
- **Multi-Platform Support**: YouTube, Facebook, TikTok integration
- **Social Media Integration**: Connected accounts for seamless content distribution
- **Voice Synthesis**: AI-generated voiceovers for your content
- **Video Production**: Automated video creation with Veo engine
- **Analytics Dashboard**: Track performance across all platforms

## Social Media Accounts

This app is integrated with the following social media profiles:

- **Instagram**: [@mogad85](https://www.instagram.com/mogad85?igsh=MXVkN3lzNzJjMzJ6Mw%3D%3D&utm_source=qr)
- **Facebook**: [mogad85](https://www.facebook.com/share/1BHKzmZZji/?mibextid=wwXIfr)
- **TikTok**: [@mogad85](https://www.tiktok.com/@mogad85?_r=1&_t=ZS-956f869ZyOP)

Social media links are displayed in:
- Sidebar (bottom section)
- Dashboard view (Neural Vitals panel)

## Run Locally

**Prerequisites:** Node.js 22+

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key

3. Run the app:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Project Structure

- `App.tsx` - Main application component
- `SocialMediaLinks.tsx` - Social media integration component
- `geminiService.ts` - AI service integration
- `types.ts` - TypeScript type definitions
- `constants.ts` - Application constants

## Customization

To update social media accounts, edit the `SOCIAL_PROFILES` array in `SocialMediaLinks.tsx`:

```typescript
export const SOCIAL_PROFILES: SocialMediaProfile[] = [
  {
    platform: 'instagram',
    url: 'YOUR_INSTAGRAM_URL',
    username: '@your_username'
  },
  // Add more profiles...
];
```
