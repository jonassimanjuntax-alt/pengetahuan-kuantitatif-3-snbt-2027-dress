export type AppView = 'cover' | 'practice' | 'tryout' | 'results';

export type QuestionKind =
  | 'multiple_choice'        // PG biasa 5 opsi (A–E)
  | 'multiple_choice_pq'     // Hubungan kuantitas P dan Q, 4 opsi (A–D)
  | 'multiple_choice_complex'// Pilihan ganda kompleks pernyataan (1)–(4), 5 opsi (A–E)
  | 'data_sufficiency'       // Kecukupan data pernyataan (1) dan (2), 5 opsi (A–E)
  | 'short_answer';          // Isian singkat bilangan cacah

export interface IrtParams {
  /** Daya pembeda (discrimination parameter a) — simulasi psikometrik */
  a: number;
  /** Tingkat kesulitan (difficulty parameter b) — simulasi psikometrik */
  b: number;
  /** Parameter tebakan semu (pseudo-guessing c) — 0 untuk isian singkat */
  c: number;
}

export interface QuestionOption {
  key: 'A' | 'B' | 'C' | 'D' | 'E';
  /** Konten opsi dengan markup matematika $...$ / $$...$$ */
  content: string;
}

export interface BinaryOpTableData {
  symbol: string;
  headers: number[];
  rows: number[][];
}

export interface PQTableData {
  pContent: string;
  qContent: string;
}

export type StimulusVisualType =
  | 'matrix_group_a'
  | 'geometry_no6'
  | 'geometry_group_c'
  | 'binary_op_table';

export interface SharedStimulus {
  id: string;
  label: string;
  /** Teks bacaan/persamaan stimulus dengan markup $...$ / $$...$$ */
  text: string;
  visual?: StimulusVisualType;
  binaryTable?: BinaryOpTableData;
  /** Teks narasi khusus (opsional) bila perlu penekanan tambahan */
  narrationText?: string;
}

export interface QuestionSolution {
  /** Pembahasan formal sistematis (langkah demi langkah + analisis opsi) */
  formal: string[];
  /** Pembahasan kilat / Smart Solution ala peserta skor tinggi */
  smart: string[];
  /** Ringkasan kunci / jebakan umum */
  trapNote: string;
}

export interface QuestionItem {
  number: number; // 1–20 persis seperti PDF
  slideId: string;
  topic: string;
  subtopic: string;
  hotsSkill: string;
  kind: QuestionKind;
  difficultyLabel: 'Menengah-Tinggi' | 'Tinggi' | 'Sangat Tinggi';
  prompt: string;
  /** Pernyataan (1)-(4) untuk PG Kompleks atau (1)-(2) untuk Kecukupan Data */
  statements?: string[];
  /** Tabel perbandingan P dan Q untuk soal tipe multiple_choice_pq */
  pqTable?: PQTableData;
  /** Stimulus visual spesifik untuk soal tunggal (misal No. 6, No. 17) */
  inlineVisual?: StimulusVisualType;
  inlineBinaryTable?: BinaryOpTableData;
  /** Teks stimulus spesifik soal tunggal untuk tombol DENGARKAN STIMULUS */
  inlineStimulusText?: string;
  options?: QuestionOption[];
  /** Kunci jawaban: 'A'|'B'|'C'|'D'|'E' atau string angka untuk isian singkat */
  correctAnswer: string;
  /** Label ringkas jawaban benar untuk ditampilkan */
  correctDisplay: string;
  irt: IrtParams;
  solution: QuestionSolution;
}

export interface QuizSlide {
  id: string;
  index: number; // 0-based
  title: string;
  /** Label cakupan nomor soal, misal "No. 4–5" atau "No. 6" */
  rangeLabel: string;
  questionNumbers: number[];
  /** True jika satu stimulus digunakan bersama beberapa soal */
  isSharedGroup: boolean;
  stimulus?: SharedStimulus;
  motivation: string;
}

export interface TopicEvaluation {
  topic: string;
  total: number;
  correct: number;
  wrong: number;
  blank: number;
  accuracy: number;
  avgDifficulty: number;
  status: 'Kuat' | 'Cukup' | 'Perlu Penguatan';
}

export interface IrtEvaluationResult {
  /** Estimasi kemampuan laten θ (umumnya -3 sampai +3) */
  theta: number;
  /** Standard error of measurement untuk θ */
  seTheta: number;
  /** Skor transformasi skala SNBT 200–800 */
  scaledScore: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  topicBreakdown: TopicEvaluation[];
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  categoryLabel: string;
  timeUsedSeconds?: number;
}

export interface PersistedProgress {
  version: number;
  mode: 'practice' | 'tryout';
  currentSlideIndex: number;
  answers: Record<number, string>;
  flagged: Record<number, boolean>;
  revealedSolutions: Record<number, boolean>;
  tryoutSubmitted: boolean;
  tryoutRemainingSeconds: number;
  tryoutDurationSeconds: number;
  tryoutElapsedSeconds: number;
  lastSavedAt: string;
}
