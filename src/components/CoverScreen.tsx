import React from 'react';
import { ArrowRight, BookOpen, Clock, Maximize2, Minimize2 } from 'lucide-react';
import { CoverArtwork } from './CoverArtwork';
import { COVER_MOTIVATION } from '../data/motivations';

interface CoverScreenProps {
  onStartPractice: () => void;
  onStartTryOut: () => void;
  onOpenGuide: () => void;
  answeredCount: number;
  totalQuestions: number;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export const CoverScreen: React.FC<CoverScreenProps> = ({
  onStartPractice,
  onStartTryOut,
  onOpenGuide,
  answeredCount,
  totalQuestions,
  isFullscreen,
  onToggleFullscreen,
}) => {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-gradient-to-br from-[#050d22] via-[#0a1a40] to-[#081533] text-white">
      {/* Grid blueprint halus + cahaya atmosferik */}
      <div aria-hidden="true" className="cover-blueprint-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[28rem] w-[28rem] rounded-full bg-cyan-500/15 blur-3xl"
      />

      {/* Header Cover */}
      <header className="relative z-10 flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-10">
        <div className="min-w-0">
          <p className="font-display text-sm font-bold tracking-wide text-white truncate sm:text-base">
            MISTER JONAS
          </p>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <span className="font-mono-tabular text-xs font-semibold tracking-wider text-cyan-300 whitespace-nowrap">
            SNBT 2027
          </span>
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Keluar dari mode fullscreen' : 'Aktifkan mode fullscreen'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-cyan-300/60 hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{isFullscreen ? 'KELUAR FULLSCREEN' : 'FULLSCREEN'}</span>
          </button>
        </div>
      </header>

      {/* Main Hero Cover */}
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-5 py-10 sm:px-10 lg:py-14">
        <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Tipografi Utama */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold tracking-[0.14em] text-cyan-300">
              SNBT 2027 · MISTER JONAS
            </p>

            <h1 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
              PENGETAHUAN KUANTITATIF GACOR{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400 bg-clip-text text-transparent">
                MISTER JONAS 3
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Platform latihan intensif dan simulasi try out tingkat HOTS berisi{' '}
              <span className="font-semibold text-white font-mono-tabular">
                {totalQuestions} soal
              </span>{' '}
              terstruktur lengkap dengan stimulus geometri, tabel operasi biner, pembahasan formal &amp; kilat, narator suara multibahasa, serta estimasi skor simulasi IRT{' '}
              <span className="font-semibold text-cyan-200 font-mono-tabular">200–800</span>.
            </p>

            {/* Garis metrik tenang tanpa kotak pill */}
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-300 sm:text-sm">
              <span>20 Soal HOTS</span>
              <span aria-hidden="true" className="text-cyan-400/70">·</span>
              <span>15 Slide Terstruktur</span>
              <span aria-hidden="true" className="text-cyan-400/70">·</span>
              <span>Simulasi IRT 200–800</span>
              <span aria-hidden="true" className="text-cyan-400/70">·</span>
              <span>Narator Suara TTS</span>
            </div>

            {/* Aksi Utama */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onStartPractice}
                className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 px-7 py-3.5 font-display text-sm font-extrabold tracking-wide text-[#050d22] shadow-[0_14px_34px_-10px_rgba(34,211,238,0.65)] transition-transform duration-150 hover:scale-[1.02] hover:brightness-105 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
              >
                {answeredCount > 0 ? 'LANJUTKAN LATIHAN' : 'MULAI LATIHAN'}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenGuide}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/8 px-6 py-3.5 font-display text-sm font-bold tracking-wide text-white transition-colors hover:border-cyan-300/70 hover:bg-white/14 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
              >
                <BookOpen className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                PETUNJUK PENGGUNAAN
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
              <button
                type="button"
                onClick={onStartTryOut}
                className="inline-flex items-center gap-1.5 font-semibold text-cyan-300 underline decoration-cyan-400/50 underline-offset-4 transition-colors hover:text-white cursor-pointer whitespace-nowrap"
              >
                <Clock className="h-4 w-4" aria-hidden="true" />
                Masuk langsung ke Mode Try Out
              </button>
              {answeredCount > 0 && (
                <span className="text-xs text-slate-400 font-mono-tabular">
                  Progres tersimpan: {answeredCount}/{totalQuestions} soal terjawab
                </span>
              )}
            </div>
          </div>

          {/* Kolom Visual Matematika */}
          <div className="lg:col-span-5">
            <CoverArtwork />
          </div>
        </div>
      </main>

      {/* Footer Motivasi */}
      <footer className="relative z-10 border-t border-white/10 bg-[#050c1f]/70 px-5 py-3 text-center sm:px-10">
        <p className="text-xs font-medium italic text-cyan-100/90 sm:text-sm">
          “{COVER_MOTIVATION}”
        </p>
      </footer>
    </div>
  );
};
