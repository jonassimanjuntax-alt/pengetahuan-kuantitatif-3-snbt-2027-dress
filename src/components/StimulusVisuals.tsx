import React from 'react';
import type { BinaryOpTableData, PQTableData, StimulusVisualType } from '../types/quiz';
import { MathText } from './MathText';

interface VisualProps {
  type: StimulusVisualType;
  binaryTable?: BinaryOpTableData;
}

/**
 * Gambar Geometri No. 6 — Jajar Genjang ABCD dengan titik E pada BA dan F pada CD.
 * Dibangun dengan koordinat Euclidean EXACT agar proporsi sudut 100% akurat:
 *   ∠ADC = 70°, ∠BCD = 110°, ∠ADE = 28°, ∠EDC = 42°, ∠BED = 138°,
 *   ∠BEF = 92°, ∠FED = 46°, ∠EFC = 88°.
 * Tidak ada label hasil akhir di gambar (zero answer spoiler).
 */
const GeometryNo6Diagram: React.FC = () => {
  // Sistem koordinat dunia: C=(0,0), D=(10,0), h=5
  // A=(8.18,5), B=(-1.82,5), E=(4.45,5), F=(4.62,0)
  const mapX = (x: number) => 110 + x * 31;
  const mapY = (y: number) => 240 - y * 34;

  const B = { x: mapX(-1.82), y: mapY(5) };
  const A = { x: mapX(8.18), y: mapY(5) };
  const C = { x: mapX(0), y: mapY(0) };
  const D = { x: mapX(10), y: mapY(0) };
  const E = { x: mapX(4.45), y: mapY(5) };
  const F = { x: mapX(4.62), y: mapY(0) };

  // Helper busur sudut presisi (dalam koordinat layar SVG)
  const arcPath = (
    cx: number,
    cy: number,
    r: number,
    p1: { x: number; y: number },
    p2: { x: number; y: number }
  ) => {
    const a1 = Math.atan2(p1.y - cy, p1.x - cx);
    const a2 = Math.atan2(p2.y - cy, p2.x - cx);
    let diff = a2 - a1;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    while (diff < -Math.PI) diff += 2 * Math.PI;
    const sweep = diff >= 0 ? 1 : 0;
    const sx = cx + r * Math.cos(a1);
    const sy = cy + r * Math.sin(a1);
    const ex = cx + r * Math.cos(a2);
    const ey = cy + r * Math.sin(a2);
    return `M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
  };

  return (
    <figure className="w-full rounded-xl border border-slate-200 bg-gradient-to-b from-slate-50/90 to-white p-4">
      <svg
        viewBox="0 0 500 295"
        role="img"
        aria-label="Diagram jajar genjang ABCD dengan titik E pada sisi BA dan titik F pada sisi CD"
        className="w-full max-w-[540px] mx-auto h-auto select-none"
      >
        <defs>
          <linearGradient id="paraFill6" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#eff6ff" />
            <stop offset="100%" stopColor="#ecfeff" />
          </linearGradient>
        </defs>

        {/* Jajar genjang */}
        <polygon
          points={`${B.x},${B.y} ${A.x},${A.y} ${D.x},${D.y} ${C.x},${C.y}`}
          fill="url(#paraFill6)"
          stroke="#0f172a"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* Tanda panah sejajar pada BA dan CD */}
        <path
          d={`M ${(B.x + E.x) / 2 - 5} ${B.y - 5} L ${(B.x + E.x) / 2 + 4} ${B.y} L ${(B.x + E.x) / 2 - 5} ${B.y + 5}`}
          fill="none"
          stroke="#2563eb"
          strokeWidth="2"
        />
        <path
          d={`M ${(C.x + F.x) / 2 - 5} ${C.y - 5} L ${(C.x + F.x) / 2 + 4} ${C.y} L ${(C.x + F.x) / 2 - 5} ${C.y + 5}`}
          fill="none"
          stroke="#2563eb"
          strokeWidth="2"
        />

        {/* Garis DE dan EF */}
        <line x1={E.x} y1={E.y} x2={D.x} y2={D.y} stroke="#1d4ed8" strokeWidth="2.2" />
        <line x1={E.x} y1={E.y} x2={F.x} y2={F.y} stroke="#0891b2" strokeWidth="2.2" />

        {/* Busur sudut ∠ADE = 2x */}
        <path d={arcPath(D.x, D.y, 44, A, E)} fill="none" stroke="#1d4ed8" strokeWidth="2" />
        <text
          x={D.x - 42}
          y={D.y - 54}
          fill="#1d4ed8"
          stroke="#f8fafc"
          strokeWidth="4"
          paintOrder="stroke"
          fontSize="13.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          2x
        </text>

        {/* Busur sudut ∠BED = 6x + 54° (dipisah 2:1 oleh EF) */}
        <path d={arcPath(E.x, E.y, 26, B, F)} fill="none" stroke="#0891b2" strokeWidth="2" />
        <path d={arcPath(E.x, E.y, 33, F, D)} fill="none" stroke="#7c3aed" strokeWidth="2" />
        <text
          x={E.x - 62}
          y={E.y + 34}
          fill="#0e7490"
          stroke="#eff6ff"
          strokeWidth="4"
          paintOrder="stroke"
          fontSize="11.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          2 bagian
        </text>
        <text
          x={E.x + 8}
          y={E.y + 56}
          fill="#6d28d9"
          stroke="#eff6ff"
          strokeWidth="4"
          paintOrder="stroke"
          fontSize="11.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          1 bagian
        </text>

        {/* Busur sudut ∠EFC = 130° - 3x */}
        <path d={arcPath(F.x, F.y, 32, C, E)} fill="none" stroke="#0891b2" strokeWidth="2" />
        <text
          x={F.x - 98}
          y={F.y - 20}
          fill="#0e7490"
          stroke="#eff6ff"
          strokeWidth="4"
          paintOrder="stroke"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          130° − 3x
        </text>

        {/* Busur tanya ∠BCD = ? */}
        <path d={arcPath(C.x, C.y, 30, D, B)} fill="none" stroke="#db2777" strokeWidth="2.2" strokeDasharray="4 3" />
        <text
          x={C.x + 18}
          y={C.y - 34}
          fill="#be185d"
          stroke="#eff6ff"
          strokeWidth="4"
          paintOrder="stroke"
          fontSize="14"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          ?
        </text>

        {/* Titik simpul */}
        {[
          { p: B, label: 'B', dx: -16, dy: -8 },
          { p: E, label: 'E', dx: -4, dy: -14 },
          { p: A, label: 'A', dx: 10, dy: -8 },
          { p: C, label: 'C', dx: -18, dy: 20 },
          { p: F, label: 'F', dx: -5, dy: 22 },
          { p: D, label: 'D', dx: 10, dy: 20 },
        ].map(({ p, label, dx, dy }) => (
          <g key={label}>
            <circle cx={p.x} cy={p.y} r="4.5" fill="#0f172a" stroke="#ffffff" strokeWidth="1.5" />
            <text
              x={p.x + dx}
              y={p.y + dy}
              fill="#0b1736"
              fontSize="16"
              fontWeight="800"
              fontFamily="Outfit, sans-serif"
            >
              {label}
            </text>
          </g>
        ))}

        {/* Keterangan kecil tanpa membocorkan jawaban */}
        <text
          x="250"
          y="282"
          textAnchor="middle"
          fill="#475569"
          fontSize="12"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          ∠BED = 6x + 54° · BA ∥ CD · Gambar tidak selalu sesuai skala pembesaran cetak
        </text>
      </svg>
    </figure>
  );
};

/**
 * Gambar Geometri Kelompok C (No. 10–12) — Jajar Genjang ABCD pada bidang Kartesius
 * Koordinat eksak: A(-8, 6), D(6, 6), B(-2, 0), E(6, 0), C(12, 0).
 * Tinggi DE tegak lurus BC, luas total 84 satuan luas.
 */
const GeometryGroupCDiagram: React.FC = () => {
  const mapX = (x: number) => 228 + x * 19.5;
  const mapY = (y: number) => 220 - y * 24;

  const A = { x: mapX(-8), y: mapY(6) };
  const D = { x: mapX(6), y: mapY(6) };
  const B = { x: mapX(-2), y: mapY(0) };
  const E = { x: mapX(6), y: mapY(0) };
  const C = { x: mapX(12), y: mapY(0) };
  const originX = mapX(0);
  const originY = mapY(0);

  return (
    <figure className="w-full rounded-xl border border-slate-200 bg-gradient-to-b from-slate-50/90 to-white p-4">
      <svg
        viewBox="0 0 540 278"
        role="img"
        aria-label="Jajar genjang ABCD pada bidang Kartesius dengan B(-2,0), E(6,0), C(12,0), dan DE tegak lurus BC"
        className="w-full max-w-[580px] mx-auto h-auto select-none"
      >
        <defs>
          <linearGradient id="paraFillC" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#cffafe" stopOpacity="0.65" />
          </linearGradient>
        </defs>

        {/* Grid koordinat tipis */}
        {[-10, -8, -6, -4, -2, 2, 4, 6, 8, 10, 12, 14].map((gx) => (
          <line
            key={`gx-${gx}`}
            x1={mapX(gx)}
            y1={28}
            x2={mapX(gx)}
            y2={244}
            stroke="#e2e8f0"
            strokeWidth="1"
          />
        ))}
        {[2, 4, 6].map((gy) => (
          <line
            key={`gy-${gy}`}
            x1={32}
            y1={mapY(gy)}
            x2={508}
            y2={mapY(gy)}
            stroke="#e2e8f0"
            strokeWidth="1"
          />
        ))}

        {/* Sumbu-x dan sumbu-y */}
        <line x1={28} y1={originY} x2={514} y2={originY} stroke="#64748b" strokeWidth="1.6" />
        <polygon points={`514,${originY} 505,${originY - 4} 505,${originY + 4}`} fill="#64748b" />
        <text x="518" y={originY + 5} fill="#475569" fontSize="12" fontWeight="700" fontStyle="italic">
          x
        </text>

        <line x1={originX} y1={246} x2={originX} y2={24} stroke="#64748b" strokeWidth="1.6" />
        <polygon points={`${originX},24 ${originX - 4},33 ${originX + 4},33`} fill="#64748b" />
        <text x={originX + 8} y="32" fill="#475569" fontSize="12" fontWeight="700" fontStyle="italic">
          y
        </text>
        <text x={originX - 13} y={originY + 16} fill="#64748b" fontSize="11" fontWeight="600">
          O
        </text>

        {/* Area trapesium ABED (nuansa lembut) */}
        <polygon
          points={`${A.x},${A.y} ${D.x},${D.y} ${E.x},${E.y} ${B.x},${B.y}`}
          fill="url(#paraFillC)"
        />
        {/* Area segitiga DEC */}
        <polygon
          points={`${D.x},${D.y} ${C.x},${C.y} ${E.x},${E.y}`}
          fill="#ede9fe"
          fillOpacity="0.65"
        />

        {/* Sisi jajar genjang ABCD */}
        <polygon
          points={`${A.x},${A.y} ${D.x},${D.y} ${C.x},${C.y} ${B.x},${B.y}`}
          fill="none"
          stroke="#0f172a"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* Garis tinggi DE tegak lurus BC */}
        <line
          x1={D.x}
          y1={D.y}
          x2={E.x}
          y2={E.y}
          stroke="#1d4ed8"
          strokeWidth="2.2"
          strokeDasharray="6 4"
        />
        {/* Simbol siku-siku di E */}
        <path
          d={`M ${E.x + 12} ${E.y} L ${E.x + 12} ${E.y - 12} L ${E.x} ${E.y - 12}`}
          fill="none"
          stroke="#1d4ed8"
          strokeWidth="2"
        />

        {/* Label Luas di tengah jajar genjang */}
        <text
          x={mapX(-0.8)}
          y={mapY(3.15)}
          textAnchor="middle"
          fill="#1e3a8a"
          fontSize="13"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Luas ABCD = 84
        </text>

        {/* Titik dan label koordinat */}
        {[
          { p: A, label: 'A(p, q)', dx: -16, dy: -12, anchor: 'middle' as const },
          { p: D, label: 'D', dx: 0, dy: -12, anchor: 'middle' as const },
          { p: B, label: 'B(−2, 0)', dx: -10, dy: 24, anchor: 'middle' as const },
          { p: E, label: 'E(6, 0)', dx: 0, dy: 24, anchor: 'middle' as const },
          { p: C, label: 'C(12, 0)', dx: 12, dy: 24, anchor: 'middle' as const },
        ].map(({ p, label, dx, dy, anchor }) => (
          <g key={label}>
            <circle cx={p.x} cy={p.y} r="4.5" fill="#0f172a" stroke="#ffffff" strokeWidth="1.6" />
            <text
              x={p.x + dx}
              y={p.y + dy}
              textAnchor={anchor}
              fill="#0b1736"
              fontSize="13.5"
              fontWeight="700"
              fontFamily="Outfit, sans-serif"
            >
              {label}
            </text>
          </g>
        ))}

        {/* Keterangan kecil */}
        <text
          x="270"
          y="268"
          textAnchor="middle"
          fill="#475569"
          fontSize="11.5"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          DE ⊥ BC · AD sejajar sumbu-x · Sisi sejajar dan berhadapan sama panjang
        </text>
      </svg>
    </figure>
  );
};

/**
 * Tabel Operasi Biner 6×6 untuk Soal No. 17.
 */
export const BinaryOpTable: React.FC<{ data: BinaryOpTableData }> = ({ data }) => {
  return (
    <div className="w-full overflow-x-auto py-1">
      <table
        aria-label="Tabel operasi biner bintang bundar"
        className="mx-auto border-collapse overflow-hidden rounded-xl border border-slate-300 bg-white text-center shadow-xs"
      >
        <thead>
          <tr>
            <th
              scope="col"
              className="h-11 w-14 border border-slate-300 bg-[#0b1838] text-base font-bold text-cyan-300 font-mono-tabular"
            >
              {data.symbol}
            </th>
            {data.headers.map((col) => (
              <th
                key={`col-${col}`}
                scope="col"
                className="h-11 w-14 border border-slate-300 bg-[#132552] text-base font-bold text-white font-mono-tabular"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.headers.map((rowVal, rIdx) => (
            <tr key={`row-${rowVal}`} className="transition-colors hover:bg-blue-50/50">
              <th
                scope="row"
                className="h-11 w-14 border border-slate-300 bg-slate-100 text-base font-bold text-[#0b1838] font-mono-tabular"
              >
                {rowVal}
              </th>
              {data.rows[rIdx].map((cell, cIdx) => (
                <td
                  key={`cell-${rIdx}-${cIdx}`}
                  className="h-11 w-14 border border-slate-200 text-base font-semibold text-slate-800 font-mono-tabular"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-center text-xs text-slate-500">
        Cara baca: baris menunjukkan elemen pertama (<span className="italic">a</span>), kolom
        menunjukkan elemen kedua (<span className="italic">b</span>).
      </p>
    </div>
  );
};

/**
 * Tabel perbandingan kuantitas P dan Q sesuai format SNBT untuk No. 17 dan No. 18.
 */
export const PQComparisonTable: React.FC<{ data: PQTableData }> = ({ data }) => {
  return (
    <div className="my-4 w-full overflow-x-auto">
      <table
        aria-label="Tabel perbandingan kuantitas P dan Q"
        className="w-full max-w-[460px] border-collapse overflow-hidden rounded-xl border border-blue-200 bg-white text-center shadow-xs"
      >
        <thead>
          <tr>
            <th
              scope="col"
              className="w-1/2 border border-blue-200 bg-gradient-to-r from-[#0b1838] to-[#1e3a8a] px-4 py-2.5 text-sm font-bold tracking-wide text-white"
            >
              P
            </th>
            <th
              scope="col"
              className="w-1/2 border border-blue-200 bg-gradient-to-r from-[#0e7490] to-[#0284c7] px-4 py-2.5 text-sm font-bold tracking-wide text-white"
            >
              Q
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-blue-200 bg-blue-50/40 px-4 py-3.5 text-base font-semibold text-[#0b1736]">
              <MathText text={data.pContent} />
            </td>
            <td className="border border-blue-200 bg-cyan-50/40 px-4 py-3.5 text-base font-semibold text-[#0b1736]">
              <MathText text={data.qContent} />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export const StimulusVisual: React.FC<VisualProps> = ({ type, binaryTable }) => {
  if (type === 'geometry_no6') return <GeometryNo6Diagram />;
  if (type === 'geometry_group_c') return <GeometryGroupCDiagram />;
  if (type === 'binary_op_table' && binaryTable) return <BinaryOpTable data={binaryTable} />;
  return null;
};
