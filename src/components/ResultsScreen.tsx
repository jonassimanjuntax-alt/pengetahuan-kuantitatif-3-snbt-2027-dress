import React from 'react';
import {
  Award,
  BookOpenCheck,
  CheckCircle2,
  Clock,
  Info,
  RotateCcw,
  Target,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import type { IrtEvaluationResult } from '../types/quiz';
import { formatTimer } from '../utils/storage';
import { RESULTS_MOTIVATION } from '../data/motivations';

interface ResultsScreenProps {
  result: IrtEvaluationResult;
  onReviewQuestions: () => void;
  onSwitchToPractice: () => void;
  onResetAll: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  result,
  onReviewQuestions,
  onSwitchToPractice,
  onResetAll,
}) => {
  const scoreProgressPercent = Math.max(0, Math.min(100, ((result.scaledScore - 200) / 600) * 100));

  return (
    <div className="math-grid-surface flex min-h-[calc(100vh-4rem)] flex-col">
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 lg:py-10">
        {/* Hero Skor Estimasi IRT */}
        <section className="question-energy-frame overflow-hidden">
          <div className="question-energy-inner-dark p-6 text-white sm:p-8">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <p className="text-xs font-semibold tracking-[0.14em] text-cyan-300">
                  HASIL EVALUASI TRY OUT · SIMULASI IRT 3PL
                </p>
                <h1 className="mt-2 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {result.categoryLabel}
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Kemampuan laten simulasi:{' '}
                  <span className="font-mono-tabular font-semibold text-white">
                    θ = {result.theta >= 0 ? `+${result.theta.toFixed(2)}` : result.theta.toFixed(2)}
                  </span>{' '}
                  (galat baku{' '}
                  <span className="font-mono-tabular text-cyan-200">
                    SE = {result.seTheta.toFixed(2)}
                  </span>
                  )
                  {typeof result.timeUsedSeconds === 'number' && result.timeUsedSeconds > 0 && (
                    <>
                      {' · '}Durasi:{' '}
                      <span className="font-mono-tabular text-white">
                        {formatTimer(result.timeUsedSeconds)}
                      </span>
                    </>
                  )}
                </p>
              </div>

              <div className="flex flex-col items-start md:items-end">
                <span className="text-xs font-medium text-cyan-200">
                  Skor Estimasi Simulasi IRT
                </span>
                <div className="mt-1 flex items-baseline gap-2">
                  <span
                    data-testid="irt-scaled-score"
                    className="font-display font-mono-tabular text-5xl font-extrabold tracking-tight text-white sm:text-6xl"
                  >
                    {result.scaledScore}
                  </span>
                  <span className="font-mono-tabular text-sm text-cyan-300">/ 800</span>
                </div>
                <span className="mt-0.5 text-[11px] text-slate-300">Rentang skala: 200–800</span>
              </div>
            </div>

            {/* Skala Visual 200–800 */}
            <div className="mt-6">
              <div className="h-3 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 transition-all duration-500"
                  style={{ width: `${scoreProgressPercent}%` }}
                />
              </div>
              <div className="mt-1.5 flex justify-between font-mono-tabular text-[11px] text-slate-300">
                <span>200</span>
                <span>350</span>
                <span>500 (θ=0)</span>
                <span>650</span>
                <span>800</span>
              </div>
            </div>

            {/* Transparansi Psikometrik */}
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-cyan-400/30 bg-white/6 px-4 py-3 text-xs leading-relaxed text-cyan-100">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
              <p>
                <strong>Keterangan Transparansi:</strong> Skor ini merupakan{' '}
                <strong>estimasi simulasi IRT (model 3PL Bayesian EAP)</strong> menggunakan
                parameter simulasi daya pembeda (<em>a</em>), kesulitan (<em>b</em>), dan tebakan (
                <em>c</em>) yang disusun secara psikometrik untuk latihan. Skor ini{' '}
                <strong>bukan skor resmi SNBT</strong> maupun hasil kalibrasi nasional.
              </p>
            </div>
          </div>
        </section>

        {/* Ringkasan Angka (4 Kartu Tunggal Bersih) */}
        <section className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Jumlah Benar
            </div>
            <p className="mt-2 font-display font-mono-tabular text-3xl font-extrabold text-[#0b1838]">
              {result.correctCount}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-rose-700">
              <XCircle className="h-4 w-4" aria-hidden="true" />
              Jumlah Salah
            </div>
            <p className="mt-2 font-display font-mono-tabular text-3xl font-extrabold text-[#0b1838]">
              {result.wrongCount}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
              <Clock className="h-4 w-4" aria-hidden="true" />
              Tidak Dijawab
            </div>
            <p className="mt-2 font-display font-mono-tabular text-3xl font-extrabold text-[#0b1838]">
              {result.blankCount}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <Target className="h-4 w-4" aria-hidden="true" />
              Ketepatan
            </div>
            <p className="mt-2 font-display font-mono-tabular text-3xl font-extrabold text-[#0b1838]">
              {result.accuracyPercent}%
            </p>
          </div>
        </section>

        {/* Analisis Topik & Rekomendasi */}
        <section className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-7">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-blue-700" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-[#0b1838]">
                Analisis Kemampuan per Topik
              </h2>
            </div>

            <div className="mt-4 space-y-4">
              {result.topicBreakdown.map((t) => {
                const barColor =
                  t.status === 'Kuat'
                    ? 'bg-emerald-500'
                    : t.status === 'Cukup'
                      ? 'bg-blue-500'
                      : 'bg-amber-500';
                const statusColor =
                  t.status === 'Kuat'
                    ? 'text-emerald-700'
                    : t.status === 'Cukup'
                      ? 'text-blue-700'
                      : 'text-amber-700';

                return (
                  <div key={t.topic}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                      <span className="font-semibold text-[#0b1838]">{t.topic}</span>
                      <span className="font-mono-tabular text-xs text-slate-600">
                        {t.correct}/{t.total} benar ·{' '}
                        <strong className={statusColor}>{t.status}</strong> ({t.accuracy}%)
                      </span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                        style={{ width: `${t.accuracy}%` }}
                      />
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500">
                      Rata-rata indeks kesulitan IRT (b):{' '}
                      <span className="font-mono-tabular">{t.avgDifficulty}</span>
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-5">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-cyan-700" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-[#0b1838]">
                Rekomendasi Peningkatan
              </h2>
            </div>

            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700">
              {result.recommendations.map((rec, idx) => (
                <li
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3"
                >
                  {rec}
                </li>
              ))}
            </ul>

            {result.strengths.length > 0 && (
              <p className="mt-4 text-xs leading-relaxed text-emerald-800">
                <strong>Kekuatan utama:</strong> {result.strengths.join(', ')}.
              </p>
            )}
          </div>
        </section>

        {/* Tombol Tindak Lanjut */}
        <section className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onReviewQuestions}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0b1838] to-blue-800 px-6 py-3 font-display text-sm font-bold text-white shadow-sm hover:brightness-110 whitespace-nowrap cursor-pointer"
          >
            <BookOpenCheck className="h-4 w-4 text-cyan-200" aria-hidden="true" />
            Tinjau Jawaban &amp; Buka Pembahasan
          </button>

          <button
            type="button"
            onClick={onSwitchToPractice}
            className="inline-flex items-center gap-2 rounded-xl border border-blue-300 bg-white px-5 py-3 font-display text-sm font-bold text-blue-800 hover:bg-blue-50 whitespace-nowrap cursor-pointer"
          >
            Kembali ke Mode Latihan
          </button>

          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-300 bg-white px-5 py-3 font-display text-sm font-bold text-rose-700 hover:bg-rose-50 whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            RESET PROGRES
          </button>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white/90 px-4 py-3 text-center">
        <p className="text-xs font-medium italic text-slate-600 sm:text-sm">
          “{RESULTS_MOTIVATION}”
        </p>
      </footer>
    </div>
  );
};
