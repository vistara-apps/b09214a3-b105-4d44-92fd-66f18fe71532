'use client';

import { Calendar, MapPin, Users } from 'lucide-react';
import { useState } from 'react';

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  price: string;
  attendees: number;
  image: string;
  organizer: string;
}

export function EventFeed() {
  const [events] = useState<Event[]>([
    {
      id: '1',
      title: 'Mortech & Utensils',
      description: 'The onsen',
      date: 'Mar 15, 2024',
      location: 'Tokyo',
      price: '0.05 ETH',
      attendees: 45,
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400',
      organizer: 'Tech Community',
    },
    {
      id: '2',
      title: 'Cactus, Owl',
      description: 'Dinner in the country & Roses',
      date: 'Mar 18, 2024',
      location: 'Austin',
      price: '0.03 ETH',
      attendees: 32,
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=400',
      organizer: 'Food Lovers',
    },
    {
      id: '3',
      title: 'Ideas & Chickery',
      description: 'Get from science',
      date: 'Mar 20, 2024',
      location: 'SF',
      price: '0.08 ETH',
      attendees: 89,
      image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400',
      organizer: 'Innovation Hub',
    },
    {
      id: '4',
      title: 'Bakes in Lorinda',
      description: 'Base disciples',
      date: 'Mar 22, 2024',
      location: 'NYC',
      price: '0.04 ETH',
      attendees: 67,
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400',
      organizer: 'Culinary Arts',
    },
  ]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-fg">Local Events</h2>
        <button className="text-sm text-accent hover:underline">
          See all
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {events.map((event) => (
          <div key={event.id} className="event-card">
            <div className="flex gap-4">
              <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                <img 
                  src={event.image} 
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-fg mb-1">{event.title}</h3>
                <p className="text-sm text-text-secondary mb-2">
                  {event.description}
                </p>
                
                <div className="flex items-center gap-4 text-xs text-text-secondary">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin size={14} />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={14} />
                    <span>{event.attendees}</span>
                  </div>
                </div>
                
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-accent font-semibold">{event.price}</span>
                  <button className="text-xs bg-accent text-white px-3 py-1 rounded-md hover:opacity-90 transition-opacity duration-200">
                    Get Ticket
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
