'use client';

import { Home, Calendar, Users, Ticket, User, QrCode } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const [activeTab, setActiveTab] = useState('home');

  const tabs = [
    { id: 'home', icon: Home, label: 'Home', href: '/' },
    { id: 'events', icon: Calendar, label: 'Events', href: '/events' },
    { id: 'communities', icon: Users, label: 'Communities', href: '/communities' },
    { id: 'tickets', icon: Ticket, label: 'Tickets', href: '/tickets' },
    { id: 'validate', icon: QrCode, label: 'Validate', href: '/validate' },
    { id: 'profile', icon: User, label: 'Profile', href: '/profile' },
  ];

  return (
    <div className="min-h-screen bg-bg pb-20">
      {/* Header */}
      <header className="glass-card sticky top-0 z-50 px-6 py-4">
        <div className="max-w-screen-lg mx-auto">
          <h1 className="text-2xl font-bold text-fg">EventSphere</h1>
          <p className="text-sm text-text-secondary">AI-Powered Event Discovery</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-screen-lg mx-auto px-6 py-6">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 glass-card border-t border-white/10">
        <div className="max-w-screen-lg mx-auto px-4 py-3">
          <div className="flex justify-around items-center">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <Link
                  key={tab.id}
                  href={tab.href}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center gap-1 transition-colors duration-200 ${
                    isActive ? 'text-accent' : 'text-text-secondary'
                  }`}
                >
                  <Icon size={24} />
                  <span className="text-xs">{tab.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}
