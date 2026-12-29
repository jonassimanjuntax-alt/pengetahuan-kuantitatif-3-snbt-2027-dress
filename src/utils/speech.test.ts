import test from 'node:test';
import assert from 'node:assert/strict';
import { detectSpeechLanguage, sanitizeMathForSpeech } from './speech';

test('detectSpeechLanguage switches accurately between Indonesian and English', () => {
  assert.equal(
    detectSpeechLanguage('Diketahui persamaan garis yang melalui titik A dan sejajar sumbu x.'),
    'id-ID'
  );
  assert.equal(
    detectSpeechLanguage('Find the value of the function from the following equation with x given.'),
    'en-US'
  );
});

test('sanitizeMathForSpeech removes raw LaTeX commands and produces natural phrasing', () => {
  const sample =
    'Jika $M = \\begin{pmatrix} 2 & -1 \\\\ 3 & 4 \\end{pmatrix}$, hitung $\\det(MN)$, $\\frac{b - a}{6}$, $\\sqrt[3]{2p + 7}$, dan $\\angle BCD = 110^\\circ$.';
  const spoken = sanitizeMathForSpeech(sample, 'id-ID');

  assert.ok(!spoken.includes('\\begin'));
  assert.ok(!spoken.includes('\\frac'));
  assert.ok(!spoken.includes('\\sqrt'));
  assert.ok(!spoken.includes('\\angle'));
  assert.ok(!spoken.includes('\\det'));
  assert.ok(!spoken.includes('\\circ'));
  assert.ok(spoken.includes('matriks'));
  assert.ok(spoken.includes('determinan'));
  assert.ok(spoken.includes('derajat'));
  assert.ok(spoken.includes('akar pangkat 3'));
});
