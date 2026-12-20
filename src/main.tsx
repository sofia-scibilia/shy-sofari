import React from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';
import { prewarmOfflineAssets } from './utils/offlineCache';

if (typeof caches !== 'undefined') {
  caches.delete('safari-app-shell-v1').catch(() => {});
  caches.delete('safari-app-shell-v2').catch(() => {});
}

const updateSW = registerSW({
  immediate: true,
  onNeedRefresh() {
    void updateSW(true);
  },
  onRegisteredSW(_swUrl, registration) {
    if (registration) {
      registration.update().catch(() => {});
    }
  },
});

prewarmOfflineAssets();

interface RootBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

class RootErrorBoundary extends React.Component<
  { children: React.ReactNode },
  RootBoundaryState
> {
  state: RootBoundaryState = { hasError: false, errorMessage: '' };

  static getDerivedStateFromError(error: unknown): RootBoundaryState {
    return {
      hasError: true,
      errorMessage: error instanceof Error ? error.message : 'Unexpected display error',
    };
  }

  handleRecover = async () => {
    try {
      if (typeof caches !== 'undefined') {
        const keys = await caches.keys();
        await Promise.all(
          keys
            .filter((k) => k.startsWith('safari-app-shell-'))
            .map((k) => caches.delete(k))
        );
      }
    } catch {
      // Ignore cache clear failure
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="h-screen w-screen bg-slate-950 text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl border border-white/15 bg-slate-900/90 p-6 text-center space-y-4 shadow-2xl">
            <h1 className="text-lg font-semibold text-white">Something interrupted the display</h1>
            <p className="text-xs text-slate-300 leading-relaxed">
              {this.state.errorMessage || 'A temporary refresh issue occurred.'} Your class progress and creatures are safely saved.
            </p>
            <button
              type="button"
              onClick={this.handleRecover}
              className="px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 text-xs font-semibold hover:bg-emerald-400 transition-colors cursor-pointer"
            >
              Reload Sanctuary
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <RootErrorBoundary>
    <App />
  </RootErrorBoundary>
);
