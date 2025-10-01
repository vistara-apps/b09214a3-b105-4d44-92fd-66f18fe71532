import { AppShell } from '../components/AppShell';
import { Users, TrendingUp } from 'lucide-react';

export default function CommunitiesPage() {
  const communities = [
    {
      id: '1',
      name: 'Web3 Builders',
      description: 'Building the decentralized future together',
      members: 1234,
      trending: true,
    },
    {
      id: '2',
      name: 'NFT Collectors',
      description: 'Discover and discuss digital art',
      members: 856,
      trending: false,
    },
    {
      id: '3',
      name: 'DeFi Enthusiasts',
      description: 'Exploring decentralized finance',
      members: 2341,
      trending: true,
    },
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-fg mb-2">Communities</h1>
          <p className="text-text-secondary">Connect with like-minded people</p>
        </div>

        <div className="space-y-4">
          {communities.map((community) => (
            <div key={community.id} className="community-card">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                    <Users className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-fg">{community.name}</h3>
                    <p className="text-sm text-text-secondary">{community.members} members</p>
                  </div>
                </div>
                {community.trending && (
                  <div className="flex items-center gap-1 text-accent text-xs">
                    <TrendingUp size={14} />
                    <span>Trending</span>
                  </div>
                )}
              </div>
              
              <p className="text-sm text-text-secondary mb-4">
                {community.description}
              </p>
              
              <button className="btn-primary w-full">
                Join Community
              </button>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
