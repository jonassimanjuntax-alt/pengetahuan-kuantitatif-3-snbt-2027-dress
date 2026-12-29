import type { PersistedProgress } from '../types/quiz';

export const STORAGE_KEY = 'pk_gacor_mister_jonas_3_snbt2027_v1';
export const DEFAULT_TRYOUT_SECONDS = 30 * 60; // 30 menit untuk 20 soal HOTS SNBT 2027

export function createInitialProgress(): PersistedProgress {
  return {
    version: 1,
    mode: 'practice',
    currentSlideIndex: 0,
    answers: {},
    flagged: {},
    revealedSolutions: {},
    tryoutSubmitted: false,
    tryoutRemainingSeconds: DEFAULT_TRYOUT_SECONDS,
    tryoutDurationSeconds: DEFAULT_TRYOUT_SECONDS,
    tryoutElapsedSeconds: 0,
    lastSavedAt: new Date().toISOString(),
  };
}

export function loadProgress(): PersistedProgress {
  if (typeof window === 'undefined') return createInitialProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<PersistedProgress>;
    if (!parsed || parsed.version !== 1) return createInitialProgress();

    return {
      version: 1,
      mode: parsed.mode === 'tryout' ? 'tryout' : 'practice',
      currentSlideIndex:
        typeof parsed.currentSlideIndex === 'number' && parsed.currentSlideIndex >= 0
          ? parsed.currentSlideIndex
          : 0,
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      flagged: parsed.flagged && typeof parsed.flagged === 'object' ? parsed.flagged : {},
      revealedSolutions:
        parsed.revealedSolutions && typeof parsed.revealedSolutions === 'object'
          ? parsed.revealedSolutions
          : {},
      tryoutSubmitted: Boolean(parsed.tryoutSubmitted),
      tryoutRemainingSeconds:
        typeof parsed.tryoutRemainingSeconds === 'number' && parsed.tryoutRemainingSeconds >= 0
          ? parsed.tryoutRemainingSeconds
          : DEFAULT_TRYOUT_SECONDS,
      tryoutDurationSeconds:
        typeof parsed.tryoutDurationSeconds === 'number' && parsed.tryoutDurationSeconds > 0
          ? parsed.tryoutDurationSeconds
          : DEFAULT_TRYOUT_SECONDS,
      tryoutElapsedSeconds:
        typeof parsed.tryoutElapsedSeconds === 'number' && parsed.tryoutElapsedSeconds >= 0
          ? parsed.tryoutElapsedSeconds
          : 0,
      lastSavedAt:
        typeof parsed.lastSavedAt === 'string' ? parsed.lastSavedAt : new Date().toISOString(),
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: PersistedProgress): void {
  if (typeof window === 'undefined') return;
  try {
    const payload: PersistedProgress = {
      ...progress,
      lastSavedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Abaikan error kuota penyimpanan browser
  }
}

export function clearProgress(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Abaikan
  }
}

export function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
