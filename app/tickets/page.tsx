'use client';

import { AppShell } from '../components/AppShell';
import { Ticket, QrCode, Calendar, MapPin, RefreshCw } from 'lucide-react';
import { useState, useEffect } from 'react';

interface TicketData {
  ticketId: string;
  eventId: string;
  ownerAddress: string;
  issuanceTimestamp: number;
  isValid: boolean;
  eventName: string;
  date: string;
  location: string;
}

export default function TicketsPage() {
  const [tickets, setTickets] = useState<TicketData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/tickets?ownerAddress=0x742d35Cc6634C0532925a3b844Bc454e4438f44e');
      const result = await response.json();

      if (result.success) {
        setTickets(result.data);
      } else {
        setError(result.error || 'Failed to fetch tickets');
      }
    } catch (err) {
      setError('Failed to load tickets');
      console.error('Error fetching tickets:', err);
    } finally {
      setLoading(false);
    }
  };

  const validateTicket = async (ticketId: string) => {
    try {
      const response = await fetch('/api/tickets', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ticketId }),
      });

      const result = await response.json();

      if (result.success) {
        alert(`Ticket ${result.data.isValid ? 'is valid' : 'is invalid'}`);
      } else {
        alert(result.error || 'Failed to validate ticket');
      }
    } catch (err) {
      console.error('Error validating ticket:', err);
      alert('Failed to validate ticket');
    }
  };

  if (loading) {
    return (
      <AppShell>
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-fg mb-2">My Tickets</h1>
            <p className="text-text-secondary">Your tokenized event tickets</p>
          </div>
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="glass-card p-6 rounded-lg animate-pulse">
                <div className="flex items-start justify-between mb-4">
                  <div className="space-y-2">
                    <div className="h-5 bg-surface rounded w-1/3"></div>
                    <div className="h-4 bg-surface rounded w-1/4"></div>
                  </div>
                  <div className="h-6 bg-surface rounded-full w-16"></div>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="h-4 bg-surface rounded w-1/2"></div>
                  <div className="h-4 bg-surface rounded w-1/3"></div>
                </div>
                <div className="bg-surface p-4 rounded-lg h-32"></div>
                <div className="h-10 bg-surface rounded-lg mt-4"></div>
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
            <h1 className="text-2xl font-bold text-fg mb-2">My Tickets</h1>
            <p className="text-text-secondary">Your tokenized event tickets</p>
          </div>
          <div className="text-center py-8">
            <p className="text-text-secondary mb-4">{error}</p>
            <button
              onClick={fetchTickets}
              className="btn-primary flex items-center gap-2 mx-auto"
            >
              <RefreshCw size={16} />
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-fg mb-2">My Tickets</h1>
            <p className="text-text-secondary">Your tokenized event tickets</p>
          </div>
          <button
            onClick={fetchTickets}
            className="p-2 text-text-secondary hover:text-fg transition-colors"
            title="Refresh tickets"
          >
            <RefreshCw size={20} />
          </button>
        </div>

        {tickets.length === 0 ? (
          <div className="text-center py-12">
            <Ticket className="mx-auto text-text-secondary mb-4" size={48} />
            <p className="text-text-secondary">No tickets yet</p>
            <button className="btn-primary mt-4">
              Discover Events
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {tickets.map((ticket) => (
              <div key={ticket.ticketId} className="glass-card p-6 rounded-lg">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-fg text-lg mb-1">
                      {ticket.eventName}
                    </h3>
                    <p className="text-sm text-text-secondary">
                      {ticket.ticketId}
                    </p>
                  </div>
                  <span className={`px-3 py-1 text-white text-xs rounded-full ${
                    ticket.isValid ? 'bg-accent' : 'bg-red-500'
                  }`}>
                    {ticket.isValid ? 'Valid' : 'Expired'}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <Calendar size={16} />
                    <span>{ticket.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <MapPin size={16} />
                    <span>{ticket.location}</span>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-lg flex items-center justify-center mb-4">
                  <QrCode className="text-gray-900" size={120} />
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => validateTicket(ticket.ticketId)}
                    className="btn-secondary flex-1"
                  >
                    Validate
                  </button>
                  <button className="btn-secondary flex-1">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
