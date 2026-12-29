import React, { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, Sparkles, TriangleAlert, X } from 'lucide-react';
import type { QuestionItem } from '../types/quiz';
import type { UseSpeechNarratorReturn } from '../hooks/useSpeechNarrator';
import { MathText } from './MathText';
import { NarratorBar } from './NarratorBar';

interface SolutionModalProps {
  question: QuestionItem | null;
  userAnswer?: string;
  isCorrect?: boolean;
  onClose: () => void;
  narrator: UseSpeechNarratorReturn;
}

export const SolutionModal: React.FC<SolutionModalProps> = ({
  question,
  userAnswer,
  isCorrect,
  onClose,
  narrator,
}) => {
  const [activeTab, setActiveTab] = useState<'formal' | 'smart'>('formal');

  useEffect(() => {
    setActiveTab('formal');
  }, [question?.number]);

  useEffect(() => {
    if (!question) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        narrator.stop();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [question, onClose, narrator]);

  if (!question) return null;

  const formalText = question.solution.formal.join('. ');
  const smartText = question.solution.smart.join('. ');
  const solutionSpeechId = `solution-${question.number}-${activeTab}`;
  const currentSpeechBody =
    activeTab === 'formal'
      ? `Pembahasan formal soal nomor ${question.number}. ${formalText}`
      : `Pembahasan kilat soal nomor ${question.number}. ${smartText}`;

  const handleClose = () => {
    if (narrator.activeId?.startsWith(`solution-${question.number}`)) {
      narrator.stop();
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060f26]/70 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="solution-modal-title"
      onClick={handleClose}
    >
      <div
        className="animate-modal-enter flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-cyan-300/60 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Modal */}
        <div className="flex items-start justify-between gap-4 bg-gradient-to-r from-[#0b1838] via-[#132a63] to-[#0e7490] px-5 py-4 text-white sm:px-6">
          <div>
            <p className="text-xs font-medium text-cyan-200">
              {question.topic} · {question.subtopic} · Tingkat {question.difficultyLabel}
            </p>
            <h2
              id="solution-modal-title"
              className="mt-0.5 font-display text-lg font-bold tracking-tight sm:text-xl"
            >
              Pembahasan Lengkap — Soal No. {question.number}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Tutup panel pembahasan"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Ringkasan Jawaban + Tab Switcher */}
        <div className="border-b border-slate-200 bg-slate-50 px-5 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Kunci Jawaban: {question.correctDisplay}
              </span>
              {userAnswer && (
                <>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span
                    className={`font-semibold ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}
                  >
                    Jawaban Anda: {userAnswer} ({isCorrect ? 'Benar' : 'Belum Tepat'})
                  </span>
                </>
              )}
            </div>

            {/* Segmented Tab Kontrol */}
            <div
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1"
              role="tablist"
              aria-label="Pilih pendekatan pembahasan"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'formal'}
                onClick={() => {
                  narrator.stop();
                  setActiveTab('formal');
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'formal'
                    ? 'bg-[#0b1838] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Pembahasan Formal
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'smart'}
                onClick={() => {
                  narrator.stop();
                  setActiveTab('smart');
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'smart'
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Pembahasan Kilat
              </button>
            </div>
          </div>

          <div className="mt-3">
            <NarratorBar
              supported={narrator.supported}
              status={narrator.status}
              activeId={narrator.activeId}
              activeLang={narrator.activeLang}
              solutionNarratorId={solutionSpeechId}
              onSpeakSolution={() => narrator.speak(solutionSpeechId, currentSpeechBody)}
              onPause={narrator.pause}
              onResume={narrator.resume}
              onStop={narrator.stop}
              compact
            />
          </div>
        </div>

        {/* Isi Pembahasan */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {activeTab === 'formal' ? (
            <div className="space-y-3.5">
              <h3 className="font-display text-base font-bold text-[#0b1838]">
                1. Pembahasan Formal (Sistematis &amp; Konseptual)
              </h3>
              <ol className="space-y-3 text-[15px] leading-relaxed text-slate-800">
                {question.solution.formal.map((step, idx) => (
                  <li
                    key={idx}
                    className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-3"
                  >
                    <MathText text={step} />
                  </li>
                ))}
              </ol>
            </div>
          ) : (
            <div className="space-y-3.5">
              <h3 className="font-display text-base font-bold text-blue-800">
                2. Pembahasan Kilat / Smart Solution
              </h3>
              <ol className="space-y-3 text-[15px] leading-relaxed text-slate-800">
                {question.solution.smart.map((step, idx) => (
                  <li
                    key={idx}
                    className="rounded-xl border border-cyan-200 bg-gradient-to-br from-blue-50/70 to-cyan-50/60 px-4 py-3"
                  >
                    <MathText text={step} />
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Catatan Jebakan */}
          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3.5 text-sm leading-relaxed text-amber-950">
            <div className="mb-1 flex items-center gap-2 font-bold text-amber-900">
              <TriangleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
              Strategi Menghindari Jebakan Soal
            </div>
            <MathText text={question.solution.trapNote} />
          </div>
        </div>

        {/* Footer Modal */}
        <div className="flex items-center justify-end border-t border-slate-200 bg-slate-50 px-5 py-3 sm:px-6">
          <button
            type="button"
            onClick={handleClose}
            className="rounded-xl bg-[#0b1838] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-900 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Tutup Pembahasan
          </button>
        </div>
      </div>
    </div>
  );
};
