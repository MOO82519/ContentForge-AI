import React from 'react';

export interface SocialMediaProfile {
  platform: 'instagram' | 'facebook' | 'tiktok';
  url: string;
  username: string;
}

export const SOCIAL_PROFILES: SocialMediaProfile[] = [
  {
    platform: 'instagram',
    url: 'https://www.instagram.com/mogad85?igsh=MXVkN3lzNzJjMzJ6Mw%3D%3D&utm_source=qr',
    username: '@mogad85'
  },
  {
    platform: 'facebook',
    url: 'https://www.facebook.com/share/1BHKzmZZji/?mibextid=wwXIfr',
    username: 'mogad85'
  },
  {
    platform: 'tiktok',
    url: 'https://www.tiktok.com/@mogad85?_r=1&_t=ZS-956f869ZyOP',
    username: '@mogad85'
  }
];

const SocialIcon = ({ platform }: { platform: string }) => {
  const icons: Record<string, string> = {
    instagram: '📷',
    facebook: '👥',
    tiktok: '🎵'
  };
  return <span className="text-xl">{icons[platform] || '🔗'}</span>;
};

const SocialMediaLinks: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`space-y-3 ${className}`}>
      <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
        Connected Accounts
      </h4>
      <div className="space-y-2">
        {SOCIAL_PROFILES.map((profile, index) => (
          <a
            key={index}
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-4 p-4 glass-card rounded-2xl border border-white/5 hover:bg-blue-600/5 hover:border-blue-500/20 transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-500 transition-all">
              <SocialIcon platform={profile.platform} />
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-white capitalize group-hover:text-blue-400 transition-colors">
                {profile.platform}
              </p>
              <p className="text-[10px] text-slate-500 font-medium">
                {profile.username}
              </p>
            </div>
            <span className="text-slate-600 group-hover:text-blue-500 transition-colors text-xs">→</span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default SocialMediaLinks;
