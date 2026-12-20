import React from 'react';
import {
  Mic,
  MicOff,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Volume2,
  VolumeX,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import { AudioInputDevice } from '../hooks/useAudioMonitor';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { SafariSettings, SafariWorld } from '../types/safari';
import { playTimerFinishedSound } from '../utils/chimes';
import { PWAInstallButton } from './PWAInstallButton';

interface SettingsDrawerProps {
  open: boolean;
  onClose: () => void;
  activeWorld?: SafariWorld;
  settings: SafariSettings;
  onUpdateSettings: (patch: Partial<SafariSettings>) => void;
  micActive: boolean;
  micError: string | null;
  microphones: AudioInputDevice[];
  selectedDeviceId: string;
  onSelectMicrophone: (deviceId: string) => void;
  onRefreshMicrophones: () => void;
  volume: number;
  onEnableMic: () => void;
  onDisableMic: () => void;
  timerSecondsRemaining: number | null;
  timerRunning: boolean;
  onStartTimer: () => void;
  onPauseTimer: () => void;
  onResetTimer: () => void;
  activeClassName: string;
  onResetSanctuary: () => void;
  onResetCurrentClassEmpty: () => void;
  onResetAllWorldsEmpty: () => void;
  onRevealAll: () => void;
}

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const SettingsDrawer: React.FC<SettingsDrawerProps> = ({
  open,
  onClose,
  activeWorld,
  settings,
  onUpdateSettings,
  micActive,
  micError,
  microphones,
  selectedDeviceId,
  onSelectMicrophone,
  onRefreshMicrophones,
  volume,
  onEnableMic,
  onDisableMic,
  timerSecondsRemaining,
  timerRunning,
  onStartTimer,
  onPauseTimer,
  onResetTimer,
  activeClassName,
  onResetSanctuary,
  onResetCurrentClassEmpty,
  onResetAllWorldsEmpty,
  onRevealAll,
}) => {
  const [confirmEmptyAll, setConfirmEmptyAll] = React.useState(false);
  const isOnline = useOnlineStatus();

  React.useEffect(() => {
    if (!open) setConfirmEmptyAll(false);
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-[2px]">
      <div
        className="w-full max-w-md bg-white text-slate-900 h-full overflow-y-auto border-l border-slate-200 shadow-2xl flex flex-col"
        role="dialog"
        aria-label="Sanctuary Settings"
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200 sticky top-0 bg-white z-10">
          <div className="flex items-center gap-2.5">
            <SlidersHorizontal className="w-5 h-5 text-emerald-700" />
            <h2 className="text-lg font-semibold text-slate-900">Monitor Settings</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="w-10 h-10 flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-8 flex-1">
          {/* Live Microphone Input */}
          <section className="space-y-4">
            <div className="flex items-baseline justify-between">
              <h3 className="text-sm font-semibold text-slate-900">Live Microphone</h3>
              <span className="text-xs font-mono-tabular text-slate-500">
                Current level: {volume} / 100
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={micActive ? onDisableMic : onEnableMic}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  micActive
                    ? 'bg-emerald-700 text-white hover:bg-emerald-800 shadow-xs'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                {micActive ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                {micActive ? 'Live Microphone Connected (Click to Mute)' : 'Connect Live Microphone'}
              </button>
            </div>

            {/* Microphone Device Selector */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="mic-device-select" className="font-medium text-slate-700">
                  Microphone Device
                </label>
                <button
                  type="button"
                  onClick={onRefreshMicrophones}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 hover:text-emerald-800 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Refresh list
                </button>
              </div>
              <select
                id="mic-device-select"
                value={selectedDeviceId}
                onChange={(e) => onSelectMicrophone(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white text-slate-800 focus:outline-none focus:border-emerald-700"
              >
                <option value="">System Default Microphone</option>
                {microphones.map((mic) => (
                  <option key={mic.deviceId} value={mic.deviceId}>
                    {mic.label}
                  </option>
                ))}
              </select>
              {microphones.length === 0 && (
                <p className="text-[11px] text-slate-500">
                  Allow microphone access once to display connected microphone names.
                </p>
              )}
            </div>

            {micError && (
              <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                {micError}
              </p>
            )}
          </section>

          <hr className="border-slate-200" />

          {/* Threshold & Sensitivity */}
          <section className="space-y-5">
            <h3 className="text-sm font-semibold text-slate-900">Noise Threshold & Sensitivity</h3>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="threshold-slider" className="font-medium text-slate-700">
                  Max Allowed Noise Threshold
                </label>
                <span className="font-mono-tabular text-slate-600">{settings.noiseThreshold}%</span>
              </div>
              <input
                id="threshold-slider"
                type="range"
                min={15}
                max={85}
                value={settings.noiseThreshold}
                onChange={(e) => onUpdateSettings({ noiseThreshold: Number(e.target.value) })}
                className="w-full accent-emerald-700 cursor-pointer"
              />
              <div className="grid grid-cols-3 gap-2 pt-1">
                {[
                  { label: 'Silent', val: 25 },
                  { label: 'Whisper', val: 42 },
                  { label: 'Partner Talk', val: 65 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => onUpdateSettings({ noiseThreshold: preset.val })}
                    className={`py-2 px-2.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      settings.noiseThreshold === preset.val
                        ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="sensitivity-slider" className="font-medium text-slate-700">
                  Microphone Sensitivity
                </label>
                <span className="font-mono-tabular text-slate-600">
                  {settings.sensitivity.toFixed(1)}x
                </span>
              </div>
              <input
                id="sensitivity-slider"
                type="range"
                min={0.3}
                max={3.5}
                step={0.1}
                value={settings.sensitivity}
                onChange={(e) => onUpdateSettings({ sensitivity: Number(e.target.value) })}
                className="w-full accent-emerald-700 cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="pace-slider" className="font-medium text-slate-700">
                  Creature Emergence Timer (min 2m)
                </label>
                <span className="font-mono-tabular text-slate-600">
                  {Math.floor(settings.spawnPaceSeconds / 60)}m{' '}
                  {String(settings.spawnPaceSeconds % 60).padStart(2, '0')}s
                </span>
              </div>
              <input
                id="pace-slider"
                type="range"
                min={120}
                max={600}
                step={15}
                value={Math.max(120, settings.spawnPaceSeconds)}
                onChange={(e) =>
                  onUpdateSettings({ spawnPaceSeconds: Math.max(120, Number(e.target.value)) })
                }
                className="w-full accent-emerald-700 cursor-pointer"
              />
              <div className="grid grid-cols-4 gap-1.5 pt-1">
                {[
                  { label: '2 min', val: 120 },
                  { label: '3 min', val: 180 },
                  { label: '5 min', val: 300 },
                  { label: '8 min', val: 480 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => onUpdateSettings({ spawnPaceSeconds: preset.val })}
                    className={`py-1.5 px-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      settings.spawnPaceSeconds === preset.val
                        ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <hr className="border-slate-200" />

          {/* Lesson Timer */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">Session Timer</h3>
              {timerSecondsRemaining !== null && (
                <span className="font-mono-tabular text-sm font-semibold text-emerald-800">
                  {formatTimer(timerSecondsRemaining)}
                </span>
              )}
            </div>

            <div className="grid grid-cols-5 gap-1.5">
              {[
                { label: 'Off', mins: 0 },
                { label: '5m', mins: 5 },
                { label: '10m', mins: 10 },
                { label: '15m', mins: 15 },
                { label: '25m', mins: 25 },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => onUpdateSettings({ timerDurationMinutes: opt.mins })}
                  className={`py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                    settings.timerDurationMinutes === opt.mins
                      ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {settings.timerDurationMinutes > 0 && (
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={timerRunning ? onPauseTimer : onStartTimer}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 transition-colors cursor-pointer"
                >
                  {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {timerRunning ? 'Pause Timer' : 'Start Timer'}
                </button>
                <button
                  type="button"
                  onClick={onResetTimer}
                  className="py-2.5 px-3 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            )}
          </section>

          <hr className="border-slate-200" />

          {/* Preferences & Quick Actions */}
          <section className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-900">Display & Sound Effects</h3>

            <label className="flex items-center justify-between py-2 cursor-pointer">
              <span className="flex items-center gap-2 text-sm text-slate-700">
                {settings.timerSoundEnabled ? (
                  <Volume2 className="w-4 h-4 text-emerald-700" />
                ) : (
                  <VolumeX className="w-4 h-4 text-slate-400" />
                )}
                Timer alarm & world sound when done
              </span>
              <input
                type="checkbox"
                checked={settings.timerSoundEnabled}
                onChange={(e) => onUpdateSettings({ timerSoundEnabled: e.target.checked })}
                className="w-4 h-4 accent-emerald-700 cursor-pointer"
              />
            </label>

            {settings.timerSoundEnabled && (
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700">
                    Timer End Sound ({activeWorld?.name || 'Active World'})
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      playTimerFinishedSound(activeWorld, {
                        ...settings,
                        timerSoundEnabled: true,
                      })
                    }
                    className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Test Sound
                  </button>
                </div>
                <select
                  value={settings.timerSoundPreference}
                  onChange={(e) =>
                    onUpdateSettings({
                      timerSoundPreference: e.target.value as SafariSettings['timerSoundPreference'],
                    })
                  }
                  className="w-full px-2.5 py-2 text-xs rounded-lg border border-slate-200 bg-white text-slate-800"
                >
                  <option value="world-and-bell">Bell + World Sound (e.g. Lion Roar)</option>
                  <option value="world">World Sound Only</option>
                  <option value="bell">Bell Chime Only</option>
                </select>
              </div>
            )}

            <label className="flex items-center justify-between py-2 cursor-pointer">
              <span className="flex items-center gap-2 text-sm text-slate-700">
                {settings.chimesEnabled ? (
                  <Volume2 className="w-4 h-4 text-emerald-700" />
                ) : (
                  <VolumeX className="w-4 h-4 text-slate-400" />
                )}
                Play creature sound on arrival
              </span>
              <input
                type="checkbox"
                checked={settings.chimesEnabled}
                onChange={(e) => onUpdateSettings({ chimesEnabled: e.target.checked })}
                className="w-4 h-4 accent-emerald-700 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between py-2 cursor-pointer">
              <span className="text-sm text-slate-700">Click creatures for Field Guide facts</span>
              <input
                type="checkbox"
                checked={settings.fieldGuideEnabled}
                onChange={(e) => onUpdateSettings({ fieldGuideEnabled: e.target.checked })}
                className="w-4 h-4 accent-emerald-700 cursor-pointer"
              />
            </label>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={onResetSanctuary}
                className="flex-1 py-2.5 px-3 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
              >
                Hide All Creatures
              </button>
              <button
                type="button"
                onClick={onRevealAll}
                className="flex-1 py-2.5 px-3 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
              >
                Reveal All
              </button>
            </div>

            {confirmEmptyAll ? (
              <div className="space-y-2 pt-1 rounded-xl border border-red-200 bg-red-50/70 p-3">
                <p className="text-xs font-semibold text-red-900">
                  Choose what to reset to 0:
                </p>
                <div className="flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      onResetCurrentClassEmpty();
                      setConfirmEmptyAll(false);
                    }}
                    className="w-full py-2 px-3 text-xs font-semibold rounded-lg bg-amber-600 text-white hover:bg-amber-700 transition-colors cursor-pointer truncate"
                  >
                    Reset Current Class ({activeClassName})
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onResetAllWorldsEmpty();
                      setConfirmEmptyAll(false);
                    }}
                    className="w-full py-2 px-3 text-xs font-semibold rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors cursor-pointer"
                  >
                    Reset Every Class
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmEmptyAll(false)}
                    className="w-full py-1.5 px-3 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmEmptyAll(true)}
                className="w-full py-2.5 px-3 text-xs font-medium rounded-lg border border-red-200 bg-red-50/70 text-red-700 hover:bg-red-100 transition-colors whitespace-nowrap cursor-pointer"
              >
                Reset Worlds & Leaderboard to 0
              </button>
            )}
          </section>

          <hr className="border-slate-200" />

          {/* Offline & App Install */}
          <section className="space-y-3 pb-2">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">Offline & App Mode</h3>
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                  isOnline ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
                {isOnline ? 'Online (Cached for Offline)' : 'Offline Mode Active'}
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Worlds, creatures, sound effects, and class progress are saved locally on this device so Shy Sofari keeps working even without Wi-Fi.
            </p>
            <PWAInstallButton variant="settings" />
          </section>
        </div>
      </div>
    </div>
  );
};
