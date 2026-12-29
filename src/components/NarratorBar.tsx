import React from 'react';
import { Pause, Play, Square, Volume2 } from 'lucide-react';
import type { NarratorStatus } from '../hooks/useSpeechNarrator';

interface NarratorBarProps {
  supported: boolean;
  status: NarratorStatus;
  activeId: string | null;
  activeLang: 'id-ID' | 'en-US';
  questionNarratorId?: string;
  stimulusNarratorId?: string;
  solutionNarratorId?: string;
  onSpeakQuestion?: () => void;
  onSpeakStimulus?: () => void;
  onSpeakSolution?: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  compact?: boolean;
}

export const NarratorBar: React.FC<NarratorBarProps> = ({
  supported,
  status,
  activeId,
  activeLang,
  questionNarratorId,
  stimulusNarratorId,
  solutionNarratorId,
  onSpeakQuestion,
  onSpeakStimulus,
  onSpeakSolution,
  onPause,
  onResume,
  onStop,
  compact = false,
}) => {
  if (!supported) {
    return (
      <p className="text-xs text-slate-500">
        Fitur narator suara (TTS) tidak tersedia di peramban ini.
      </p>
    );
  }

  const isQuestionActive = activeId === questionNarratorId && status !== 'idle';
  const isStimulusActive = activeId === stimulusNarratorId && status !== 'idle';
  const isSolutionActive = activeId === solutionNarratorId && status !== 'idle';
  const isAnyRelevantActive = isQuestionActive || isStimulusActive || isSolutionActive;

  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${compact ? '' : 'rounded-xl border border-slate-200 bg-slate-50/90 px-3 py-2'}`}
      role="group"
      aria-label="Kontrol narator suara"
    >
      {onSpeakStimulus && (
        <button
          type="button"
          onClick={onSpeakStimulus}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
            isStimulusActive
              ? 'border-cyan-600 bg-cyan-600 text-white'
              : 'border-slate-300 bg-white text-slate-800 hover:border-cyan-500 hover:text-cyan-700'
          }`}
        >
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
          DENGARKAN STIMULUS
        </button>
      )}

      {onSpeakQuestion && (
        <button
          type="button"
          onClick={onSpeakQuestion}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
            isQuestionActive
              ? 'border-blue-700 bg-blue-700 text-white'
              : 'border-slate-300 bg-white text-slate-800 hover:border-blue-600 hover:text-blue-700'
          }`}
        >
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
          DENGARKAN SOAL
        </button>
      )}

      {onSpeakSolution && (
        <button
          type="button"
          onClick={onSpeakSolution}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
            isSolutionActive
              ? 'border-indigo-700 bg-indigo-700 text-white'
              : 'border-slate-300 bg-white text-slate-800 hover:border-indigo-600 hover:text-indigo-700'
          }`}
        >
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
          DENGARKAN PEMBAHASAN
        </button>
      )}

      {isAnyRelevantActive && (
        <>
          {status === 'speaking' ? (
            <button
              type="button"
              onClick={onPause}
              className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              JEDA
            </button>
          ) : (
            <button
              type="button"
              onClick={onResume}
              className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              LANJUTKAN
            </button>
          )}

          <button
            type="button"
            onClick={onStop}
            className="inline-flex items-center gap-1 rounded-lg border border-rose-300 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800 hover:bg-rose-100 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
          >
            <Square className="h-3.5 w-3.5" aria-hidden="true" />
            HENTIKAN
          </button>

          <span className="text-[11px] font-medium text-slate-500 whitespace-nowrap">
            {status === 'speaking' ? 'Membacakan' : 'Dijeda'} ·{' '}
            {activeLang === 'en-US' ? 'English' : 'Indonesia'}
          </span>
        </>
      )}
    </div>
  );
};
