'use client';

import { Sparkles, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

interface AIRecommendation {
  eventName: string;
  description: string;
  category: string;
  price: string;
  reasoning: string;
}

export function AIRecommendations() {
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const fetchRecommendations = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/ai/recommendations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userPreferences: ['Technology', 'Art', 'Food'], // Mock preferences - in production, get from user profile
          pastEvents: ['Tech Meetup', 'Art Gallery'], // Mock past events
          location: 'San Francisco', // Mock location
        }),
      });

      const result = await response.json();

      if (result.success) {
        setRecommendations(result.data);
      } else {
        setError(result.error || 'Failed to fetch recommendations');
      }
    } catch (err) {
      setError('Failed to load AI recommendations');
      console.error('Error fetching AI recommendations:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="text-accent" size={24} />
          <h2 className="text-xl font-semibold text-fg">AI-Driven Recommendations</h2>
        </div>
        <p className="text-text-secondary text-sm">
          Finding personalized recommendations for you...
        </p>
        <div className="space-y-3">
          {[1, 2].map((i) => (
            <div key={i} className="event-card animate-pulse">
              <div className="flex gap-4">
                <div className="w-24 h-24 bg-surface rounded-lg flex-shrink-0"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-surface rounded w-3/4"></div>
                  <div className="h-3 bg-surface rounded w-full"></div>
                  <div className="h-3 bg-surface rounded w-1/2"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="text-accent" size={24} />
          <h2 className="text-xl font-semibold text-fg">AI-Driven Recommendations</h2>
        </div>
        <div className="text-center py-4">
          <p className="text-text-secondary mb-4">{error}</p>
          <button
            onClick={fetchRecommendations}
            className="btn-primary"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Sparkles className="text-accent" size={24} />
        <h2 className="text-xl font-semibold text-fg">AI-Driven Recommendations</h2>
      </div>

      <p className="text-text-secondary text-sm">
        Personalized recommendations based on your interests and past events.
      </p>

      {recommendations.length === 0 ? (
        <div className="text-center py-4">
          <p className="text-text-secondary">No recommendations available</p>
        </div>
      ) : (
        <div className="space-y-3">
          {recommendations.map((event, index) => (
            <div key={index} className="event-card">
              <div className="flex gap-4">
                <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
                  <Sparkles className="text-accent" size={32} />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-fg mb-1">{event.eventName}</h3>
                  <p className="text-sm text-text-secondary mb-2 line-clamp-2">
                    {event.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-text-secondary">
                      🎯 {event.category} • {event.price} ETH
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-accent">AI Recommended</span>
                      <ChevronRight size={16} className="text-text-secondary" />
                    </div>
                  </div>
                  <p className="text-xs text-text-secondary mt-1 italic">
                    {event.reasoning}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
