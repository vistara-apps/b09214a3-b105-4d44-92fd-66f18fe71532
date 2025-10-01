'use client';

import { Sparkles, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export function AIRecommendations() {
  const [recommendations] = useState([
    {
      id: '1',
      title: 'Local Meetup',
      description: 'Connect with local web3 enthusiasts',
      location: 'Downtown Hub',
      attendees: 24,
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400',
    },
    {
      id: '2',
      title: 'Tech Conference',
      description: 'Latest in blockchain technology',
      location: 'Convention Center',
      attendees: 156,
      image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400',
    },
  ]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Sparkles className="text-accent" size={24} />
        <h2 className="text-xl font-semibold text-fg">AI-Driven Recommendations</h2>
      </div>
      
      <p className="text-text-secondary text-sm">
        The universe found very energetic locals by our AI for you. Here are 2 recommendations for this week.
      </p>

      <div className="space-y-3">
        {recommendations.map((event) => (
          <div key={event.id} className="event-card">
            <div className="flex gap-4">
              <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                <img 
                  src={event.image} 
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-fg mb-1">{event.title}</h3>
                <p className="text-sm text-text-secondary mb-2 line-clamp-2">
                  {event.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-xs text-text-secondary">
                    📍 {event.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-accent">{event.attendees} attending</span>
                    <ChevronRight size={16} className="text-text-secondary" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
