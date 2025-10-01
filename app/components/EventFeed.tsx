'use client';

import { Calendar, MapPin, Users } from 'lucide-react';
import { useState, useEffect } from 'react';

interface Event {
  eventId: string;
  eventName: string;
  description: string;
  dateTime: string;
  location: string;
  ticketPrice: string;
  currentTickets: number;
  maxTickets: number;
  category: string;
  image: string;
  organizerAddress: string;
  tokenContractAddress?: string;
}

interface EventFeedProps {
  searchQuery?: string;
  categoryFilter?: string;
}

export function EventFeed({ searchQuery = '', categoryFilter = 'All' }: EventFeedProps) {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [purchasingTicket, setPurchasingTicket] = useState<string | null>(null);

  useEffect(() => {
    fetchEvents();
  }, [searchQuery, categoryFilter]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (categoryFilter && categoryFilter !== 'All') {
        params.append('category', categoryFilter);
      }
      if (searchQuery) {
        params.append('search', searchQuery);
      }

      const url = `/api/events${params.toString() ? `?${params.toString()}` : ''}`;
      const response = await fetch(url);
      const result = await response.json();

      if (result.success) {
        setEvents(result.data);
      } else {
        setError(result.error || 'Failed to fetch events');
      }
    } catch (err) {
      setError('Failed to load events');
      console.error('Error fetching events:', err);
    } finally {
      setLoading(false);
    }
  };

  const purchaseTicket = async (event: Event) => {
    try {
      setPurchasingTicket(event.eventId);
      const response = await fetch('/api/tickets', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          eventId: event.eventId,
          ownerAddress: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e', // Mock user address
          eventName: event.eventName,
          date: formatDate(event.dateTime),
          location: event.location,
        }),
      });

      const result = await response.json();

      if (result.success) {
        // Update event ticket count
        setEvents(prev =>
          prev.map(e =>
            e.eventId === event.eventId
              ? { ...e, currentTickets: e.currentTickets + 1 }
              : e
          )
        );
        alert(`Ticket purchased successfully! Ticket ID: ${result.data.ticketId}`);
      } else {
        alert(result.error || 'Failed to purchase ticket');
      }
    } catch (err) {
      console.error('Error purchasing ticket:', err);
      alert('Failed to purchase ticket');
    } finally {
      setPurchasingTicket(null);
    }
  };

  const formatDate = (dateTime: string) => {
    return new Date(dateTime).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-fg">Local Events</h2>
        </div>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="event-card animate-pulse">
              <div className="flex gap-4">
                <div className="w-20 h-20 bg-surface rounded-lg flex-shrink-0"></div>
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
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-fg">Local Events</h2>
        </div>
        <div className="text-center py-8">
          <p className="text-text-secondary mb-4">{error}</p>
          <button
            onClick={fetchEvents}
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
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-fg">Local Events</h2>
        <button className="text-sm text-accent hover:underline">
          See all
        </button>
      </div>

      {events.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-text-secondary">No events found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {events.map((event) => (
            <div key={event.eventId} className="event-card">
              <div className="flex gap-4">
                <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={event.image}
                    alt={event.eventName}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-fg mb-1">{event.eventName}</h3>
                  <p className="text-sm text-text-secondary mb-2 line-clamp-2">
                    {event.description}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-text-secondary">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{formatDate(event.dateTime)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin size={14} />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users size={14} />
                      <span>{event.currentTickets}/{event.maxTickets}</span>
                    </div>
                  </div>

                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-accent font-semibold">{event.ticketPrice} ETH</span>
                    <button
                      onClick={() => purchaseTicket(event)}
                      disabled={purchasingTicket === event.eventId || event.currentTickets >= event.maxTickets}
                      className="text-xs bg-accent text-white px-3 py-1 rounded-md hover:opacity-90 transition-opacity duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {purchasingTicket === event.eventId ? 'Purchasing...' :
                       event.currentTickets >= event.maxTickets ? 'Sold Out' : 'Get Ticket'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
