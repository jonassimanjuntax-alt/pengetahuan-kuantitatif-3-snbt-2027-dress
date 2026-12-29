import type { IrtEvaluationResult, QuestionItem, TopicEvaluation } from '../types/quiz';

/** Konstanta skala logistik normal (D = 1.7 agar 3PL mendekati normal ogive) */
const IRT_D = 1.7;

/** Batas kuadratur integrasi numerik EAP pada ruang kemampuan θ */
const THETA_MIN = -4.0;
const THETA_MAX = 4.0;
const GRID_POINTS = 161; // langkah Δθ = 0.05

/**
 * Menghitung probabilitas peserta berkemampuan θ menjawab benar satu butir
 * menggunakan model Item Response Theory 3-Parameter Logistic (3PL).
 *
 * P(X=1 | θ) = c + (1 - c) / (1 + exp(-D * a * (θ - b)))
 */
export function irt3plProbability(
  theta: number,
  a: number,
  b: number,
  c: number
): number {
  const safeC = Math.max(0, Math.min(0.45, c));
  const safeA = Math.max(0.2, Math.min(3.5, a));
  const z = Math.max(-35, Math.min(35, IRT_D * safeA * (theta - b)));
  return safeC + (1 - safeC) / (1 + Math.exp(-z));
}

/**
 * Normalisasi dan pemeriksaan kebenaran jawaban peserta (mendukung PG dan Isian Singkat).
 */
export function isAnswerCorrect(question: QuestionItem, rawAnswer: string | undefined): boolean {
  if (rawAnswer === undefined || rawAnswer === null) return false;
  const trimmed = rawAnswer.trim();
  if (!trimmed) return false;

  if (question.kind === 'short_answer') {
    const cleanedUser = trimmed.replace(/\s+/g, '').replace(',', '.');
    const cleanedKey = question.correctAnswer.trim().replace(/\s+/g, '').replace(',', '.');
    if (!/^-?\d+(\.\d+)?$/.test(cleanedUser)) return false;
    return Number(cleanedUser) === Number(cleanedKey);
  }

  return trimmed.toUpperCase() === question.correctAnswer.trim().toUpperCase();
}

/**
 * Transformasi konsisten kemampuan θ ke rentang skor simulasi SNBT 200–800.
 * Menggunakan titik tengah 500 (θ = 0) dan simpangan 100 (θ = ±3 → 200 / 800),
 * lalu dikunci ketat dalam rentang [200, 800].
 */
export function thetaToScaledScore(theta: number): number {
  const raw = 500 + 100 * theta;
  const clamped = Math.max(200, Math.min(800, raw));
  return Math.round(clamped);
}

/**
 * Estimasi kemampuan laten θ dan Standard Error (SE) menggunakan metode
 * Bayesian Expected A Posteriori (EAP) dengan prior baku N(0, 1).
 *
 * Soal yang TIDAK dijawab diperlakukan sebagai respons salah (skor 0) dalam
 * perhitungan skor try out simulasi agar tidak mendorong strategi tebak/kosong
 * yang tidak realistis — namun jika tidak ada satu pun soal yang dijawab, θ
 * ditarik ke nilai batas bawah realistis (-3.0 -> skor 200).
 */
export function estimateThetaEap(
  items: QuestionItem[],
  answers: Record<number, string>
): { theta: number; seTheta: number } {
  if (items.length === 0) {
    return { theta: -3, seTheta: 1 };
  }

  const hasAnyAnswer = items.some((q) => (answers[q.number] ?? '').trim().length > 0);
  if (!hasAnyAnswer) {
    return { theta: -3.0, seTheta: 0.99 };
  }

  const step = (THETA_MAX - THETA_MIN) / (GRID_POINTS - 1);
  const thetas: number[] = [];
  const logPost: number[] = [];

  let maxLogPost = -Infinity;

  for (let i = 0; i < GRID_POINTS; i++) {
    const theta = THETA_MIN + i * step;
    thetas.push(theta);

    // Log prior normal baku N(0, 1) (konstanta normalisasi diabaikan)
    let lp = -0.5 * theta * theta;

    for (const item of items) {
      const p = irt3plProbability(theta, item.irt.a, item.irt.b, item.irt.c);
      const correct = isAnswerCorrect(item, answers[item.number]);
      const safeP = Math.max(1e-9, Math.min(1 - 1e-9, p));
      lp += correct ? Math.log(safeP) : Math.log(1 - safeP);
    }

    logPost.push(lp);
    if (lp > maxLogPost) maxLogPost = lp;
  }

  let weightSum = 0;
  let weightedTheta = 0;
  const weights: number[] = [];

  for (let i = 0; i < GRID_POINTS; i++) {
    const w = Math.exp(logPost[i] - maxLogPost);
    weights.push(w);
    weightSum += w;
    weightedTheta += thetas[i] * w;
  }

  const eapTheta = weightSum > 0 ? weightedTheta / weightSum : 0;

  let varSum = 0;
  for (let i = 0; i < GRID_POINTS; i++) {
    const diff = thetas[i] - eapTheta;
    varSum += weights[i] * diff * diff;
  }
  const seTheta = weightSum > 0 ? Math.sqrt(varSum / weightSum) : 1;

  // Pastikan batas ekstrem yang wajar bila seluruh benar / seluruh salah
  const allCorrect = items.every((q) => isAnswerCorrect(q, answers[q.number]));
  const allWrong = items.every((q) => !isAnswerCorrect(q, answers[q.number]));

  let finalTheta = eapTheta;
  if (allCorrect) {
    finalTheta = Math.max(eapTheta, 2.85);
  } else if (allWrong) {
    finalTheta = Math.min(eapTheta, -2.75);
  }

  finalTheta = Math.max(-3.0, Math.min(3.0, finalTheta));
  return {
    theta: Number(finalTheta.toFixed(3)),
    seTheta: Number(seTheta.toFixed(3)),
  };
}

