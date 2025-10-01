'use client';

import { AppShell } from '../components/AppShell';
import { Ticket, QrCode, Calendar, MapPin } from 'lucide-react';
import { useState } from 'react';

export default function TicketsPage() {
  const [tickets] = useState([
    {
      id: '1',
      eventName: 'Tech Conference 2024',
      date: 'Mar 15, 2024',
      location: 'Convention Center',
      ticketNumber: '#TKT-001234',
      status: 'active',
    },
    {
      id: '2',
      eventName: 'Music Festival',
      date: 'Mar 20, 2024',
      location: 'Central Park',
      ticketNumber: '#TKT-001235',
      status: 'active',
    },
  ]);

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-fg mb-2">My Tickets</h1>
          <p className="text-text-secondary">Your tokenized event tickets</p>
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
              <div key={ticket.id} className="glass-card p-6 rounded-lg">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-fg text-lg mb-1">
                      {ticket.eventName}
                    </h3>
                    <p className="text-sm text-text-secondary">
                      {ticket.ticketNumber}
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-accent text-white text-xs rounded-full">
                    Active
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

                <div className="bg-white p-4 rounded-lg flex items-center justify-center">
                  <QrCode className="text-gray-900" size={120} />
                </div>

                <button className="btn-secondary w-full mt-4">
                  View Details
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
