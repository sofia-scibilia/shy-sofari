import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'header' | 'settings';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'header' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        title="Install app for offline use"
        className={
          variant === 'settings'
            ? 'w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 transition-colors cursor-pointer'
            : 'flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-emerald-600/90 border border-emerald-400/50 text-white hover:bg-emerald-600 transition-colors whitespace-nowrap shrink-0 backdrop-blur-md cursor-pointer'
        }
      >
        <Download className="w-3.5 h-3.5" />
        <span className={variant === 'header' ? 'hidden md:inline' : ''}>Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          title="Install app on iPhone or iPad for offline use"
          className={
            variant === 'settings'
              ? 'w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg border border-emerald-700/40 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 transition-colors cursor-pointer'
              : 'flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-slate-950/60 border border-white/20 text-white hover:bg-slate-900/80 transition-colors whitespace-nowrap shrink-0 backdrop-blur-md cursor-pointer'
          }
        >
          <Download className="w-3.5 h-3.5" />
          <span className={variant === 'header' ? 'hidden md:inline' : ''}>Install App</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
            <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-slate-900 shadow-2xl border border-slate-200">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-slate-900">Install on iPhone / iPad</h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close install instructions"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Install Shy Sofari to launch full-screen and keep all worlds working with no internet:
              </p>
              <ol className="mt-3 space-y-2 text-sm text-slate-700 list-decimal list-inside">
                <li>
                  Tap the <Share className="inline w-4 h-4 text-emerald-700 -mt-0.5" />{' '}
                  <strong>Share</strong> button in Safari.
                </li>
                <li>
                  Scroll down and tap <strong>Add to Home Screen</strong>.
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-lg bg-emerald-700 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
