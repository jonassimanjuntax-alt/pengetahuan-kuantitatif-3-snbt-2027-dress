import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../data/questions';
import {
  estimateThetaEap,
  evaluateTryOut,
  irt3plProbability,
  isAnswerCorrect,
  thetaToScaledScore,
} from './irt';

test('irt3plProbability respects lower asymptote c and upper bound 1', () => {
  const pLow = irt3plProbability(-6, 1.2, 0.5, 0.2);
  const pHigh = irt3plProbability(6, 1.2, 0.5, 0.2);
  const pMid = irt3plProbability(0.5, 1.2, 0.5, 0.2);

  assert.ok(pLow >= 0.2 && pLow < 0.21);
  assert.ok(pHigh > 0.99 && pHigh <= 1);
  assert.ok(Math.abs(pMid - 0.6) < 0.001);
});

test('thetaToScaledScore strictly clamps scores to [200, 800]', () => {
  assert.equal(thetaToScaledScore(-5), 200);
  assert.equal(thetaToScaledScore(-3), 200);
  assert.equal(thetaToScaledScore(0), 500);
  assert.equal(thetaToScaledScore(3), 800);
  assert.equal(thetaToScaledScore(5), 800);
});

test('isAnswerCorrect handles multiple choice and short answer cleanly', () => {
  const q1 = QUESTIONS.find((q) => q.number === 1)!;
  const q13 = QUESTIONS.find((q) => q.number === 13)!;

  assert.equal(isAnswerCorrect(q1, 'D'), true);
  assert.equal(isAnswerCorrect(q1, 'd'), true);
  assert.equal(isAnswerCorrect(q1, 'A'), false);
  assert.equal(isAnswerCorrect(q1, ''), false);

  assert.equal(isAnswerCorrect(q13, '126'), true);
  assert.equal(isAnswerCorrect(q13, ' 126 '), true);
  assert.equal(isAnswerCorrect(q13, '127'), false);
  assert.equal(isAnswerCorrect(q13, 'abc'), false);
});

test('IRT EAP scores all-blank and all-wrong low, all-correct near 800, and rewards harder items', () => {
  const blankEval = evaluateTryOut(QUESTIONS, {});
  assert.equal(blankEval.scaledScore, 200);
  assert.equal(blankEval.blankCount, 20);
  assert.equal(blankEval.correctCount, 0);

  const allCorrectAnswers: Record<number, string> = {};
  for (const q of QUESTIONS) allCorrectAnswers[q.number] = q.correctAnswer;
  const perfectEval = evaluateTryOut(QUESTIONS, allCorrectAnswers);
  assert.ok(perfectEval.scaledScore >= 780 && perfectEval.scaledScore <= 800);
  assert.equal(perfectEval.correctCount, 20);
  assert.equal(perfectEval.wrongCount, 0);

  // Properti monotonik 3PL: menambah satu jawaban benar selalu menaikkan θ
  const someCorrect: Record<number, string> = {};
  for (const q of QUESTIONS.slice(0, 10)) someCorrect[q.number] = q.correctAnswer;
  const moreCorrect: Record<number, string> = { ...someCorrect };
  moreCorrect[13] = QUESTIONS[12].correctAnswer; // Tambah No. 13 (a tinggi, c=0)
  const someEst = estimateThetaEap(QUESTIONS, someCorrect);
  const moreEst = estimateThetaEap(QUESTIONS, moreCorrect);
  assert.ok(
    moreEst.theta > someEst.theta,
    `Expected more correct θ (${moreEst.theta}) > fewer correct θ (${someEst.theta})`
  );

  // Dalam model 2PL (c = 0), butir berdaya pembeda tinggi memberi kenaikan θ lebih besar
  const twoPlItems = QUESTIONS.map((q) => ({ ...q, irt: { ...q.irt, c: 0 } }));
  const sortedByA = [...twoPlItems].sort((a, b) => a.irt.a - b.irt.a);
  const lowAOnly: Record<number, string> = {};
  const highAOnly: Record<number, string> = {};
  for (const q of sortedByA.slice(0, 5)) lowAOnly[q.number] = q.correctAnswer;
  for (const q of sortedByA.slice(-5)) highAOnly[q.number] = q.correctAnswer;
  assert.ok(
    estimateThetaEap(twoPlItems, highAOnly).theta >
      estimateThetaEap(twoPlItems, lowAOnly).theta
  );
});