function getScoreCategoryLabel(score: number): string {
  if (score >= 720) return 'Sangat Unggul (Level Kompetitif PTN Puncak)';
  if (score >= 640) return 'Unggul (Penalaran HOTS Kuat)';
  if (score >= 550) return 'Baik (Fondasi Solid, Siap Akselerasi)';
  if (score >= 450) return 'Menengah (Perlu Penguatan Strategi)';
  return 'Dasar (Fokus Konsep Inti & Akurasi)';
}

/**
 * Menghasilkan laporan evaluasi lengkap hasil Try Out berbasis simulasi IRT 3PL.
 */
export function evaluateTryOut(
  items: QuestionItem[],
  answers: Record<number, string>,
  timeUsedSeconds?: number
): IrtEvaluationResult {
  let correctCount = 0;
  let wrongCount = 0;
  let blankCount = 0;

  const topicMap = new Map<
    string,
    { total: number; correct: number; wrong: number; blank: number; diffSum: number }
  >();

  for (const item of items) {
    const raw = (answers[item.number] ?? '').trim();
    const bucket = topicMap.get(item.topic) ?? {
      total: 0,
      correct: 0,
      wrong: 0,
      blank: 0,
      diffSum: 0,
    };

    bucket.total += 1;
    bucket.diffSum += item.irt.b;

    if (!raw) {
      blankCount += 1;
      bucket.blank += 1;
    } else if (isAnswerCorrect(item, raw)) {
      correctCount += 1;
      bucket.correct += 1;
    } else {
      wrongCount += 1;
      bucket.wrong += 1;
    }

    topicMap.set(item.topic, bucket);
  }

  const { theta, seTheta } = estimateThetaEap(items, answers);
  const scaledScore = thetaToScaledScore(theta);
  const totalQuestions = items.length;
  const accuracyPercent =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  const topicBreakdown: TopicEvaluation[] = Array.from(topicMap.entries())
    .map(([topic, data]) => {
      const accuracy = Math.round((data.correct / data.total) * 100);
      const status: TopicEvaluation['status'] =
        accuracy >= 75 ? 'Kuat' : accuracy >= 50 ? 'Cukup' : 'Perlu Penguatan';
      return {
        topic,
        total: data.total,
        correct: data.correct,
        wrong: data.wrong,
        blank: data.blank,
        accuracy,
        avgDifficulty: Number((data.diffSum / data.total).toFixed(2)),
        status,
      };
    })
    .sort((a, b) => a.accuracy - b.accuracy);

  const strengths = topicBreakdown
    .filter((t) => t.accuracy >= 75)
    .map((t) => `${t.topic} (${t.accuracy}% tepat)`);

  const weaknesses = topicBreakdown
    .filter((t) => t.accuracy < 60)
    .map((t) => `${t.topic} (${t.correct}/${t.total} benar)`);

  const recommendations: string[] = [];

  if (blankCount >= 4) {
    recommendations.push(
      `Terdapat ${blankCount} soal belum terjawab. Biasakan manajemen waktu maksimal 75–90 detik per soal dan tandai soal yang perlu ditinjau agar tidak kehilangan poin mudah.`
    );
  }

  for (const w of topicBreakdown.slice(0, 2)) {
    if (w.accuracy < 75) {
      recommendations.push(
        `Prioritaskan latihan mendalam pada topik ${w.topic} (ketepatan ${w.accuracy}%). Buka kembali Pembahasan Formal dan bandingkan langkahnya dengan Pembahasan Kilat.`
      );
    }
  }

  const hardItems = items.filter((q) => q.irt.b >= 1.1);
  const hardCorrect = hardItems.filter((q) => isAnswerCorrect(q, answers[q.number])).length;
  if (hardItems.length > 0 && hardCorrect / hardItems.length < 0.5) {
    recommendations.push(
      `Pada soal kategori Sangat Tinggi (bobot kesulitan IRT ≥ 1,1), Anda benar ${hardCorrect} dari ${hardItems.length}. Latih analisis informasi tersirat, jebakan tanda negatif, dan kasus batas (seperti akar genap atau solusi ganda).`
    );
  }

  if (recommendations.length === 0) {
    recommendations.push(
      'Pertahankan konsistensi penalaran HOTS Anda! Uji kembali kemampuan dengan membatasi waktu pengerjaan dan hindari kesalahan hitung minor pada soal-soal bernilai bobot tinggi.'
    );
  }

  return {
    theta,
    seTheta,
    scaledScore,
    correctCount,
    wrongCount,
    blankCount,
    totalQuestions,
    accuracyPercent,
    topicBreakdown,
    strengths,
    weaknesses,
    recommendations,
    categoryLabel: getScoreCategoryLabel(scaledScore),
    timeUsedSeconds,
  };
}
