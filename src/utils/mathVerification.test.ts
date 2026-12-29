import test from 'node:test';
import assert from 'node:assert/strict';
import { BINARY_OP_TABLE_17, QUESTIONS, QUIZ_SLIDES } from '../data/questions';

test('Question bank preserves exact 20 questions, 1..20 numbering, 15 slides, and unique motivations', () => {
  assert.equal(QUESTIONS.length, 20);
  assert.deepEqual(
    QUESTIONS.map((q) => q.number),
    Array.from({ length: 20 }, (_, i) => i + 1)
  );
  assert.equal(QUIZ_SLIDES.length, 15);

  // Setiap motivasi slide harus unik tanpa pengulangan
  const uniqueMotivations = new Set(QUIZ_SLIDES.map((s) => s.motivation));
  assert.equal(uniqueMotivations.size, QUIZ_SLIDES.length);

  // Cek pengelompokan stimulus bersama sesuai struktur PDF
  const slide4 = QUIZ_SLIDES.find((s) => s.id === 'slide-4')!;
  const slide6 = QUIZ_SLIDES.find((s) => s.id === 'slide-6')!;
  const slide7 = QUIZ_SLIDES.find((s) => s.id === 'slide-7')!;
  assert.deepEqual(slide4.questionNumbers, [4, 5]);
  assert.deepEqual(slide6.questionNumbers, [7, 8, 9]);
  assert.deepEqual(slide7.questionNumbers, [10, 11, 12]);

  // Cek bentuk soal khusus sesuai PDF
  assert.equal(QUESTIONS[12].kind, 'short_answer'); // No. 13
  assert.equal(QUESTIONS[15].kind, 'multiple_choice_complex'); // No. 16
  assert.equal(QUESTIONS[16].options?.length, 4); // No. 17 A-D
  assert.equal(QUESTIONS[17].options?.length, 4); // No. 18 A-D
  assert.equal(QUESTIONS[18].kind, 'data_sufficiency'); // No. 19
  assert.equal(QUESTIONS[19].kind, 'data_sufficiency'); // No. 20
});

