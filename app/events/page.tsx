'use client';

import { AppShell } from '../components/AppShell';
import { EventFeed } from '../components/EventFeed';
import { Search, Filter } from 'lucide-react';
import { useState } from 'react';

const EVENT_CATEGORIES = [
  'All',
  'Tech',
  'Music',
  'Food',
  'Sports',
  'Art',
  'Business',
  'Education',
];

export default function EventsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-fg mb-2">Discover Events</h1>
          <p className="text-text-secondary">Find amazing events near you</p>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
          <input
            type="text"
            placeholder="Search events..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface text-fg pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        {/* Filter Tags */}
        <div className="flex items-center gap-2 mb-2">
          <Filter className="text-text-secondary" size={16} />
          <span className="text-sm text-text-secondary">Filter by category:</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {EVENT_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors duration-200 ${
                selectedCategory === category
                  ? 'bg-accent text-white'
                  : 'bg-surface text-fg hover:bg-accent hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <EventFeed searchQuery={searchQuery} categoryFilter={selectedCategory} />
      </div>
    </AppShell>
  );
}
