'use client';

import { AppShell } from '../components/AppShell';
import { QrCode, CheckCircle, XCircle, Scan } from 'lucide-react';
import { useState } from 'react';

export default function ValidatePage() {
  const [ticketId, setTicketId] = useState('');
  const [validationResult, setValidationResult] = useState<{
    isValid: boolean;
    eventName: string;
    ownerAddress: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateTicket = async () => {
    if (!ticketId.trim()) {
      setError('Please enter a ticket ID');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setValidationResult(null);

      const response = await fetch('/api/tickets', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ticketId: ticketId.trim() }),
      });

      const result = await response.json();

      if (result.success) {
        setValidationResult(result.data);
      } else {
        setError(result.error || 'Failed to validate ticket');
      }
    } catch (err) {
      console.error('Error validating ticket:', err);
      setError('Failed to validate ticket');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      validateTicket();
    }
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-fg mb-2">Ticket Validation</h1>
          <p className="text-text-secondary">Scan or enter ticket ID to validate entry</p>
        </div>

        {/* Validation Form */}
        <div className="glass-card p-6 rounded-lg">
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <Scan className="text-accent" size={24} />
              <span className="text-fg font-medium">Validate Ticket</span>
            </div>

            <div className="space-y-3">
              <input
                type="text"
                placeholder="Enter ticket ID (e.g., TKT-001234)"
                value={ticketId}
                onChange={(e) => setTicketId(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full bg-surface text-fg px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              />

              <button
                onClick={validateTicket}
                disabled={loading}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Validating...' : 'Validate Ticket'}
              </button>
            </div>

            {error && (
              <div className="text-red-400 text-sm bg-red-500/10 p-3 rounded-lg">
                {error}
              </div>
            )}
          </div>
        </div>

        {/* Validation Result */}
        {validationResult && (
          <div className={`glass-card p-6 rounded-lg ${
            validationResult.isValid ? 'border-accent/50' : 'border-red-500/50'
          }`}>
            <div className="flex items-center gap-3 mb-4">
              {validationResult.isValid ? (
                <CheckCircle className="text-green-400" size={24} />
              ) : (
                <XCircle className="text-red-400" size={24} />
              )}
              <span className={`font-medium ${
                validationResult.isValid ? 'text-green-400' : 'text-red-400'
              }`}>
                {validationResult.isValid ? 'Valid Ticket' : 'Invalid Ticket'}
              </span>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-text-secondary">Event:</span>
                <span className="text-fg">{validationResult.eventName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Owner:</span>
                <span className="text-fg font-mono text-xs">
                  {validationResult.ownerAddress.slice(0, 6)}...{validationResult.ownerAddress.slice(-4)}
                </span>
              </div>
            </div>

            {validationResult.isValid && (
              <div className="mt-4 p-3 bg-green-500/10 rounded-lg">
                <p className="text-green-400 text-sm">
                  ✅ Entry granted! This ticket is valid and can be used for entry.
                </p>
              </div>
            )}

            {!validationResult.isValid && (
              <div className="mt-4 p-3 bg-red-500/10 rounded-lg">
                <p className="text-red-400 text-sm">
                  ❌ Entry denied! This ticket is invalid or expired.
                </p>
              </div>
            )}
          </div>
        )}

        {/* QR Scanner Placeholder */}
        <div className="glass-card p-6 rounded-lg">
          <div className="text-center">
            <QrCode className="mx-auto text-text-secondary mb-4" size={48} />
            <h3 className="text-fg font-medium mb-2">QR Code Scanner</h3>
            <p className="text-text-secondary text-sm mb-4">
              For production, integrate with device camera for QR code scanning
            </p>
            <button className="btn-secondary">
              Open Camera Scanner
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

