'use client';

import { AppShell } from '../components/AppShell';
import { Users, TrendingUp } from 'lucide-react';
import { useState, useEffect } from 'react';

interface Community {
  communityId: string;
  communityName: string;
  description: string;
  topic: string;
  members: number;
}

export default function CommunitiesPage() {
  const [communities, setCommunities] = useState<Community[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [joiningCommunity, setJoiningCommunity] = useState<string | null>(null);

  useEffect(() => {
    fetchCommunities();
  }, []);

  const fetchCommunities = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/communities');
      const result = await response.json();

      if (result.success) {
        setCommunities(result.data);
      } else {
        setError(result.error || 'Failed to fetch communities');
      }
    } catch (err) {
      setError('Failed to load communities');
      console.error('Error fetching communities:', err);
    } finally {
      setLoading(false);
    }
  };

  const joinCommunity = async (communityId: string, communityName: string) => {
    try {
      setJoiningCommunity(communityId);
      const response = await fetch('/api/communities', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          communityId,
          userAddress: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e', // Mock user address
        }),
      });

      const result = await response.json();

      if (result.success) {
        // Update local state
        setCommunities(prev =>
          prev.map(community =>
            community.communityId === communityId
              ? { ...community, members: community.members + 1 }
              : community
          )
        );
        alert(`Successfully joined ${communityName}!`);
      } else {
        alert(result.error || 'Failed to join community');
      }
    } catch (err) {
      console.error('Error joining community:', err);
      alert('Failed to join community');
    } finally {
      setJoiningCommunity(null);
    }
  };

  if (loading) {
    return (
      <AppShell>
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-fg mb-2">Communities</h1>
            <p className="text-text-secondary">Connect with like-minded people</p>
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="community-card animate-pulse">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-12 h-12 bg-surface rounded-lg"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-surface rounded w-1/3"></div>
                    <div className="h-3 bg-surface rounded w-1/4"></div>
                  </div>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="h-3 bg-surface rounded w-full"></div>
                  <div className="h-3 bg-surface rounded w-3/4"></div>
                </div>
                <div className="h-10 bg-surface rounded-lg"></div>
              </div>
            ))}
          </div>
        </div>
      </AppShell>
    );
  }

  if (error) {
    return (
      <AppShell>
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-fg mb-2">Communities</h1>
            <p className="text-text-secondary">Connect with like-minded people</p>
          </div>
          <div className="text-center py-8">
            <p className="text-text-secondary mb-4">{error}</p>
            <button
              onClick={fetchCommunities}
              className="btn-primary"
            >
              Try Again
            </button>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-fg mb-2">Communities</h1>
          <p className="text-text-secondary">Connect with like-minded people</p>
        </div>

        {communities.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-text-secondary">No communities found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {communities.map((community) => (
              <div key={community.communityId} className="community-card">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                      <Users className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-fg">{community.communityName}</h3>
                      <p className="text-sm text-text-secondary">
                        {community.members} members • {community.topic}
                      </p>
                    </div>
                  </div>
                  {community.members > 1000 && (
                    <div className="flex items-center gap-1 text-accent text-xs">
                      <TrendingUp size={14} />
                      <span>Popular</span>
                    </div>
                  )}
                </div>

                <p className="text-sm text-text-secondary mb-4">
                  {community.description}
                </p>

                <button
                  onClick={() => joinCommunity(community.communityId, community.communityName)}
                  disabled={joiningCommunity === community.communityId}
                  className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {joiningCommunity === community.communityId ? 'Joining...' : 'Join Community'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
