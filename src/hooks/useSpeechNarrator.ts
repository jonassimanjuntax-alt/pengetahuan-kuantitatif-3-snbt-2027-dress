import { useCallback, useEffect, useRef, useState } from 'react';
import {
  detectSpeechLanguage,
  sanitizeMathForSpeech,
  selectBestVoice,
  type SpeechLang,
} from '../utils/speech';

export type NarratorStatus = 'idle' | 'speaking' | 'paused';

export interface UseSpeechNarratorReturn {
  supported: boolean;
  status: NarratorStatus;
  activeId: string | null;
  activeLang: SpeechLang;
  speak: (id: string, rawText: string) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
}

export function useSpeechNarrator(): UseSpeechNarratorReturn {
  const supported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined';

  const [status, setStatus] = useState<NarratorStatus>('idle');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeLang, setActiveLang] = useState<SpeechLang>('id-ID');
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (!supported) return;
    const loadVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices();
    };
    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      window.speechSynthesis.cancel();
    };
  }, [supported]);

  const stop = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setStatus('idle');
    setActiveId(null);
  }, [supported]);

  const speak = useCallback(
    (id: string, rawText: string) => {
      if (!supported) return;
      const trimmed = rawText.trim();
      if (!trimmed) return;

      window.speechSynthesis.cancel();

      const lang = detectSpeechLanguage(trimmed);
      const cleanText = sanitizeMathForSpeech(trimmed, lang);

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = lang;
      utterance.rate = 0.96;
      utterance.pitch = 1.0;

      const availableVoices =
        voicesRef.current.length > 0 ? voicesRef.current : window.speechSynthesis.getVoices();
      const preferred = selectBestVoice(availableVoices, lang);
      if (preferred) {
        utterance.voice = preferred;
      }

      utterance.onstart = () => {
        setActiveId(id);
        setActiveLang(lang);
        setStatus('speaking');
      };

      utterance.onend = () => {
        setStatus('idle');
        setActiveId(null);
      };

      utterance.onerror = () => {
        setStatus('idle');
        setActiveId(null);
      };

      setActiveId(id);
      setActiveLang(lang);
      setStatus('speaking');
      window.speechSynthesis.speak(utterance);
    },
    [supported]
  );

  const pause = useCallback(() => {
    if (!supported || status !== 'speaking') return;
    window.speechSynthesis.pause();
    setStatus('paused');
  }, [supported, status]);

  const resume = useCallback(() => {
    if (!supported || status !== 'paused') return;
    window.speechSynthesis.resume();
    setStatus('speaking');
  }, [supported, status]);

  return {
    supported,
    status,
    activeId,
    activeLang,
    speak,
    pause,
    resume,
    stop,
  };
}
