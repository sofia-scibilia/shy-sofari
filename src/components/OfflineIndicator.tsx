import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 sm:bottom-20 left-4 z-40 flex items-center gap-2 rounded-lg bg-slate-950/85 border border-amber-400/45 px-3 py-1.5 text-xs font-medium text-amber-200 shadow-lg backdrop-blur-md pointer-events-none"
    >
      <WifiOff className="w-3.5 h-3.5 text-amber-400 shrink-0" />
      <span>Offline Mode — Running locally</span>
    </div>
  );
};
