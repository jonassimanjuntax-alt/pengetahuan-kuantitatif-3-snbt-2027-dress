import React, { useEffect } from 'react';
import { BookOpen, Calculator, Clock, Maximize2, RotateCcw, Volume2, X } from 'lucide-react';

interface GuideModalProps {
  open: boolean;
  onClose: () => void;
  onStartPractice: () => void;
  onStartTryOut: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({
  open,
  onClose,
  onStartPractice,
  onStartTryOut,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const items = [
    {
      icon: BookOpen,
      title: 'Struktur 20 Soal HOTS · 15 Slide',
      desc: 'Seluruh urutan, bentuk soal (PG biasa, PG Kompleks 1–4, perbandingan P–Q 4 opsi, Kecukupan Data, dan Isian Singkat bilangan cacah), serta stimulus bersama tetap dipertahankan utuh.',
    },
    {
      icon: Clock,
      title: 'Dua Mode Belajar Terintegrasi',
      desc: 'Mode Latihan membuka tombol BUKA PEMBAHASAN kapan saja beserta metode formal dan kilat. Mode Try Out mensimulasikan ujian SNBT 30 menit dengan kunci jawaban tersembunyi hingga selesai.',
    },
    {
      icon: Volume2,
      title: 'Narator Suara Multibahasa (TTS)',
      desc: 'Tekan Dengarkan Soal, Dengarkan Stimulus, atau Dengarkan Pembahasan. Sistem otomatis melafalkan rumus matematika secara alami (tanpa membaca kode LaTeX mentah) dengan kontrol Jeda, Lanjutkan, dan Hentikan.',
    },
    {
      icon: Calculator,
      title: 'Estimasi Skor Simulasi IRT (200–800)',
      desc: 'Penilaian menggunakan model psikometrik 3PL Bayesian EAP dengan bobot daya pembeda (a), kesulitan (b), dan tebakan (c) simulasi. Skor ini adalah estimasi latihan, bukan skor resmi SNBT nasional.',
    },
    {
      icon: RotateCcw,
      title: 'Progres Tersimpan Otomatis & Reset',
      desc: 'Seluruh jawaban, penanda tinjau kembali, dan posisi slide disimpan otomatis di peramban (localStorage). Gunakan tombol Reset Progres jika ingin mengulang dari awal.',
    },
    {
      icon: Maximize2,
      title: 'Mode Fullscreen & Navigasi Cepat',
      desc: 'Gunakan tombol Fullscreen di bilah atas agar fokus penuh seperti ujian komputer sebenarnya, serta panel nomor soal 1–20 untuk melompat antar-slide secara instan.',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060f26]/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-cyan-300/50 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between bg-gradient-to-r from-[#0b1838] to-[#1e3a8a] px-6 py-4 text-white">
          <div>
            <p className="text-xs font-medium text-cyan-200">SNBT 2027 · MISTER JONAS</p>
            <h2 id="guide-modal-title" className="font-display text-xl font-bold">
              Petunjuk Penggunaan Aplikasi
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup petunjuk penggunaan"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          <div className="grid gap-3.5 sm:grid-cols-2">
            {items.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-xl border border-slate-200 bg-slate-50/80 p-4"
              >
                <div className="mb-2 flex items-center gap-2 text-[#0b1838]">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-sm font-bold leading-snug">{title}</h3>
                </div>
                <p className="text-xs leading-relaxed text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-slate-200 bg-slate-50 px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer whitespace-nowrap"
          >
            Kembali
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartTryOut();
            }}
            className="rounded-xl border border-blue-600 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-800 hover:bg-blue-100 cursor-pointer whitespace-nowrap"
          >
            Mode Try Out
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartPractice();
            }}
            className="rounded-xl bg-[#0b1838] px-5 py-2 text-sm font-semibold text-white hover:bg-blue-900 cursor-pointer whitespace-nowrap"
          >
            Mulai Latihan
          </button>
        </div>
      </div>
    </div>
  );
};
