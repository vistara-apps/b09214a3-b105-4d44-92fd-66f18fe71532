import { EventFeed } from './components/EventFeed';
import { AppShell } from './components/AppShell';
import { AIRecommendations } from './components/AIRecommendations';

export default function HomePage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <AIRecommendations />
        <EventFeed />
      </div>
    </AppShell>
  );
}
