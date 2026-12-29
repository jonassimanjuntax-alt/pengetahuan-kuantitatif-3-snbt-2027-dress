import React from 'react';
import { BookOpenCheck, CheckCircle2, Flag, XCircle } from 'lucide-react';
import type { QuestionItem } from '../types/quiz';
import type { UseSpeechNarratorReturn } from '../hooks/useSpeechNarrator';
import { isAnswerCorrect } from '../utils/irt';
import { MathText } from './MathText';
import { PQComparisonTable, StimulusVisual } from './StimulusVisuals';
import { NarratorBar } from './NarratorBar';

interface QuestionCardProps {
  question: QuestionItem;
  mode: 'practice' | 'tryout';
  tryoutSubmitted: boolean;
  answer: string;
  isFlagged: boolean;
  onSelectAnswer: (qNum: number, val: string) => void;
  onToggleFlag: (qNum: number) => void;
  onOpenSolution: (question: QuestionItem) => void;
  narrator: UseSpeechNarratorReturn;
  sharedStimulusNarration?: string;
}

function getKindLabel(kind: QuestionItem['kind']): string {
  switch (kind) {
    case 'multiple_choice':
      return 'Pilihan Ganda';
    case 'multiple_choice_pq':
      return 'Perbandingan P dan Q';
    case 'multiple_choice_complex':
      return 'Pilihan Ganda Kompleks';
    case 'data_sufficiency':
      return 'Kecukupan Data';
    case 'short_answer':
      return 'Isian Singkat (Bilangan Cacah)';
  }
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  mode,
  tryoutSubmitted,
  answer,
  isFlagged,
  onSelectAnswer,
  onToggleFlag,
  onOpenSolution,
  narrator,
  sharedStimulusNarration,
}) => {
  const showSolutionButton = mode === 'practice' || tryoutSubmitted;
  const showFeedbackColors = tryoutSubmitted; // Saat ujian aktif & latihan sebelum buka pembahasan tidak membocorkan kunci
  const hasAnswer = answer.trim().length > 0;
  const correct = isAnswerCorrect(question, answer);

  const buildQuestionSpeechText = (): string => {
    const parts: string[] = [`Soal nomor ${question.number}. ${question.prompt}`];
    if (question.statements?.length) {
      question.statements.forEach((st, idx) => {
        parts.push(`Pernyataan ${idx + 1}: ${st}.`);
      });
    }
    if (question.pqTable) {
      parts.push(
        `Kuantitas P: ${question.pqTable.pContent}. Kuantitas Q: ${question.pqTable.qContent}.`
      );
    }
    if (question.options?.length) {
      parts.push('Pilihan jawaban:');
      question.options.forEach((opt) => {
        parts.push(`${opt.key}. ${opt.content}.`);
      });
    }
    return parts.join(' ');
  };

  const stimulusSpeechText = question.inlineStimulusText || sharedStimulusNarration || '';

  return (
    <article
      aria-labelledby={`question-heading-${question.number}`}
      className="question-energy-frame"
      data-testid={`question-card-${question.number}`}
    >
      <div className="question-energy-inner p-5 sm:p-7">
        {/* Header Metadata Bersih tanpa pill berlebihan */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="min-w-0">
            <h2
              id={`question-heading-${question.number}`}
              className="font-display text-lg font-extrabold text-[#0b1838] sm:text-xl"
            >
              Soal Nomor {question.number}
            </h2>
            <p className="mt-0.5 text-xs font-medium text-slate-500 sm:text-sm">
              <span>{question.topic}</span>
              <span aria-hidden="true" className="mx-1.5">·</span>
              <span>{getKindLabel(question.kind)}</span>
              <span aria-hidden="true" className="mx-1.5">·</span>
              <span>Tingkat {question.difficultyLabel}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => onToggleFlag(question.number)}
            aria-pressed={isFlagged}
            aria-label={
              isFlagged
                ? `Hapus tanda tinjau untuk soal ${question.number}`
                : `Tandai soal ${question.number} untuk ditinjau kembali`
            }
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 ${
              isFlagged
                ? 'border-amber-400 bg-amber-50 text-amber-900'
                : 'border-slate-300 bg-white text-slate-600 hover:border-amber-400 hover:text-amber-800'
            }`}
          >
            <Flag className="h-3.5 w-3.5" aria-hidden="true" />
            {isFlagged ? 'Ditandai Tinjau' : 'Tinjau Kembali'}
          </button>
        </div>

        {/* Narator Soal & Stimulus (jika ada stimulus tunggal) */}
        <div className="mt-4">
          <NarratorBar
            supported={narrator.supported}
            status={narrator.status}
            activeId={narrator.activeId}
            activeLang={narrator.activeLang}
            questionNarratorId={`q-${question.number}`}
            stimulusNarratorId={
              question.inlineStimulusText ? `q-stim-${question.number}` : undefined
            }
            onSpeakQuestion={() => narrator.speak(`q-${question.number}`, buildQuestionSpeechText())}
            onSpeakStimulus={
              question.inlineStimulusText
                ? () => narrator.speak(`q-stim-${question.number}`, stimulusSpeechText)
                : undefined
            }
            onPause={narrator.pause}
            onResume={narrator.resume}
            onStop={narrator.stop}
          />
        </div>

        {/* Naskah Soal */}
        <div className="mt-5 text-[16px] leading-[1.7] text-[#0f172a] sm:text-[17px]">
          <MathText text={question.prompt} />
        </div>

        {/* Stimulus Visual Khusus Soal Tunggal (misal No. 6 Gambar Geometri, No. 17 Tabel 6×6) */}
        {question.inlineVisual && (
          <div className="mt-5">
            <StimulusVisual
              type={question.inlineVisual}
              binaryTable={question.inlineBinaryTable}
            />
          </div>
        )}

        {/* Daftar Pernyataan (1)-(4) atau (1)-(2) */}
        {question.statements && question.statements.length > 0 && (
          <ol className="mt-4 space-y-2 rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-[15.5px] leading-relaxed text-[#0f172a]">
            {question.statements.map((stmt, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="font-mono-tabular font-bold text-blue-700 shrink-0">
                  ({idx + 1})
                </span>
                <div className="flex-1">
                  <MathText text={stmt} />
                </div>
              </li>
            ))}
          </ol>
        )}

        {/* Tabel Perbandingan Kuantitas P & Q (No. 17 dan No. 18) */}
        {question.pqTable && <PQComparisonTable data={question.pqTable} />}

        {/* Area Jawaban: Isian Singkat ATAU Pilihan Ganda */}
        {question.kind === 'short_answer' ? (
          <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50/40 p-4 sm:p-5">
            <label
              htmlFor={`short-answer-${question.number}`}
              className="block text-sm font-bold text-[#0b1838]"
            >
              Masukkan Jawaban (Bilangan Cacah)
            </label>
            <div className="mt-2.5 flex flex-wrap items-center gap-3">
              <input
                id={`short-answer-${question.number}`}
                type="text"
                inputMode="numeric"
                value={answer}
                disabled={tryoutSubmitted}
                onChange={(e) => {
                  const cleaned = e.target.value.replace(/[^\d]/g, '');
                  onSelectAnswer(question.number, cleaned);
                }}
                placeholder="Ketik angka, contoh: 120"
                className="w-full max-w-[240px] rounded-xl border-2 border-slate-300 bg-white px-4 py-2.5 font-mono-tabular text-lg font-semibold text-[#0b1838] outline-none transition-colors focus:border-blue-600 disabled:bg-slate-100"
              />
              {showFeedbackColors && (
                <span
                  className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                    correct ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {correct ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Benar
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4" aria-hidden="true" /> Kunci: {question.correctDisplay}
                    </>
                  )}
                </span>
              )}
            </div>
            <p className="mt-2 text-xs text-slate-500">
              Tuliskan angka saja tanpa spasi, tanda titik, atau satuan.
            </p>
          </div>
        ) : (
          <div
            className="mt-5 space-y-2.5"
            role="radiogroup"
            aria-label={`Pilihan jawaban soal nomor ${question.number}`}
          >
            {question.options?.map((opt) => {
              const isSelected = answer.toUpperCase() === opt.key;
              const isCorrectOption = opt.key === question.correctAnswer;

              let styleClass =
                'border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-blue-50/40';
              let badgeClass = 'border-slate-300 bg-slate-50 text-slate-700';

              if (showFeedbackColors) {
                if (isCorrectOption) {
                  styleClass = 'border-emerald-500 bg-emerald-50/80 text-emerald-950';
                  badgeClass = 'border-emerald-600 bg-emerald-600 text-white';
                } else if (isSelected && !isCorrectOption) {
                  styleClass = 'border-rose-400 bg-rose-50/80 text-rose-950';
                  badgeClass = 'border-rose-600 bg-rose-600 text-white';
                }
              } else if (isSelected) {
                styleClass =
                  'border-blue-600 bg-gradient-to-r from-blue-50 to-cyan-50/70 text-[#0b1838] ring-1 ring-blue-500/30';
                badgeClass = 'border-blue-700 bg-[#0b1838] text-cyan-200';
              }

              return (
                <button
                  key={opt.key}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={tryoutSubmitted}
                  onClick={() => onSelectAnswer(question.number, opt.key)}
                  className={`flex w-full items-start gap-3.5 rounded-xl border-2 px-4 py-3 text-left transition-all duration-150 cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${styleClass}`}
                >
                  <span
                    className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-display text-sm font-bold transition-colors ${badgeClass}`}
                  >
                    {opt.key}
                  </span>
                  <span className="flex-1 pt-0.5 text-[15.5px] leading-snug sm:text-[16px]">
                    <MathText text={opt.content} />
                  </span>
                  {showFeedbackColors && isCorrectOption && (
                    <span className="ml-2 inline-flex shrink-0 items-center gap-1 pt-0.5 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span className="hidden sm:inline">Benar</span>
                    </span>
                  )}
                  {showFeedbackColors && isSelected && !isCorrectOption && (
                    <span className="ml-2 inline-flex shrink-0 items-center gap-1 pt-0.5 text-xs font-bold text-rose-700">
                      <XCircle className="h-4 w-4" aria-hidden="true" />
                      <span className="hidden sm:inline">Salah</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Baris Aksi Bawah: Status Jawaban + BUKA PEMBAHASAN */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
          <div className="text-xs font-medium text-slate-500">
            {tryoutSubmitted ? (
              <span>
                Status: {hasAnswer ? (correct ? 'Jawaban tepat' : 'Jawaban belum tepat') : 'Tidak dijawab'} · Kunci: <strong className="text-slate-800">{question.correctDisplay}</strong>
              </span>
            ) : hasAnswer ? (
              <span className="text-blue-700 font-semibold">
                Jawaban tersimpan: {answer}
              </span>
            ) : (
              <span>Belum dijawab</span>
            )}
          </div>

          {showSolutionButton && (
            <button
              type="button"
              onClick={() => onOpenSolution(question)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0b1838] via-blue-800 to-cyan-700 px-5 py-2.5 font-display text-xs font-bold tracking-wide text-white shadow-sm transition-all duration-150 hover:brightness-110 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 sm:text-sm"
            >
              <BookOpenCheck className="h-4 w-4 text-cyan-200" aria-hidden="true" />
              BUKA PEMBAHASAN
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
