import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  HelpCircle,
  Home,
  Layers,
  Maximize2,
  Minimize2,
  RotateCcw,
  Send,
} from 'lucide-react';
import type { AppView, PersistedProgress, QuestionItem } from './types/quiz';
import { getQuestionsBySlide, QUESTIONS, QUIZ_SLIDES } from './data/questions';
import { evaluateTryOut, isAnswerCorrect } from './utils/irt';
import {
  clearProgress,
  createInitialProgress,
  DEFAULT_TRYOUT_SECONDS,
  formatTimer,
  loadProgress,
  saveProgress,
} from './utils/storage';
import { useSpeechNarrator } from './hooks/useSpeechNarrator';
import { CoverScreen } from './components/CoverScreen';
import { QuestionCard } from './components/QuestionCard';
import { SolutionModal } from './components/SolutionModal';
import { GuideModal } from './components/GuideModal';
import { ConfirmDialog } from './components/ConfirmDialog';
import { ResultsScreen } from './components/ResultsScreen';
import { MathText } from './components/MathText';
import { StimulusVisual } from './components/StimulusVisuals';
import { NarratorBar } from './components/NarratorBar';

const TOTAL_QUESTIONS = QUESTIONS.length;
const TOTAL_SLIDES = QUIZ_SLIDES.length;

function getInitialView(): AppView {
  if (typeof window === 'undefined') return 'cover';
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') return 'practice';
  if (params.get('mode') === 'tryout') return 'tryout';
  return 'cover';
}

