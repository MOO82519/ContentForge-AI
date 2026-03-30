import React, { useState, useEffect } from 'react';
import { SocialMediaAccount, SocialMediaStats, PublishOptions } from './socialMediaTypes';
import {
  getConnectedAccounts,
  connectAccount,
  disconnectAccount,
  publishToSocialMedia,
  getSocialMediaStats,
  generateSocialCaption
} from './socialMediaService';

interface SocialMediaPanelProps {
  videoTitle?: string;
  videoScript?: string;
  videoUrl?: string;
}

const platformColors = {
  instagram: 'from-pink-600 to-purple-600',
  facebook: 'from-blue-600 to-blue-800',
  tiktok: 'from-cyan-500 to-pink-600',
  youtube: 'from-red-600 to-red-800'
};

const platformIcons = {
  instagram: '📸',
  facebook: '👤',
  tiktok: '🎵',
  youtube: '▶️'
};

export const SocialMediaPanel: React.FC<SocialMediaPanelProps> = ({
  videoTitle,
  videoScript,
  videoUrl
}) => {
  const [accounts, setAccounts] = useState<SocialMediaAccount[]>([]);
  const [stats, setStats] = useState<SocialMediaStats[]>([]);
  const [loading, setLoading] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [selectedPlatforms, setSelectedPlatforms] = useState<Set<string>>(new Set());
  const [caption, setCaption] = useState('');
  const [hashtags, setHashtags] = useState('');
  const [showPublishModal, setShowPublishModal] = useState(false);

  useEffect(() => {
    loadAccounts();
    loadStats();
  }, []);

  const loadAccounts = async () => {
    setLoading(true);
    try {
      const connectedAccounts = await getConnectedAccounts();
      setAccounts(connectedAccounts);
    } catch (error) {
      console.error('Failed to load accounts:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const socialStats = await getSocialMediaStats();
      setStats(socialStats);
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  const handleConnect = async (platform: 'instagram' | 'facebook' | 'tiktok' | 'youtube') => {
    setLoading(true);
    try {
      await connectAccount(platform);
      await loadAccounts();
      await loadStats();
    } catch (error) {
      console.error('Failed to connect account:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDisconnect = async (accountId: string) => {
    if (!confirm('Disconnect this account?')) return;
    setLoading(true);
    try {
      await disconnectAccount(accountId);
      await loadAccounts();
      await loadStats();
    } catch (error) {
      console.error('Failed to disconnect account:', error);
    } finally {
      setLoading(false);
    }
  };

  const togglePlatform = (platform: string) => {
    const newSelected = new Set(selectedPlatforms);
    if (newSelected.has(platform)) {
      newSelected.delete(platform);
    } else {
      newSelected.add(platform);
    }
    setSelectedPlatforms(newSelected);
  };

  const handleGenerateCaption = async () => {
    if (!videoTitle || !videoScript) return;
    setLoading(true);
    try {
      const platform = Array.from(selectedPlatforms)[0] as any;
      const result = await generateSocialCaption(videoTitle, videoScript, platform || 'instagram');
      setCaption(result.caption);
      setHashtags(result.hashtags.join(' '));
    } catch (error) {
      console.error('Failed to generate caption:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePublish = async () => {
    if (selectedPlatforms.size === 0) {
      alert('Please select at least one platform');
      return;
    }

    setPublishing(true);
    try {
      const options: PublishOptions = {
        platforms: Array.from(selectedPlatforms) as any,
        caption: caption + '\n\n' + hashtags,
        title: videoTitle,
        hashtags: hashtags.split(' ').filter(h => h.startsWith('#')),
        videoUrl
      };

      await publishToSocialMedia(options);
      alert('Content published successfully!');
      setShowPublishModal(false);
      setCaption('');
      setHashtags('');
      setSelectedPlatforms(new Set());
      await loadStats();
    } catch (error) {
      console.error('Failed to publish:', error);
      alert('Publishing failed. Please try again.');
    } finally {
      setPublishing(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Connected Accounts */}
      <div className="glass p-8 rounded-[3rem] border border-white/5">
        <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest mb-6">
          Connected Accounts
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {accounts.map(account => (
            <div
              key={account.id}
              className="glass-card p-6 rounded-[2rem] border border-white/5 flex items-center justify-between group hover:border-blue-500/20 transition-all"
            >
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${platformColors[account.platform]} flex items-center justify-center text-2xl shadow-lg`}>
                  {platformIcons[account.platform]}
                </div>
                <div>
                  <p className="text-xs font-black text-white uppercase">{account.platform}</p>
                  <a
                    href={account.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] text-blue-400 hover:text-blue-300"
                  >
                    @{account.username}
                  </a>
                  <p className="text-[9px] text-slate-500 mt-1">
                    {account.followers?.toLocaleString()} followers
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleDisconnect(account.id)}
                className="px-3 py-2 text-[9px] font-black uppercase text-red-400 hover:bg-red-500/10 rounded-xl transition-all border border-red-500/20"
              >
                Disconnect
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Platform Stats */}
      <div className="glass p-8 rounded-[3rem] border border-white/5">
        <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest mb-6">
          Platform Performance
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map(stat => (
            <div
              key={stat.platform}
              className="glass-card p-6 rounded-[2rem] border border-white/5 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${platformColors[stat.platform]} flex items-center justify-center text-xl`}>
                  {platformIcons[stat.platform]}
                </div>
                <span className="text-[9px] font-black uppercase text-slate-500">
                  {stat.platform}
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-baseline">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Posts</span>
                  <span className="text-xl font-black text-white">{stat.totalPosts}</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Followers</span>
                  <span className="text-xl font-black text-white">{stat.totalFollowers.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Engagement</span>
                  <span className="text-xl font-black text-blue-500">{stat.totalEngagement.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Publish */}
      <div className="glass p-8 rounded-[3rem] border border-white/5">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest">
            Quick Publish
          </h3>
          <button
            onClick={() => setShowPublishModal(true)}
            disabled={!videoTitle || !videoScript}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-[11px] font-black uppercase transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            📤 Publish Content
          </button>
        </div>

        {!videoTitle && (
          <p className="text-xs text-slate-500 text-center py-8 italic">
            Generate a video script first to enable social media publishing
          </p>
        )}
      </div>

      {/* Publish Modal */}
      {showPublishModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-6">
          <div className="glass max-w-2xl w-full rounded-[3rem] border border-white/5 p-8 space-y-6 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-black text-white uppercase">Publish to Social Media</h3>
              <button
                onClick={() => setShowPublishModal(false)}
                className="text-slate-500 hover:text-white transition-colors text-2xl"
              >
                ×
              </button>
            </div>

            {/* Platform Selection */}
            <div>
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 block">
                Select Platforms
              </label>
              <div className="grid grid-cols-2 gap-3">
                {accounts.map(account => (
                  <button
                    key={account.id}
                    onClick={() => togglePlatform(account.platform)}
                    className={`p-4 rounded-2xl border transition-all ${
                      selectedPlatforms.has(account.platform)
                        ? 'bg-blue-600 border-blue-500 text-white'
                        : 'bg-slate-900/50 border-white/5 text-slate-400 hover:border-blue-500/30'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{platformIcons[account.platform]}</span>
                      <span className="text-xs font-black uppercase">{account.platform}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Caption */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  Caption
                </label>
                <button
                  onClick={handleGenerateCaption}
                  disabled={loading || selectedPlatforms.size === 0}
                  className="text-[9px] font-black uppercase text-blue-400 hover:text-blue-300 transition-colors disabled:opacity-30"
                >
                  ✨ AI Generate
                </button>
              </div>
              <textarea
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="w-full h-32 bg-slate-900/50 border border-white/5 rounded-2xl p-4 text-sm text-white resize-none focus:outline-none focus:border-blue-500/30 transition-all"
                placeholder="Write your caption..."
              />
            </div>

            {/* Hashtags */}
            <div>
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 block">
                Hashtags
              </label>
              <input
                type="text"
                value={hashtags}
                onChange={(e) => setHashtags(e.target.value)}
                className="w-full bg-slate-900/50 border border-white/5 rounded-2xl p-4 text-sm text-white focus:outline-none focus:border-blue-500/30 transition-all"
                placeholder="#ContentCreator #Viral #AI"
              />
            </div>

            {/* Actions */}
            <div className="flex space-x-3 pt-4">
              <button
                onClick={() => setShowPublishModal(false)}
                className="flex-1 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl text-[11px] font-black uppercase transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handlePublish}
                disabled={publishing || selectedPlatforms.size === 0}
                className="flex-1 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-[11px] font-black uppercase transition-all disabled:opacity-50"
              >
                {publishing ? 'Publishing...' : '📤 Publish Now'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
