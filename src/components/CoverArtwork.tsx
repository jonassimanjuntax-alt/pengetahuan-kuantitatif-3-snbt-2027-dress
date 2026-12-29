import React from 'react';

/**
 * Ilustrasi vektor eksklusif bernuansa matematika, numerik, grafik fungsi,
 * geometri koordinat, matriks, dan statistika untuk halaman cover SNBT 2027.
 */
export const CoverArtwork: React.FC = () => {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      {/* Glow lembut latar belakang */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tr from-blue-600/20 via-cyan-400/15 to-indigo-500/20 blur-3xl"
      />

      <svg
        viewBox="0 0 540 500"
        role="img"
        aria-label="Ilustrasi matematika kuantitatif berupa kurva fungsi, grafik batang statistika, koordinat, dan matriks"
        className="relative z-10 h-auto w-full max-w-[520px] select-none drop-shadow-[0_24px_48px_rgba(6,182,212,0.18)]"
      >
        <defs>
          <linearGradient id="covGradLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
          <linearGradient id="covGradArea" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="covPanel" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10224f" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#091536" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Cincin orbit geometris halus */}
        <g className="cover-orbit-slow">
          <circle
            cx="270"
            cy="250"
            r="210"
            fill="none"
            stroke="#38bdf8"
            strokeOpacity="0.18"
            strokeWidth="1.2"
            strokeDasharray="6 10"
          />
          <circle cx="480" cy="250" r="4" fill="#22d3ee" />
          <circle cx="60" cy="250" r="3.2" fill="#818cf8" />
        </g>

        <g className="cover-orbit-reverse">
          <circle
            cx="270"
            cy="250"
            r="165"
            fill="none"
            stroke="#60a5fa"
            strokeOpacity="0.14"
            strokeWidth="1"
            strokeDasharray="2 8"
          />
        </g>

        {/* Panel Grafik Utama: Kurva Distribusi Normal / IRT & Parabola */}
        <g className="float-slow">
          <rect
            x="56"
            y="84"
            width="428"
            height="276"
            rx="22"
            fill="url(#covPanel)"
            stroke="#38bdf8"
            strokeOpacity="0.38"
            strokeWidth="1.5"
          />

          {/* Grid halus dalam panel */}
          {[126, 168, 210, 252, 294].map((gy) => (
            <line
              key={gy}
              x1="84"
              y1={gy}
              x2="456"
              y2={gy}
              stroke="#60a5fa"
              strokeOpacity="0.12"
              strokeWidth="1"
            />
          ))}
          {[120, 180, 240, 300, 360, 420].map((gx) => (
            <line
              key={gx}
              x1={gx}
              y1="108"
              x2={gx}
              y2="322"
              stroke="#60a5fa"
              strokeOpacity="0.1"
              strokeWidth="1"
            />
          ))}

          {/* Sumbu Koordinat */}
          <line x1="84" y1="312" x2="456" y2="312" stroke="#94a3b8" strokeOpacity="0.6" strokeWidth="1.5" />
          <line x1="102" y1="108" x2="102" y2="330" stroke="#94a3b8" strokeOpacity="0.6" strokeWidth="1.5" />

          {/* Batang Statistika */}
          {[
            { x: 128, h: 46, c: '#1d4ed8' },
            { x: 168, h: 88, c: '#2563eb' },
            { x: 208, h: 142, c: '#0284c7' },
            { x: 248, h: 178, c: '#06b6d4' },
            { x: 288, h: 152, c: '#0ea5e9' },
            { x: 328, h: 102, c: '#3b82f6' },
            { x: 368, h: 64, c: '#6366f1' },
            { x: 408, h: 38, c: '#8b5cf6' },
          ].map((bar) => (
            <rect
              key={bar.x}
              x={bar.x}
              y={312 - bar.h}
              width="24"
              height={bar.h}
              rx="6"
              fill={bar.c}
              fillOpacity="0.32"
              stroke={bar.c}
              strokeOpacity="0.55"
              strokeWidth="1"
            />
          ))}

          {/* Area di bawah kurva lonceng / fungsi */}
          <path
            d="M 102 310 C 155 304, 195 170, 260 152 C 325 170, 365 292, 444 308 L 444 312 L 102 312 Z"
            fill="url(#covGradArea)"
          />

          {/* Kurva distribusi & fungsi sigmoid IRT */}
          <path
            d="M 102 310 C 155 304, 195 170, 260 152 C 325 170, 365 292, 444 308"
            fill="none"
            stroke="url(#covGradLine)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Titik puncak θ */}
          <line
            x1="260"
            y1="152"
            x2="260"
            y2="312"
            stroke="#22d3ee"
            strokeOpacity="0.5"
            strokeDasharray="4 4"
            strokeWidth="1.4"
          />
          <circle cx="260" cy="152" r="6" fill="#22d3ee" stroke="#0b1838" strokeWidth="2.5" />
          <text
            x="260"
            y="138"
            textAnchor="middle"
            fill="#67e8f9"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="IBM Plex Mono, monospace"
          >
            IRT 200–800
          </text>

          {/* Label sumbu bawah */}
          <text x="140" y="336" fill="#94a3b8" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
            200
          </text>
          <text x="260" y="336" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            θ = 0 (500)
          </text>
          <text x="415" y="336" fill="#94a3b8" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
            800
          </text>

          {/* Simbol matematika header panel */}
          <text x="80" y="108" fill="#cbd5e1" fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            P(θ) = c + (1−c) / (1 + e⁻ᴰᵃ⁽ᶿ⁻ᵇ⁾)
          </text>
        </g>

        {/* Kartu Mengambang Kiri Bawah: Matriks */}
        <g className="float-slower">
          <rect
            x="26"
            y="366"
            width="160"
            height="100"
            rx="16"
            fill="#0d1e48"
            stroke="#22d3ee"
            strokeOpacity="0.45"
            strokeWidth="1.4"
          />
          <text x="46" y="391" fill="#67e8f9" fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            det(MN) = 110
          </text>
          <path d="M 54 406 L 46 406 L 46 450 L 54 450" fill="none" stroke="#e2e8f0" strokeWidth="1.8" />
          <path d="M 114 406 L 122 406 L 122 450 L 114 450" fill="none" stroke="#e2e8f0" strokeWidth="1.8" />
          <text x="65" y="424" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            2
          </text>
          <text x="98" y="424" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            −1
          </text>
          <text x="65" y="445" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            3
          </text>
          <text x="98" y="445" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            4
          </text>
          <text x="138" y="434" fill="#93c5fd" fontSize="13" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            MN
          </text>
        </g>

        {/* Kartu Mengambang Kanan Bawah: Geometri Segitiga & Jajar Genjang */}
        <g className="float-slow">
          <rect
            x="338"
            y="368"
            width="174"
            height="100"
            rx="16"
            fill="#0d1e48"
            stroke="#818cf8"
            strokeOpacity="0.48"
            strokeWidth="1.4"
          />
          <polygon
            points="368,438 404,388 476,388 440,438"
            fill="#38bdf8"
            fillOpacity="0.16"
            stroke="#38bdf8"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="404" y1="388" x2="440" y2="438" stroke="#c084fc" strokeWidth="1.6" strokeDasharray="3 3" />
          <line x1="440" y1="388" x2="440" y2="438" stroke="#22d3ee" strokeWidth="1.5" />
          <text x="366" y="456" fill="#cbd5e1" fontSize="10.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            ∠BCD · ΔBDE · 24+6√2
          </text>
        </g>

        {/* Aksen Rumus Kecil Kanan Atas */}
        <g className="float-slower">
          <rect
            x="348"
            y="16"
            width="162"
            height="54"
            rx="14"
            fill="#0f2354"
            stroke="#60a5fa"
            strokeOpacity="0.42"
            strokeWidth="1.2"
          />
          <text x="429" y="39" textAnchor="middle" fill="#e0f2fe" fontSize="13" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            f(x) = 2(x−3)²−8
          </text>
          <text x="429" y="58" textAnchor="middle" fill="#67e8f9" fontSize="10.5" fontWeight="500" fontFamily="Plus Jakarta Sans, sans-serif">
            20 Soal HOTS · 15 Slide
          </text>
        </g>
      </svg>
    </div>
  );
};