export default function App() {
  const [progress, setProgress] = useState<PersistedProgress>(() => loadProgress());
  const [view, setView] = useState<AppView>(() => getInitialView());
  const [guideOpen, setGuideOpen] = useState(false);
  const [activeSolution, setActiveSolution] = useState<QuestionItem | null>(null);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [submitConfirmOpen, setSubmitConfirmOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const mainScrollRef = useRef<HTMLDivElement | null>(null);

  const narrator = useSpeechNarrator();

  // Simpan progres otomatis ke localStorage setiap perubahan
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Pantau status Fullscreen API browser
  useEffect(() => {
    const syncFullscreen = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', syncFullscreen);
    return () => document.removeEventListener('fullscreenchange', syncFullscreen);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Abaikan bila Fullscreen API dibatasi browser/iframe
    }
  }, []);

  // Timer aktif saat Mode Try Out sedang berjalan (belum selesai)
  useEffect(() => {
    if (view !== 'tryout' || progress.tryoutSubmitted) return;
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev.tryoutSubmitted) return prev;
        const nextRemaining = Math.max(0, prev.tryoutRemainingSeconds - 1);
        const nextElapsed = prev.tryoutElapsedSeconds + 1;
        if (nextRemaining === 0) {
          return {
            ...prev,
            tryoutRemainingSeconds: 0,
            tryoutElapsedSeconds: nextElapsed,
            tryoutSubmitted: true,
          };
        }
        return {
          ...prev,
          tryoutRemainingSeconds: nextRemaining,
          tryoutElapsedSeconds: nextElapsed,
        };
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [view, progress.tryoutSubmitted]);

  // Otomatis pindah ke halaman hasil bila waktu Try Out habis
  const prevSubmittedRef = useRef(progress.tryoutSubmitted);
  useEffect(() => {
    if (
      view === 'tryout' &&
      !prevSubmittedRef.current &&
      progress.tryoutSubmitted &&
      progress.tryoutRemainingSeconds === 0
    ) {
      narrator.stop();
      setView('results');
    }
    prevSubmittedRef.current = progress.tryoutSubmitted;
  }, [view, progress.tryoutSubmitted, progress.tryoutRemainingSeconds, narrator]);

  // Slide aktif & soal-soal di dalamnya
  const safeSlideIndex = Math.max(0, Math.min(TOTAL_SLIDES - 1, progress.currentSlideIndex));
  const currentSlide = QUIZ_SLIDES[safeSlideIndex];
  const slideQuestions = useMemo(
    () => getQuestionsBySlide(currentSlide.id),
    [currentSlide.id]
  );

  // Hitung statistik progres real-time
  const answeredCount = useMemo(
    () =>
      QUESTIONS.filter((q) => (progress.answers[q.number] ?? '').trim().length > 0).length,
    [progress.answers]
  );
  const flaggedCount = useMemo(
    () => QUESTIONS.filter((q) => Boolean(progress.flagged[q.number])).length,
    [progress.flagged]
  );
  const progressPercent = Math.round((answeredCount / TOTAL_QUESTIONS) * 100);

  // Evaluasi IRT dihitung real-time dari jawaban saat ini
  const evaluation = useMemo(
    () =>
      evaluateTryOut(
        QUESTIONS,
        progress.answers,
        progress.tryoutElapsedSeconds > 0 ? progress.tryoutElapsedSeconds : undefined
      ),
    [progress.answers, progress.tryoutElapsedSeconds]
  );

  // Pindah slide + hentikan narator agar suara tidak tumpang tindih
  const goToSlide = useCallback(
    (idx: number) => {
      const target = Math.max(0, Math.min(TOTAL_SLIDES - 1, idx));
      narrator.stop();
      setMobileNavOpen(false);
      setProgress((prev) => ({ ...prev, currentSlideIndex: target }));
      mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [narrator]
  );

  const jumpToQuestionNumber = useCallback(
    (qNum: number) => {
      const targetSlide = QUIZ_SLIDES.find((s) => s.questionNumbers.includes(qNum));
      if (targetSlide) {
        goToSlide(targetSlide.index);
      }
    },
    [goToSlide]
  );

  const handleSelectAnswer = useCallback((qNum: number, val: string) => {
    setProgress((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [qNum]: val,
      },
    }));
  }, []);

  const handleToggleFlag = useCallback((qNum: number) => {
    setProgress((prev) => ({
      ...prev,
      flagged: {
        ...prev.flagged,
        [qNum]: !prev.flagged[qNum],
      },
    }));
  }, []);

  const handleOpenSolution = useCallback((question: QuestionItem) => {
    narrator.stop();
    setProgress((prev) => ({
      ...prev,
      revealedSolutions: {
        ...prev.revealedSolutions,
        [question.number]: true,
      },
    }));
    setActiveSolution(question);
  }, [narrator]);

  const handleStartPractice = useCallback(() => {
    narrator.stop();
    setProgress((prev) => ({ ...prev, mode: 'practice' }));
    setView('practice');
  }, [narrator]);

  const handleStartTryOut = useCallback(() => {
    narrator.stop();
    setActiveSolution(null);
    setProgress((prev) => ({
      ...prev,
      mode: 'tryout',
      tryoutSubmitted: false,
      tryoutRemainingSeconds:
        prev.tryoutRemainingSeconds > 0 && !prev.tryoutSubmitted
          ? prev.tryoutRemainingSeconds
          : DEFAULT_TRYOUT_SECONDS,
    }));
    setView('tryout');
  }, [narrator]);

  const handleSubmitTryOut = useCallback(() => {
    narrator.stop();
    setSubmitConfirmOpen(false);
    setProgress((prev) => ({
      ...prev,
      tryoutSubmitted: true,
    }));
    setView('results');
  }, [narrator]);

  const handleConfirmReset = useCallback(() => {
    narrator.stop();
    setActiveSolution(null);
    setResetConfirmOpen(false);
    clearProgress();
    const fresh = createInitialProgress();
    setProgress({
      ...fresh,
      mode: view === 'tryout' ? 'tryout' : 'practice',
    });
    if (view === 'results') {
      setView('practice');
    }
  }, [narrator, view]);

  const handleAdjustDuration = useCallback((minutes: number) => {
    const secs = minutes * 60;
    setProgress((prev) => ({
      ...prev,
      tryoutDurationSeconds: secs,
      tryoutRemainingSeconds: secs,
      tryoutElapsedSeconds: 0,
    }));
  }, []);

  // Tampilan Cover Screen
  if (view === 'cover') {
    return (
      <>
        <CoverScreen
          onStartPractice={handleStartPractice}
          onStartTryOut={handleStartTryOut}
          onOpenGuide={() => setGuideOpen(true)}
          answeredCount={answeredCount}
          totalQuestions={TOTAL_QUESTIONS}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
        />
        <GuideModal
          open={guideOpen}
          onClose={() => setGuideOpen(false)}
          onStartPractice={handleStartPractice}
          onStartTryOut={handleStartTryOut}
        />
      </>
    );
  }

  const isTryOutActive = view === 'tryout' && !progress.tryoutSubmitted;
  const activeMode: 'practice' | 'tryout' = view === 'tryout' ? 'tryout' : 'practice';
  const lowTimeWarning = isTryOutActive && progress.tryoutRemainingSeconds <= 300;

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f7fc] text-[#0b1736]">
      {/* Header Utama Selalu Tampil (Nama Aplikasi · MISTER JONAS · SNBT 2027) */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#071330]/95 text-white backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6">
          {/* Kiri: Identitas Aplikasi */}
          <button
            type="button"
            onClick={() => {
              narrator.stop();
              setView('cover');
            }}
            className="flex min-w-0 items-center gap-2.5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 rounded-lg"
            aria-label="Kembali ke halaman cover"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 font-display text-xs font-extrabold text-[#060f26]">
              MJ
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-xs font-bold tracking-wide text-white sm:text-sm">
                PENGETAHUAN KUANTITATIF GACOR MISTER JONAS 3
              </p>
              <p className="text-[11px] font-medium text-cyan-300 truncate">
                MISTER JONAS · SNBT 2027
              </p>
            </div>
          </button>

          {/* Kanan: Aksi Fungsional Ringkas */}
          <div className="flex items-center gap-2 shrink-0">
            {isTryOutActive && (
              <div
                aria-label="Sisa waktu try out"
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono-tabular text-xs font-bold whitespace-nowrap shrink-0 sm:px-3 sm:text-sm ${
                  lowTimeWarning
                    ? 'border-rose-400 bg-rose-500/20 text-rose-200'
                    : 'border-cyan-400/40 bg-white/10 text-cyan-200'
                }`}
              >
                <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {formatTimer(progress.tryoutRemainingSeconds)}
              </div>
            )}

            <button
              type="button"
              onClick={() => setGuideOpen(true)}
              aria-label="Buka petunjuk penggunaan"
              className="hidden items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/12 whitespace-nowrap shrink-0 cursor-pointer sm:inline-flex"
            >
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Petunjuk
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Keluar fullscreen' : 'Masuk fullscreen'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-white hover:border-cyan-300/60 hover:bg-white/12 whitespace-nowrap shrink-0 cursor-pointer sm:px-3"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span className="hidden md:inline">
                {isFullscreen ? 'Keluar Fullscreen' : 'Fullscreen'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Tampilan Hasil Evaluasi IRT */}
      {view === 'results' ? (
        <ResultsScreen
          result={evaluation}
          onReviewQuestions={() => setView('tryout')}
          onSwitchToPractice={handleStartPractice}
          onResetAll={() => setResetConfirmOpen(true)}
        />
      ) : (
        <div className="math-grid-surface flex flex-1 flex-col">
          {/* Toolbar Mode, Progres & Aksi */}
          <div className="border-b border-slate-200 bg-white/95 px-4 py-2.5 sm:px-6">
            <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
              {/* Switcher Mode Latihan vs Try Out */}
              <div className="flex items-center gap-2">
                <div
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1"
                  role="tablist"
                  aria-label="Pilih mode belajar"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={view === 'practice'}
                    onClick={handleStartPractice}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      view === 'practice'
                        ? 'bg-[#0b1838] text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    Mode Latihan
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={view === 'tryout'}
                    onClick={handleStartTryOut}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      view === 'tryout'
                        ? 'bg-gradient-to-r from-blue-700 to-cyan-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    Mode Try Out
                  </button>
                </div>

                {/* Pengatur batas waktu (hanya di Try Out sebelum submit) */}
                {isTryOutActive && (
                  <select
                    aria-label="Pilih durasi batas waktu try out"
                    value={Math.round(progress.tryoutDurationSeconds / 60)}
                    onChange={(e) => handleAdjustDuration(Number(e.target.value))}
                    className="hidden rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-blue-600 cursor-pointer sm:block"
                  >
                    <option value={20}>20 menit</option>
                    <option value={30}>30 menit</option>
                    <option value={40}>40 menit</option>
                  </select>
                )}
              </div>

              {/* Progres bar & tombol aksi */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="hidden items-center gap-2.5 md:flex">
                  <div className="w-36 overflow-hidden rounded-full bg-slate-200 h-2">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <span className="font-mono-tabular text-xs font-semibold text-slate-700 whitespace-nowrap">
                    {answeredCount}/{TOTAL_QUESTIONS} ({progressPercent}%)
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setMobileNavOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer lg:hidden"
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  Nomor ({answeredCount}/{TOTAL_QUESTIONS})
                </button>

                {view === 'tryout' && progress.tryoutSubmitted ? (
                  <button
                    type="button"
                    onClick={() => setView('results')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0b1838] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-blue-900 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <BarChart3 className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                    Lihat Hasil IRT
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSubmitConfirmOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-700 to-cyan-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:brightness-110 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    {view === 'tryout' ? 'Selesai & Nilai IRT' : 'Lihat Skor IRT'}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setResetConfirmOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300 bg-white px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">RESET PROGRES</span>
                  <span className="sm:hidden">Reset</span>
                </button>
              </div>
            </div>
          </div>

          {/* Layout Utama 2 Kolom: Area Soal + Sidebar Navigator Nomor */}
          <div className="mx-auto grid w-full max-w-[1440px] flex-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1fr)_280px]">
            {/* Kolom Utama Soal */}
            <main ref={mainScrollRef} className="min-w-0 space-y-5">
              {/* Judul Slide & Indikator Kelompok */}
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-blue-700">
                    Slide {safeSlideIndex + 1} dari {TOTAL_SLIDES} · {currentSlide.rangeLabel}
                    {currentSlide.isSharedGroup && ' · Stimulus Bersama'}
                  </p>
                  <h1 className="mt-0.5 font-display text-xl font-extrabold text-[#0b1838] sm:text-2xl">
                    {currentSlide.title}
                  </h1>
                </div>

                {isTryOutActive && (
                  <p className="text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5">
                    Simulasi Ujian Aktif · Pembahasan dibuka setelah selesai
                  </p>
                )}
              </div>

              {/* Panel Stimulus Bersama (tampil SATU KALI untuk kelompok soal terkait) */}
              {currentSlide.stimulus && (
                <section
                  aria-label={currentSlide.stimulus.label}
                  className="question-energy-frame-soft"
                >
                  <div className="question-energy-inner-soft p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                      <h2 className="font-display text-sm font-extrabold tracking-wide text-cyan-800 sm:text-base">
                        {currentSlide.stimulus.label}
                      </h2>
                      <NarratorBar
                        supported={narrator.supported}
                        status={narrator.status}
                        activeId={narrator.activeId}
                        activeLang={narrator.activeLang}
                        stimulusNarratorId={`stim-${currentSlide.stimulus.id}`}
                        onSpeakStimulus={() =>
                          narrator.speak(
                            `stim-${currentSlide.stimulus!.id}`,
                            `${currentSlide.stimulus!.label}. ${currentSlide.stimulus!.text}`
                          )
                        }
                        onPause={narrator.pause}
                        onResume={narrator.resume}
                        onStop={narrator.stop}
                        compact
                      />
                    </div>

                    <div className="mt-4 text-[16px] leading-relaxed text-[#0f172a]">
                      <MathText text={currentSlide.stimulus.text} />
                    </div>

                    {currentSlide.stimulus.visual && (
                      <div className="mt-4">
                        <StimulusVisual
                          type={currentSlide.stimulus.visual}
                          binaryTable={currentSlide.stimulus.binaryTable}
                        />
                      </div>
                    )}
                  </div>
                </section>
              )}

              {/* Daftar Soal pada Slide Aktif */}
              <div className="space-y-6">
                {slideQuestions.map((q) => (
                  <QuestionCard
                    key={q.number}
                    question={q}
                    mode={activeMode}
                    tryoutSubmitted={progress.tryoutSubmitted}
                    answer={progress.answers[q.number] ?? ''}
                    isFlagged={Boolean(progress.flagged[q.number])}
                    onSelectAnswer={handleSelectAnswer}
                    onToggleFlag={handleToggleFlag}
                    onOpenSolution={handleOpenSolution}
                    narrator={narrator}
                    sharedStimulusNarration={currentSlide.stimulus?.text}
                  />
                ))}
              </div>

              {/* Tombol Navigasi Sebelumnya / Berikutnya */}
              <nav
                aria-label="Navigasi antar slide"
                className="flex items-center justify-between gap-3 pt-2"
              >
                <button
                  type="button"
                  disabled={safeSlideIndex === 0}
                  onClick={() => goToSlide(safeSlideIndex - 1)}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-[#0b1838] shadow-xs transition-colors hover:border-blue-500 hover:bg-blue-50 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Slide Sebelumnya
                </button>

                <span className="hidden font-mono-tabular text-xs font-semibold text-slate-500 sm:inline">
                  {safeSlideIndex + 1} / {TOTAL_SLIDES}
                </span>

                {safeSlideIndex < TOTAL_SLIDES - 1 ? (
                  <button
                    type="button"
                    onClick={() => goToSlide(safeSlideIndex + 1)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0b1838] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-blue-900 whitespace-nowrap cursor-pointer"
                  >
                    Slide Berikutnya
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSubmitConfirmOpen(true)}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-700 to-cyan-600 px-5 py-2.5 text-sm font-bold text-white shadow-xs hover:brightness-110 whitespace-nowrap cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Selesai &amp; Nilai IRT
                  </button>
                )}
              </nav>
            </main>

            {/* Sidebar Navigator Nomor Soal 1–20 */}
            <aside
              aria-label="Navigasi nomor soal"
              className={`${
                mobileNavOpen ? 'block' : 'hidden'
              } lg:block`}
            >
              <div className="sticky top-[5rem] rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-sm font-extrabold text-[#0b1838]">
                    Daftar Nomor Soal
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      narrator.stop();
                      setView('cover');
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
                  >
                    <Home className="h-3.5 w-3.5" aria-hidden="true" />
                    Cover
                  </button>
                </div>

                {/* Progress bar mobile */}
                <div className="mt-3">
                  <div className="flex justify-between text-xs font-medium text-slate-600">
                    <span>Progres Pengerjaan</span>
                    <span className="font-mono-tabular font-bold text-[#0b1838]">
                      {answeredCount}/{TOTAL_QUESTIONS}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                {/* Grid Tombol 1–20 */}
                <div className="mt-4 grid grid-cols-5 gap-2">
                  {QUESTIONS.map((q) => {
                    const isCurrentSlide = currentSlide.questionNumbers.includes(q.number);
                    const isAnswered = (progress.answers[q.number] ?? '').trim().length > 0;
                    const isFlagged = Boolean(progress.flagged[q.number]);

                    let cls = 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400';
                    if (isAnswered) {
                      cls = 'border-blue-600 bg-blue-600 text-white hover:bg-blue-700';
                    }
                    if (isFlagged && !isAnswered) {
                      cls = 'border-amber-400 bg-amber-100 text-amber-950 hover:bg-amber-200';
                    }
                    if (isFlagged && isAnswered) {
                      cls = 'border-amber-500 bg-amber-500 text-white hover:bg-amber-600';
                    }
                    if (isCurrentSlide) {
                      cls += ' ring-2 ring-cyan-400 ring-offset-1';
                    }

                    return (
                      <button
                        key={q.number}
                        type="button"
                        onClick={() => jumpToQuestionNumber(q.number)}
                        aria-label={`Buka soal nomor ${q.number}${isAnswered ? ', sudah dijawab' : ', belum dijawab'}${isFlagged ? ', ditandai tinjau' : ''}`}
                        className={`relative flex h-10 items-center justify-center rounded-lg border font-mono-tabular text-sm font-bold transition-all cursor-pointer ${cls}`}
                      >
                        {q.number}
                        {isFlagged && (
                          <Flag
                            className="absolute top-0.5 right-0.5 h-2.5 w-2.5 fill-current"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Legenda Status */}
                <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded bg-blue-600" aria-hidden="true" />
                    <span>Sudah dijawab ({answeredCount})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded border border-slate-300 bg-slate-50" aria-hidden="true" />
                    <span>Belum dijawab ({TOTAL_QUESTIONS - answeredCount})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded bg-amber-400" aria-hidden="true" />
                    <span>Ditinjau kembali ({flaggedCount})</span>
                  </div>
                </div>

                {/* Pintasan Kelompok Stimulus */}
                <div className="mt-4 border-t border-slate-100 pt-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Kelompok Stimulus Bersama
                  </p>
                  <div className="mt-2 flex flex-col gap-1.5">
                    {QUIZ_SLIDES.filter((s) => s.isSharedGroup).map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => goToSlide(s.index)}
                        className={`rounded-lg border px-2.5 py-1.5 text-left text-xs font-semibold transition-colors cursor-pointer ${
                          s.index === safeSlideIndex
                            ? 'border-cyan-500 bg-cyan-50 text-cyan-900'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/40'
                        }`}
                      >
                        {s.rangeLabel}: {s.title.replace('Kelompok Stimulus ', '')}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {/* Footer Motivasi Unik per Slide */}
          <footer className="border-t border-slate-200 bg-white/95 px-4 py-3 text-center sm:px-6">
            <p
              data-testid="slide-motivation"
              className="text-xs font-medium italic text-slate-700 sm:text-sm"
            >
              “{currentSlide.motivation}”
            </p>
          </footer>
        </div>
      )}

      {/* Modal Pembahasan Super Lengkap (Formal & Kilat) */}
      <SolutionModal
        question={activeSolution}
        userAnswer={activeSolution ? progress.answers[activeSolution.number] : undefined}
        isCorrect={
          activeSolution
            ? isAnswerCorrect(activeSolution, progress.answers[activeSolution.number])
            : false
        }
        onClose={() => setActiveSolution(null)}
        narrator={narrator}
      />

      {/* Modal Petunjuk Penggunaan */}
      <GuideModal
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
        onStartPractice={handleStartPractice}
        onStartTryOut={handleStartTryOut}
      />

      {/* Konfirmasi Reset Progres */}
      <ConfirmDialog
        open={resetConfirmOpen}
        title="Reset Seluruh Progres?"
        description="Seluruh jawaban, penanda tinjau kembali, waktu try out, dan posisi slide akan dihapus dan dikembalikan ke kondisi awal."
        confirmLabel="Ya, Reset Sekarang"
        cancelLabel="Batal"
        variant="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setResetConfirmOpen(false)}
      />

      {/* Konfirmasi Kumpulkan / Lihat Hasil IRT */}
      <ConfirmDialog
        open={submitConfirmOpen}
        title={
          view === 'tryout' ? 'Selesaikan & Nilai Try Out?' : 'Lihat Estimasi Skor IRT Sekarang?'
        }
        description={
          answeredCount < TOTAL_QUESTIONS
            ? `Anda baru menjawab ${answeredCount} dari ${TOTAL_QUESTIONS} soal (${TOTAL_QUESTIONS - answeredCount} soal masih kosong). Lanjutkan untuk melihat estimasi skor simulasi IRT 200–800 dan analisis kemampuan?`
            : `Seluruh ${TOTAL_QUESTIONS} soal telah terjawab. Tampilkan hasil evaluasi estimasi skor simulasi IRT 200–800 sekarang?`
        }
        confirmLabel="Tampilkan Hasil IRT"
        cancelLabel="Kembali ke Soal"
        variant="primary"
        onConfirm={handleSubmitTryOut}
        onCancel={() => setSubmitConfirmOpen(false)}
      />
    </div>
  );
}
