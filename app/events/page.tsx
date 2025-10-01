import { AppShell } from '../components/AppShell';
import { EventFeed } from '../components/EventFeed';
import { Search } from 'lucide-react';

export default function EventsPage() {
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
            className="w-full bg-surface text-fg pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        {/* Filter Tags */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {['All', 'Tech', 'Music', 'Food', 'Sports', 'Art'].map((tag) => (
            <button
              key={tag}
              className="px-4 py-2 bg-surface text-fg rounded-full text-sm whitespace-nowrap hover:bg-accent hover:text-white transition-colors duration-200"
            >
              {tag}
            </button>
          ))}
        </div>

        <EventFeed />
      </div>
    </AppShell>
  );
}