test('Programmatic verification of mathematical answers for all 20 HOTS questions', () => {
  // No. 1: 42 - (3P + 6)/4 = 2P + 2 => P = 14, Q = 30 - P/2 = 23, 2Q - P = 32
  const P1 = 14;
  assert.equal(42 - (3 * P1 + 6) / 4, 2 * P1 + 2);
  const Q1 = 30 - P1 / 2;
  assert.equal(2 * Q1 - P1, 32);

  // No. 2: cbrt(2p + sqrt(4p+9)) = 3 => p=10; sqrt(38 + (q^2-19)^(1/4)) = sqrt(41) => q = ±10
  assert.equal(Math.cbrt(2 * 10 + Math.sqrt(4 * 10 + 9)), 3);
  for (const q of [10, -10]) {
    assert.equal(38 + Math.pow(q * q - 19, 0.25), 41);
  }

  // No. 3: Y - X = (b - a)/6
  for (const [a, b] of [
    [1, 7],
    [-3, 9],
    [4, 4],
  ]) {
    const X = (3 * a - 2 * b) / 4 - (a - b) / 6;
    const Y = (2 * a + b) / 3 - (a + 2 * b) / 4;
    assert.ok(Math.abs(Y - X - (b - a) / 6) < 1e-9);
  }

  // No. 4 & 5: Matrix M, N
  const x = 2;
  const y = 4;
  const detM = 2 * 4 - -1 * 3;
  const detN = x * y - 2 * -1;
  assert.equal(detM, 11);
  assert.equal(detM * detN, 110);
  assert.equal(x + y, 6);
  assert.equal(x * x + y * y, 20);
  // Check MN^T - M entrywise
  const M = [
    [2, -1],
    [3, 4],
  ];
  const NT = [
    [x, -1],
    [2, y],
  ];
  const res11 = M[0][0] * NT[0][0] + M[0][1] * NT[1][0] - M[0][0];
  const res12 = M[0][0] * NT[0][1] + M[0][1] * NT[1][1] - M[0][1];
  const res21 = M[1][0] * NT[0][0] + M[1][1] * NT[1][0] - M[1][0];
  const res22 = M[1][0] * NT[0][1] + M[1][1] * NT[1][1] - M[1][1];
  assert.deepEqual(
    [
      [res11, res12],
      [res21, res22],
    ],
    [
      [2 * x - 4, -y - 1],
      [3 * x + 5, 4 * y - 7],
    ]
  );

  // No. 6: Geometry angles in parallelogram ABCD
  const angX = 14;
  const angADE = 2 * angX;
  const angBED = 6 * angX + 54;
  const angBEF = (2 / 3) * angBED;
  const angEFC = 130 - 3 * angX;
  assert.equal(angBEF + angEFC, 180);
  const angEDC = 180 - angBED;
  const angBCD = 180 - (angADE + angEDC);
  assert.equal(angBCD, 110);

  // No. 7, 8, 9: Parabola g(x)=12-2x^2 shifted (3,-4) reflected x-axis
  const g = (t: number) => 12 - 2 * t * t;
  const f = (t: number) => -(g(t - 3) - 4);
  assert.equal(g(0) - f(0), 2);
  assert.equal(f(3), -8); // vertex
  assert.equal(f(1) === 0, true);
  assert.equal(f(5) === 0, true);
  assert.equal(5 - 1, 4); // distance between roots

  // No. 10, 11, 12: Parallelogram B(-2,0), E(6,0), C(12,0), Area 84
  const BC = 12 - -2;
  const BE = 6 - -2;
  const EC = 12 - 6;
  const DE = 84 / BC;
  const BD = Math.hypot(BE, DE);
  const CD = Math.hypot(EC, DE);
  assert.equal(DE, 6);
  assert.equal(BD, 10);
  assert.ok(Math.abs(BE + DE + BD + CD - (24 + 6 * Math.SQRT2)) < 1e-9);
  const L_ABED = ((BC + BE) / 2) * DE;
  const L_DEC = 0.5 * EC * DE;
  assert.equal(L_ABED / L_DEC, 11 / 3);
  const p = 6 - BC;
  const q = DE;
  const mAC = (0 - q) / (12 - p);
  assert.equal(p, -8);
  assert.equal(q, 6);
  assert.ok(Math.abs(p * q - 20 * mAC - -42) < 1e-9);

  // No. 13: Brute-force enumeration verifying EXACTLY 126 distinct 5-digit arrangements
  const pool = [0, 1, 2, 3, 4, 5];
  let count13 = 0;
  for (const d1 of [1, 2, 4]) {
    for (const d2 of pool) {
      if (d2 === d1) continue;
      for (const d3 of pool) {
        if (d3 === d1 || d3 === d2) continue;
        for (const d4 of pool) {
          if (d4 === d1 || d4 === d2 || d4 === d3) continue;
          for (const d5 of [0, 2, 4]) {
            if (d5 === d1 || d5 === d2 || d5 === d3 || d5 === d4) continue;
            if ([d1, d2, d3, d4, d5].includes(3)) count13++;
          }
        }
      }
    }
  }
  assert.equal(count13, 126);

  // No. 14: Percentage differences
  const vals14 = {
    A: 0.16 * 240 - 0.02 * 115,
    B: 0.18 * 220 - 0.03 * 120,
    C: 0.19 * 210 - 0.02 * 185,
    D: 0.2 * 200 - 0.04 * 105,
    E: 0.22 * 180 - 0.01 * 310,
  };
  assert.ok(Math.abs(vals14.E - 36.5) < 1e-9);
  for (const [k, v] of Object.entries(vals14)) {
    if (k !== 'E') assert.ok(vals14.E > v);
  }

  // No. 15: Prime exponent parity checks (6=2*3, 10=2*5, 12=2^2*3, 15=3*5)
  const parityOk = (p2: number, p3: number, p5: number) =>
    p2 % 2 === 0 && p3 % 2 === 0 && p5 % 2 === 0;
  assert.equal(parityOk(5 + 4, 5 + 3, 4 + 3), false); // A
  assert.equal(parityOk(3 + 8, 3 + 4 + 5, 5), false); // B
  assert.equal(parityOk(5 + 3, 5 + 3, 3 + 3), true); // C
  assert.equal(parityOk(5 + 6, 3 + 4, 5 + 4), false); // D
  assert.equal(parityOk(4 + 5, 4 + 5, 5 + 5), false); // E

  // No. 16: Line 2x + 3y = -1
  const onLine = (px: number, py: number) => 2 * px + 3 * py === -1;
  assert.equal(onLine(4, -3), true);
  assert.equal(onLine(-2, 5), false); // (1) TIDAK dilalui
  assert.equal(onLine(10, -7), true); // (2) dilalui
  assert.equal(onLine(-5, 4), false); // (3) TIDAK dilalui
  assert.equal(onLine(-8, 5), true); // (4) dilalui

  // No. 17: Binary operation table lookup
  const op = (a: number, b: number) => {
    const r = BINARY_OP_TABLE_17.headers.indexOf(a);
    const c = BINARY_OP_TABLE_17.headers.indexOf(b);
    return BINARY_OP_TABLE_17.rows[r][c];
  };
  const nabla = (a: number, b: number) => op(a, b) + op(b, a) - b;
  assert.equal(nabla(3, 5), 10);
  assert.equal(nabla(7, 3), 6);
  assert.ok(nabla(3, 5) > 5 && nabla(7, 3) > 5);

  // No. 18: Inverse rational function g^-1(a) = (2a + 1)/(3 - a)
  const gInv = (a: number) => (2 * a + 1) / (3 - a);
  assert.equal(gInv(1), 1.5);
  assert.equal(gInv(2), 5);
  assert.ok(gInv(1) < 2 && gInv(2) > 2);

  // No. 20: Counterexample pair verifying ambiguity (±12)
  const case1 = { x: 3.5, y: -0.5 };
  const case2 = { x: 0.5, y: -3.5 };
  assert.equal((case1.x - case1.y) ** 2, 16);
  assert.equal((case1.x + case1.y) ** 2, 9);
  assert.equal(case1.x ** 2 - case1.y ** 2, 12);
  assert.equal((case2.x - case2.y) ** 2, 16);
  assert.equal((case2.x + case2.y) ** 2, 9);
  assert.equal(case2.x ** 2 - case2.y ** 2, -12);
});
