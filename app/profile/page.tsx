'use client';

import { AppShell } from '../components/AppShell';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar, Identity } from '@coinbase/onchainkit/identity';
import { Settings2, LogOut } from 'lucide-react';

export default function ProfilePage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-fg mb-2">Profile</h1>
          <p className="text-text-secondary">Manage your account and preferences</p>
        </div>

        {/* Wallet Connection */}
        <div className="glass-card p-6 rounded-lg">
          <Wallet>
            <ConnectWallet>
              <div className="flex items-center gap-4">
                <Avatar className="w-16 h-16" />
                <div>
                  <Name className="text-lg font-semibold text-fg" />
                  <Identity className="text-sm text-text-secondary" />
                </div>
              </div>
            </ConnectWallet>
          </Wallet>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="glass-card p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-accent mb-1">12</div>
            <div className="text-xs text-text-secondary">Events Attended</div>
          </div>
          <div className="glass-card p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-accent mb-1">5</div>
            <div className="text-xs text-text-secondary">Communities</div>
          </div>
          <div className="glass-card p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-accent mb-1">8</div>
            <div className="text-xs text-text-secondary">Active Tickets</div>
          </div>
        </div>

        {/* Settings */}
        <div className="space-y-3">
          <button className="w-full glass-card p-4 rounded-lg flex items-center justify-between hover:bg-opacity-10 transition-all duration-200">
            <div className="flex items-center gap-3">
              <Settings2 className="text-text-secondary" size={20} />
              <span className="text-fg">Settings</span>
            </div>
          </button>
          
          <button className="w-full glass-card p-4 rounded-lg flex items-center justify-between hover:bg-opacity-10 transition-all duration-200">
            <div className="flex items-center gap-3">
              <LogOut className="text-text-secondary" size={20} />
              <span className="text-fg">Sign Out</span>
            </div>
          </button>
        </div>
      </div>
    </AppShell>
  );
}
