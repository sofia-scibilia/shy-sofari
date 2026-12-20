import { useCallback, useEffect, useRef, useState } from 'react';

export interface AudioInputDevice {
  deviceId: string;
  label: string;
}

export interface AudioMonitorResult {
  volume: number; // 0 - 100
  micActive: boolean;
  micError: string | null;
  microphones: AudioInputDevice[];
  selectedDeviceId: string;
  selectMicrophone: (deviceId: string) => Promise<void>;
  refreshMicrophones: () => Promise<void>;
  enableMicrophone: (overrideDeviceId?: string) => Promise<void>;
  disableMicrophone: () => void;
}

const SELECTED_MIC_STORAGE_KEY = 'safari_selected_mic_v1';
const MIC_PROMPTED_STORAGE_KEY = 'safari_mic_prompted_v1';
const MIC_GRANTED_STORAGE_KEY = 'safari_mic_granted_v1';
const MIC_USER_MUTED_STORAGE_KEY = 'safari_mic_user_muted_v1';

function readStorageFlag(key: string): boolean {
  try {
    return localStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}

function writeStorageFlag(key: string, value: boolean): void {
  try {
    if (value) {
      localStorage.setItem(key, '1');
    } else {
      localStorage.removeItem(key);
    }
  } catch {
    // Ignore storage error
  }
}

export function useAudioMonitor(sensitivity: number): AudioMonitorResult {
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [microphones, setMicrophones] = useState<AudioInputDevice[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>(() => {
    try {
      return localStorage.getItem(SELECTED_MIC_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [volume, setVolume] = useState<number>(0);

  const sensitivityRef = useRef(sensitivity);
  sensitivityRef.current = sensitivity;

  const selectedDeviceIdRef = useRef(selectedDeviceId);
  selectedDeviceIdRef.current = selectedDeviceId;

  const micActiveRef = useRef(micActive);
  micActiveRef.current = micActive;

  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafRef = useRef<number | null>(null);
  const smoothedVolRef = useRef(0);
  const autoInitStartedRef = useRef(false);

  const refreshMicrophones = useCallback(async (): Promise<void> => {
    if (!navigator.mediaDevices?.enumerateDevices) return;
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const inputs = devices
        .filter((d) => d.kind === 'audioinput')
        .map((d, idx) => ({
          deviceId: d.deviceId,
          label:
            d.label ||
            (d.deviceId === 'default' ? 'System Default Microphone' : `Microphone ${idx + 1}`),
        }));
      setMicrophones(inputs);

      if (
        selectedDeviceIdRef.current &&
        inputs.length > 0 &&
        !inputs.some((d) => d.deviceId === selectedDeviceIdRef.current)
      ) {
        setSelectedDeviceId('');
        try {
          localStorage.removeItem(SELECTED_MIC_STORAGE_KEY);
        } catch {
          // Ignore storage error
        }
      }
    } catch {
      // Ignore enumeration errors
    }
  }, []);

  const stopMicResources = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    analyserRef.current = null;
    smoothedVolRef.current = 0;
    setVolume(0);
    setMicActive(false);
  }, []);

  const disableMicrophone = useCallback(() => {
    writeStorageFlag(MIC_USER_MUTED_STORAGE_KEY, true);
    stopMicResources();
    setMicError(null);
  }, [stopMicResources]);

  const enableMicrophone = useCallback(
    async (overrideDeviceId?: string) => {
      setMicError(null);
      if (!navigator.mediaDevices?.getUserMedia) {
        setMicError('Live microphone access is not supported in this browser.');
        return;
      }

      if (overrideDeviceId === undefined) {
        writeStorageFlag(MIC_USER_MUTED_STORAGE_KEY, false);
      }
      writeStorageFlag(MIC_PROMPTED_STORAGE_KEY, true);

      const targetDeviceId =
        overrideDeviceId !== undefined ? overrideDeviceId : selectedDeviceIdRef.current;

      const buildAudioConstraints = (deviceId: string): MediaTrackConstraints => ({
        ...(deviceId ? { deviceId: { ideal: deviceId } } : {}),
        echoCancellation: true,
        noiseSuppression: false,
        autoGainControl: false,
      });

      try {
        if (streamRef.current || audioCtxRef.current) {
          stopMicResources();
        }
        let stream: MediaStream;
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            audio: buildAudioConstraints(targetDeviceId),
          });
        } catch (err) {
          if (targetDeviceId && err instanceof Error && err.name === 'OverconstrainedError') {
            setSelectedDeviceId('');
            stream = await navigator.mediaDevices.getUserMedia({
              audio: buildAudioConstraints(''),
            });
          } else {
            throw err;
          }
        }

        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) {
          throw new Error('Web Audio API unavailable');
        }
        const ctx = new AudioCtx();
        if (ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
          const resumeOnGesture = () => {
            if (ctx.state === 'suspended') {
              ctx.resume().catch(() => {});
            }
          };
          window.addEventListener('pointerdown', resumeOnGesture, { once: true });
          window.addEventListener('click', resumeOnGesture, { once: true });
          window.addEventListener('touchstart', resumeOnGesture, { once: true });
          window.addEventListener('keydown', resumeOnGesture, { once: true });
        }

        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 1024;
        analyser.smoothingTimeConstant = 0.78;
        source.connect(analyser);

        streamRef.current = stream;
        audioCtxRef.current = ctx;
        analyserRef.current = analyser;
        setMicActive(true);
        writeStorageFlag(MIC_GRANTED_STORAGE_KEY, true);

        const activeTrackSettings = stream.getAudioTracks()[0]?.getSettings();
        if (!targetDeviceId && activeTrackSettings?.deviceId) {
          setSelectedDeviceId(activeTrackSettings.deviceId);
          try {
            localStorage.setItem(SELECTED_MIC_STORAGE_KEY, activeTrackSettings.deviceId);
          } catch {
            // Ignore storage error
          }
        }

        void refreshMicrophones();
      } catch (err) {
        stopMicResources();
        if (err instanceof Error && err.name === 'NotAllowedError') {
          writeStorageFlag(MIC_GRANTED_STORAGE_KEY, false);
          setMicError(
            'Microphone permission was declined. Allow mic access in your browser to monitor room volume.'
          );
        } else {
          setMicError(
            'Could not connect to a microphone. Check your audio input device and try again.'
          );
        }
      }
    },
    [refreshMicrophones, stopMicResources]
  );

  const selectMicrophone = useCallback(
    async (deviceId: string) => {
      setSelectedDeviceId(deviceId);
      try {
        if (deviceId) {
          localStorage.setItem(SELECTED_MIC_STORAGE_KEY, deviceId);
        } else {
          localStorage.removeItem(SELECTED_MIC_STORAGE_KEY);
        }
      } catch {
        // Ignore storage error
      }

      if (micActiveRef.current) {
        await enableMicrophone(deviceId);
      }
    },
    [enableMicrophone]
  );

  useEffect(() => {
    let cancelled = false;

    const initMic = async () => {
      if (autoInitStartedRef.current) return;
      autoInitStartedRef.current = true;

      const userMuted = readStorageFlag(MIC_USER_MUTED_STORAGE_KEY);
      if (userMuted) {
        void refreshMicrophones();
        return;
      }

      // Fast-check if permission is already explicitly denied (with 60ms cap so prompt never stalls)
      let isExplicitlyDenied = false;
      try {
        if (navigator.permissions?.query) {
          const permState = await Promise.race([
            navigator.permissions
              .query({ name: 'microphone' as PermissionName })
              .then((perm) => perm.state),
            new Promise<'timeout'>((resolve) => window.setTimeout(() => resolve('timeout'), 60)),
          ]);
          isExplicitlyDenied = permState === 'denied';
        }
      } catch {
        isExplicitlyDenied = false;
      }

      if (cancelled) return;
      if (isExplicitlyDenied) {
        void refreshMicrophones();
        return;
      }

      // Ask for / connect the microphone immediately on startup so the browser prompt appears right away
      await enableMicrophone();
    };

    void initMic();

    const mediaDevices = navigator.mediaDevices;
    if (!mediaDevices?.addEventListener) return;
    const handleDeviceChange = () => {
      refreshMicrophones();
    };
    mediaDevices.addEventListener('devicechange', handleDeviceChange);
    return () => {
      cancelled = true;
      mediaDevices.removeEventListener('devicechange', handleDeviceChange);
    };
  }, [refreshMicrophones, enableMicrophone]);

  useEffect(() => {
    if (!micActive) {
      setVolume(0);
      return;
    }

    const dataArray = new Uint8Array(1024);
    let lastReportedVol = -1;

    const sampleVolume = () => {
      if (document.visibilityState === 'hidden') return;
      const analyser = analyserRef.current;
      if (!analyser) return;

      analyser.getByteTimeDomainData(dataArray);
      let sumSq = 0;
      for (let i = 0; i < analyser.fftSize; i++) {
        const normalized = (dataArray[i] - 128) / 128;
        sumSq += normalized * normalized;
      }
      const rms = Math.sqrt(sumSq / analyser.fftSize);
      const rawLevel = Math.min(100, Math.pow(rms * 6.8 * sensitivityRef.current, 0.8) * 100);
      smoothedVolRef.current = smoothedVolRef.current * 0.55 + rawLevel * 0.45;
      const rounded = Math.round(smoothedVolRef.current);
      if (rounded !== lastReportedVol) {
        lastReportedVol = rounded;
        setVolume(rounded);
      }
    };

    const intervalId = window.setInterval(sampleVolume, 180);
    return () => {
      window.clearInterval(intervalId);
    };
  }, [micActive]);

  useEffect(() => {
    return () => {
      stopMicResources();
    };
  }, [stopMicResources]);

  return {
    volume,
    micActive,
    micError,
    microphones,
    selectedDeviceId,
    selectMicrophone,
    refreshMicrophones,
    enableMicrophone,
    disableMicrophone,
  };
}
