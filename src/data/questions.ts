import type { BinaryOpTableData, QuestionItem, QuizSlide } from '../types/quiz';
import { SLIDE_MOTIVATIONS } from './motivations';

/**
 * Tabel operasi biner ⊗ pada himpunan {2, 3, 5, 7, 9} untuk Soal No. 17.
 * Disimpan terpisah agar dapat dipakai komponen tabel sekaligus diverifikasi oleh unit test.
 */
export const BINARY_OP_TABLE_17: BinaryOpTableData = {
  symbol: '⊗',
  headers: [2, 3, 5, 7, 9],
  rows: [
    [5, 7, 4, 9, 6],   // a = 2
    [8, 2, 6, 5, 11],  // a = 3
    [3, 9, 10, 4, 7],  // a = 5
    [6, 4, 8, 12, 9],  // a = 7
    [10, 5, 2, 6, 8],  // a = 9
  ],
};

/**
 * Struktur 15 slide yang mempertahankan 100% urutan, jumlah (20 soal), bentuk soal,
 * dan pengelompokan stimulus bersama dari dokumen PDF sumber.
 */
export const QUIZ_SLIDES: QuizSlide[] = [
  {
    id: 'slide-1',
    index: 0,
    title: 'Prioritas Operasi & Persamaan Aljabar',
    rangeLabel: 'No. 1',
    questionNumbers: [1],
    isSharedGroup: false,
    motivation: SLIDE_MOTIVATIONS[0],
  },
  {
    id: 'slide-2',
    index: 1,
    title: 'Perbandingan Kuantitas & Bentuk Akar',
    rangeLabel: 'No. 2',
    questionNumbers: [2],
    isSharedGroup: false,
    motivation: SLIDE_MOTIVATIONS[1],
  },
  {
    id: 'slide-3',
    index: 2,
    title: 'Operasi Pecahan Aljabar Multilangkah',
    rangeLabel: 'No. 3',
    questionNumbers: [3],
    isSharedGroup: false,
    motivation: SLIDE_MOTIVATIONS[2],
  },
  {
    id: 'slide-4',
    index: 3,
    title: 'Kelompok Stimulus Matriks 2×2',
    rangeLabel: 'No. 4–5',
    questionNumbers: [4, 5],
    isSharedGroup: true,
    stimulus: {
      id: 'stim-matrix-a',
      label: 'Stimulus Bersama · Soal No. 4 dan 5',
      text: 'Diberikan dua matriks berordo $2 \\times 2$ dengan elemen $x, y \\in \\mathbb{R}$ sebagai berikut:\n$$M = \\begin{pmatrix} 2 & -1 \\\\ 3 & 4 \\end{pmatrix} \\quad \\text{dan} \\quad N = \\begin{pmatrix} x & 2 \\\\ -1 & y \\end{pmatrix}$$',
      visual: 'matrix_group_a',
    },
    motivation: SLIDE_MOTIVATIONS[3],
  },
  {
    id: 'slide-5',
    index: 4,
    title: 'Geometri Sudut pada Jajar Genjang',
    rangeLabel: 'No. 6',
    questionNumbers: [6],
    isSharedGroup: false,
    motivation: SLIDE_MOTIVATIONS[4],
  },
  {
    id: 'slide-6',
    index: 5,
    title: 'Kelompok Stimulus Transformasi Kurva Kuadrat',
    rangeLabel: 'No. 7–9',
    questionNumbers: [7, 8, 9],
    isSharedGroup: true,
    stimulus: {
      id: 'stim-parabola-b',
      label: 'Stimulus Bersama · Soal No. 7, 8, dan 9',
      text: 'Diketahui kurva $y = g(x) = 12 - 2x^2$. Kurva $y = f(x)$ diperoleh dengan cara menggeser kurva $g(x)$ sejauh **$3$ satuan ke kanan** dan **$4$ satuan ke bawah**, kemudian **dicerminkan terhadap sumbu-$x$**.',
    },
    motivation: SLIDE_MOTIVATIONS[5],
  },
  {
    id: 'slide-7',
    index: 6,
    title: 'Kelompok Stimulus Jajar Genjang Koordinat',
    rangeLabel: 'No. 10–12',
    questionNumbers: [10, 11, 12],
    isSharedGroup: true,
    stimulus: {
      id: 'stim-geo-c',
      label: 'Stimulus Bersama · Soal No. 10, 11, dan 12',
      text: 'Perhatikan gambar jajar genjang $ABCD$ pada bidang Kartesius berikut. Diketahui luas jajar genjang $ABCD$ adalah **$84$ satuan luas**. Titik $E$ terletak pada sisi $BC$ sehingga $DE \\perp BC$, dengan koordinat $B(-2, 0)$, $E(6, 0)$, dan $C(12, 0)$, serta sisi $AD$ berada di atas sumbu-$x$ ($y_A = y_D > 0$).',
      visual: 'geometry_group_c',
    },
    motivation: SLIDE_MOTIVATIONS[6],
  },
  {
    id: 'slide-8',
    index: 7,
    title: 'Kaidah Pencacahan Bersyarat (Isian Singkat)',
    rangeLabel: 'No. 13',
    questionNumbers: [13],
    isSharedGroup: false,
    motivation: SLIDE_MOTIVATIONS[7],
  },
  {
    id: 'slide-9',
    index: 8,
    title: 'Perbandingan Persentase Strategis',
    rangeLabel: 'No. 14',
    questionNumbers: [14],
    isSharedGroup: false,
    motivation: SLIDE_MOTIVATIONS[8],
  },
  {
    id: 'slide-10',
    index: 9,
    title: 'Eksponen & Faktorisasi Kuadrat Sempurna',
    rangeLabel: 'No. 15',
    questionNumbers: [15],
    isSharedGroup: false,
    motivation: SLIDE_MOTIVATIONS[9],
  },
  {
    id: 'slide-11',
    index: 10,
    title: 'Persamaan Garis Lurus (Pilihan Ganda Kompleks)',
    rangeLabel: 'No. 16',
    questionNumbers: [16],
    isSharedGroup: false,
    motivation: SLIDE_MOTIVATIONS[10],
  },
  {
    id: 'slide-12',
    index: 11,
    title: 'Tabel Operasi Biner & Hubungan P–Q',
    rangeLabel: 'No. 17',
    questionNumbers: [17],
    isSharedGroup: false,
    motivation: SLIDE_MOTIVATIONS[11],
  },
  {
    id: 'slide-13',
    index: 12,
    title: 'Invers Fungsi Rasional & Hubungan P–Q',
    rangeLabel: 'No. 18',
    questionNumbers: [18],
    isSharedGroup: false,
    motivation: SLIDE_MOTIVATIONS[12],
  },
  {
    id: 'slide-14',
    index: 13,
    title: 'Kecukupan Data: Kuadran Garis Lurus',
    rangeLabel: 'No. 19',
    questionNumbers: [19],
    isSharedGroup: false,
    motivation: SLIDE_MOTIVATIONS[13],
  },
  {
    id: 'slide-15',
    index: 14,
    title: 'Kecukupan Data: Identitas Selisih Kuadrat',
    rangeLabel: 'No. 20',
    questionNumbers: [20],
    isSharedGroup: false,
    motivation: SLIDE_MOTIVATIONS[14],
  },
];

/**
 * Bank soal lengkap 20 butir Pengetahuan Kuantitatif HOTS SNBT 2027.
 * Parameter IRT (a, b, c) merupakan parameter simulasi psikometrik yang masuk akal
 * (belum dikalibrasi secara nasional).
 */
export const QUESTIONS: QuestionItem[] = [
  // ==================== NO. 1 ====================
  {
    number: 1,
    slideId: 'slide-1',
    topic: 'Aljabar & Aritmetika',
    subtopic: 'Prioritas Operasi & Persamaan Linear',
    hotsSkill: 'Analisis urutan operasi bertingkat dan substitusi variabel',
    kind: 'multiple_choice',
    difficultyLabel: 'Menengah-Tinggi',
    prompt:
      'Diketahui bilangan real $P$ memenuhi persamaan\n$$42 - (3P + 6) : 4 = 2P + 2$$\ndengan aturan prioritas operasi hitung baku (pembagian didahulukan daripada penjumlahan dan pengurangan). Jika $Q = 30 - P : 2$, maka nilai dari $2Q - P$ adalah...',
    options: [
      { key: 'A', content: '$2$' },
      { key: 'B', content: '$9$' },
      { key: 'C', content: '$18$' },
      { key: 'D', content: '$32$' },
      { key: 'E', content: '$46$' },
    ],
    correctAnswer: 'D',
    correctDisplay: 'D (32)',
    irt: { a: 1.05, b: -0.35, c: 0.2 },
    solution: {
      formal: [
        '**Diketahui:** Persamaan $42 - (3P + 6) : 4 = 2P + 2$ dan $Q = 30 - P : 2$, dengan aturan pembagian didahulukan.',
        '**Ditanyakan:** Nilai dari $2Q - P$.',
        '**Konsep:** Prioritas operasi hitung baku (tanda kurung $\\to$ pembagian $\\to$ pengurangan) dan penyelesaian persamaan linear satu variabel.',
        '**Langkah 1 (Cari nilai $P$):** Tuliskan pembagian sebagai pecahan agar tidak salah distribusi tanda negatif:\n$$42 - \\frac{3P + 6}{4} = 2P + 2$$',
        'Kalikan kedua ruas dengan $4$ untuk menghilangkan penyebut:\n$$168 - (3P + 6) = 8P + 8$$\n$$168 - 3P - 6 = 8P + 8$$\n$$162 - 3P = 8P + 8$$\n$$154 = 11P \\Rightarrow P = 14$$',
        '**Langkah 2 (Cari nilai $Q$):** Karena pembagian didahulukan dari pengurangan:\n$$Q = 30 - \\frac{P}{2} = 30 - \\frac{14}{2} = 30 - 7 = 23$$',
        '**Langkah 3 (Hitung $2Q - P$):**\n$$2Q - P = 2(23) - 14 = 46 - 14 = 32$$',
        '**Analisis Opsi Lain:** Opsi A ($2$) muncul jika menghitung $Q$ dari kiri ke kanan $(30-14):2 = 8$. Opsi B ($9$) adalah nilai $Q - P$. Opsi C ($18$) akibat salah menghitung $2Q$ atau keliru tanda saat memindah ruas. Opsi E ($46$) berhenti di nilai $2Q$ tanpa dikurangi $P$.',
        '**Kesimpulan:** Jawaban yang benar adalah **D ($32$)**.',
      ],
      smart: [
        'Ubah simbol titik dua `:` langsung menjadi garis pecahan agar mata tidak terjebak urutan kiri-ke-kanan.',
        'Substitusi cepat $P = 14$ ke $42 - \\frac{3P+6}{4} = 2P+2$: ruas kiri $42 - \\frac{48}{4} = 30$, ruas kanan $2(14)+2 = 30$ (langsung cocok!).',
        'Manfaatkan bentuk aljabar langsung! Karena $Q = 30 - \\frac{P}{2}$, maka $2Q = 60 - P$, sehingga:\n$$2Q - P = 60 - 2P = 60 - 28 = 32$$',
      ],
      trapNote:
        'Jebakan terbesar soal ini adalah menghitung $(30 - P) : 2$ dari kiri ke kanan serta lupa mendistribusikan tanda negatif ke $+6$ saat mengali $4$.',
    },
  },

  // ==================== NO. 2 ====================
  {
    number: 2,
    slideId: 'slide-2',
    topic: 'Aljabar & Aritmetika',
    subtopic: 'Persamaan Bentuk Akar & Perbandingan Kuantitas',
    hotsSkill: 'Analisis keunikan solusi akar genap vs akar ganjil',
    kind: 'multiple_choice',
    difficultyLabel: 'Tinggi',
    prompt:
      'Diberikan dua persamaan bilangan real:\n$$\\sqrt[3]{2p + \\sqrt{4p + 9}} = 3 \\quad (p > 0)$$\n$$\\sqrt{38 + \\sqrt[4]{q^2 - 19}} = \\sqrt{41}$$\nManakah hubungan yang tepat antara kuantitas $p$ dan $q$ berikut ini?',
    options: [
      { key: 'A', content: '$p > q$' },
      { key: 'B', content: '$q > p$' },
      { key: 'C', content: '$p = q$' },
      { key: 'D', content: '$p = q + 20$' },
      { key: 'E', content: 'Hubungan $p$ dan $q$ tidak dapat ditentukan' },
    ],
    correctAnswer: 'E',
    correctDisplay: 'E (Tidak dapat ditentukan)',
    irt: { a: 1.35, b: 0.95, c: 0.2 },
    solution: {
      formal: [
        '**Diketahui:** Dua persamaan bentuk akar bertingkat dengan syarat $p > 0$ dan $q \\in \\mathbb{R}$ (tanpa syarat tanda untuk $q$).',
        '**Ditanyakan:** Hubungan pasti antara $p$ dan $q$.',
        '**Langkah 1 (Tentukan $p$):** Pangkatkan tiga kedua ruas persamaan pertama:\n$$2p + \\sqrt{4p + 9} = 27$$',
        'Perhatikan bahwa pada domain $p > 0$, fungsi $h(p) = 2p + \\sqrt{4p + 9}$ monoton naik tegas, sehingga solusinya **unik**. Uji bilangan bulat menghasilkan $p = 10$ karena:\n$$2(10) + \\sqrt{4(10) + 9} = 20 + \\sqrt{49} = 20 + 7 = 27$$',
        'Maka secara tunggal diperoleh $p = 10$. (Cara kuadrat: $\\sqrt{4p+9} = 27-2p \\Rightarrow 4p+9 = 729-108p+4p^2 \\Rightarrow 4p^2-112p+720=0 \\Rightarrow p^2-28p+180=0 \\Rightarrow (p-10)(p-18)=0$. Syarat $27-2p \\ge 0 \\Rightarrow p \\le 13,5$, sehingga $p = 18$ gugur dan tersisa $p = 10$.)',
        '**Langkah 2 (Tentukan $q$):** Kuadratkan kedua ruas persamaan kedua:\n$$38 + \\sqrt[4]{q^2 - 19} = 41 \\Rightarrow \\sqrt[4]{q^2 - 19} = 3$$',
        'Pangkatkan empat kedua ruas:\n$$q^2 - 19 = 81 \\Rightarrow q^2 = 100 \\Rightarrow q = 10 \\text{ atau } q = -10$$',
        'Kedua nilai $q = 10$ dan $q = -10$ memenuhi domain akar karena $q^2 - 19 = 81 > 0$.',
        '**Langkah 3 (Bandingkan $p$ dan $q$):**\n- Jika $q = 10$, maka $p = q$ ($10 = 10$).\n- Jika $q = -10$, maka $p > q$ ($10 > -10$).',
        '**Analisis Opsi Lain:** Opsi A hanya benar saat $q = -10$. Opsi C adalah jebakan klasik karena mengabaikan akar negatif dari $q^2 = 100$. Opsi B dan D tidak selalu benar.',
        '**Kesimpulan:** Karena terdapat dua hubungan berbeda yang sama-sama valid, jawaban yang benar adalah **E (Hubungan $p$ dan $q$ tidak dapat ditentukan)**.',
      ],
      smart: [
        'Cek persamaan kedua dulu sebelum repot mencari $p$! Variabel $q$ muncul sebagai $q^2$ **tanpa** informasi apakah $q > 0$ atau $q < 0$.',
        'Artinya nilai $q$ pasti berpasangan $\\pm k$ (di sini $q = \\pm 10$).',
        'Untuk $p$, nilai $p$ pasti positif tunggal ($p = 10$). Bandingkan $10$ dengan $+10$ (sama) dan $-10$ (lebih besar) $\\to$ langsung pilih **E** dalam 10 detik!',
      ],
      trapNote:
        'Selalu waspadai pangkat genap ($q^2$) tanpa keterangan tanda! Selain itu, pada persamaan akar kuadrat $\\sqrt{4p+9} = 27-2p$, solusi $p=18$ adalah solusi asing yang wajib dieliminasi.',
    },
  },

  // ==================== NO. 3 ====================
  {
    number: 3,
    slideId: 'slide-3',
    topic: 'Aljabar & Aritmetika',
    subtopic: 'Operasi Pecahan Aljabar',
    hotsSkill: 'Translasi bahasa pengurangan dan manipulasi tanda negatif berlapis',
    kind: 'multiple_choice',
    difficultyLabel: 'Menengah-Tinggi',
    prompt:
      'Diberikan dua bentuk aljabar:\n$$X = \\frac{3a - 2b}{4} - \\frac{a - b}{6} \\quad \\text{dan} \\quad Y = \\frac{2a + b}{3} - \\frac{a + 2b}{4}$$\nHasil pengurangan $X$ **dari** $Y$ dalam bentuk paling sederhana adalah...',
    options: [
      { key: 'A', content: '$\\frac{a - b}{6}$' },
      { key: 'B', content: '$\\frac{b - a}{6}$' },
      { key: 'C', content: '$\\frac{3b - a}{6}$' },
      { key: 'D', content: '$\\frac{-a - 3b}{6}$' },
      { key: 'E', content: '$\\frac{2a - b}{2}$' },
    ],
    correctAnswer: 'B',
    correctDisplay: 'B ((b - a)/6)',
    irt: { a: 1.0, b: -0.1, c: 0.2 },
    solution: {
      formal: [
        '**Diketahui:** $X = \\frac{3a - 2b}{4} - \\frac{a - b}{6}$ dan $Y = \\frac{2a + b}{3} - \\frac{a + 2b}{4}$.',
        '**Ditanyakan:** Hasil pengurangan $X$ **dari** $Y$, yang secara matematis berarti $Y - X$ (bukan $X - Y$).',
        '**Langkah 1 (Sederhanakan $X$ dengan penyebut 12):**\n$$X = \\frac{3(3a - 2b) - 2(a - b)}{12} = \\frac{9a - 6b - 2a + 2b}{12} = \\frac{7a - 4b}{12}$$',
        '**Langkah 2 (Sederhanakan $Y$ dengan penyebut 12):**\n$$Y = \\frac{4(2a + b) - 3(a + 2b)}{12} = \\frac{8a + 4b - 3a - 6b}{12} = \\frac{5a - 2b}{12}$$',
        '**Langkah 3 (Hitung $Y - X$):**\n$$Y - X = \\frac{(5a - 2b) - (7a - 4b)}{12} = \\frac{5a - 2b - 7a + 4b}{12} = \\frac{-2a + 2b}{12} = \\frac{b - a}{6}$$',
        '**Analisis Opsi Lain:** Opsi A ($\\frac{a-b}{6}$) adalah hasil terbalik $X - Y$. Opsi C akibat salah menulis $-2(a-b)$ menjadi $-2a-2b$. Opsi D lupa mengubah tanda $-(-4b)$ menjadi $+4b$. Opsi E adalah hasil penjumlahan $Y + X$.',
        '**Kesimpulan:** Jawaban yang benar adalah **B ($\\frac{b - a}{6}$)**.',
      ],
      smart: [
        'Uji dengan nilai mudah yang menghilangkan pecahan! Ambil $a = 0, b = 12$:\n- $X = \\frac{-24}{4} - \\frac{-12}{6} = -6 - (-2) = -4$\n- $Y = \\frac{12}{3} - \\frac{24}{4} = 4 - 6 = -2$\n- $Y - X = -2 - (-4) = +2$.',
        'Cek opsi untuk $a=0, b=12$: hanya opsi **B** yang bernilai $\\frac{12-0}{6} = +2$! (Opsi A = $-2$, C = $+6$, D = $-6$, E = $-6$.)',
      ],
      trapNote:
        'Frasa "pengurangan $X$ dari $Y$" selalu bermakna $Y - X$. Kesalahan tanda ganda pada $-2(a-b)$ dan $-(7a-4b)$ adalah jebakan paling sering muncul.',
    },
  },

  // ==================== NO. 4 (SHARED GROUP A) ====================
  {
    number: 4,
    slideId: 'slide-4',
    topic: 'Matriks',
    subtopic: 'Transpose, Perkalian, & Pengurangan Matriks',
    hotsSkill: 'Kombinasi operasi matriks multilangkah secara simbolik',
    kind: 'multiple_choice',
    difficultyLabel: 'Tinggi',
    prompt: 'Berdasarkan stimulus di atas, hasil dari operasi matriks $MN^T - M$ adalah...',
    options: [
      { key: 'A', content: '$\\begin{pmatrix} 2x - 1 & 3 - y \\\\ 3x - 7 & 4y + 2 \\end{pmatrix}$' },
      { key: 'B', content: '$\\begin{pmatrix} 2x & -y - 3 \\\\ 3x + 11 & 4y + 1 \\end{pmatrix}$' },
      { key: 'C', content: '$\\begin{pmatrix} 2x - 4 & -y - 1 \\\\ 3x + 5 & 4y - 7 \\end{pmatrix}$' },
      { key: 'D', content: '$\\begin{pmatrix} 2x - 4 & -y - 3 \\\\ 3x + 5 & 4y - 7 \\end{pmatrix}$' },
      { key: 'E', content: '$\\begin{pmatrix} 2x - 2 & -y - 2 \\\\ 3x + 8 & 4y - 3 \\end{pmatrix}$' },
    ],
    correctAnswer: 'C',
    correctDisplay: 'C',
    irt: { a: 1.2, b: 0.45, c: 0.2 },
    solution: {
      formal: [
        '**Diketahui:** $M = \\begin{pmatrix} 2 & -1 \\\\ 3 & 4 \\end{pmatrix}$ dan $N = \\begin{pmatrix} x & 2 \\\\ -1 & y \\end{pmatrix}$.',
        '**Ditanyakan:** Matriks $MN^T - M$.',
        '**Langkah 1 (Tentukan $N^T$):** Tukar baris dan kolom matriks $N$:\n$$N^T = \\begin{pmatrix} x & -1 \\\\ 2 & y \\end{pmatrix}$$',
        '**Langkah 2 (Kalikan $M$ dengan $N^T$):**\n$$MN^T = \\begin{pmatrix} 2 & -1 \\\\ 3 & 4 \\end{pmatrix} \\begin{pmatrix} x & -1 \\\\ 2 & y \\end{pmatrix} = \\begin{pmatrix} 2(x)+(-1)(2) & 2(-1)+(-1)(y) \\\\ 3(x)+4(2) & 3(-1)+4(y) \\end{pmatrix} = \\begin{pmatrix} 2x - 2 & -y - 2 \\\\ 3x + 8 & 4y - 3 \\end{pmatrix}$$',
        '**Langkah 3 (Kurangkan dengan $M$):**\n$$MN^T - M = \\begin{pmatrix} (2x-2)-2 & (-y-2)-(-1) \\\\ (3x+8)-3 & (4y-3)-4 \\end{pmatrix} = \\begin{pmatrix} 2x - 4 & -y - 1 \\\\ 3x + 5 & 4y - 7 \\end{pmatrix}$$',
        '**Analisis Opsi Lain:** Opsi A dihitung tanpa transpose ($MN - M$). Opsi B hasil dari $MN^T + M$. Opsi D salah pada elemen $(1,2)$ karena menulis $-2-1=-3$. Opsi E berhenti di $MN^T$ tanpa dikurangi $M$.',
        '**Kesimpulan:** Jawaban yang benar adalah **C**.',
      ],
      smart: [
        'Cukup hitung **elemen pembeda** saja! Bandingkan elemen $(1,1)$ semua opsi:\n- A: $2x-1$, B: $2x$, C & D: $2x-4$, E: $2x-2$.\nElemen $(1,1)$ dari $MN^T - M$ adalah $(2x-2)-2 = 2x-4$ $\\Rightarrow$ hanya **C** atau **D** yang mungkin!',
        'Sekarang cek elemen $(1,2)$ untuk membedakan C dan D:\n$(2(-1)+(-1)y) - (-1) = -2 - y + 1 = -y - 1$ $\\Rightarrow$ langsung kunci **C** tanpa menghitung baris kedua!',
      ],
      trapNote:
        'Perkalian matriks tidak komutatif ($MN^T \\neq N^T M$), dan perhatikan tanda ganda $(-1)$ saat mengurangkan elemen baris pertama kolom kedua.',
    },
  },

  // ==================== NO. 5 (SHARED GROUP A) ====================
  {
    number: 5,
    slideId: 'slide-4',
    topic: 'Matriks',
    subtopic: 'Sifat Determinan & Identitas Simetri',
    hotsSkill: 'Menghubungkan sifat determinan perkalian dengan identitas aljabar',
    kind: 'multiple_choice',
    difficultyLabel: 'Tinggi',
    prompt:
      'Berdasarkan stimulus di atas, jika $\\det(MN) = 110$ dan $x + y = 6$, maka nilai dari $x^2 + y^2$ adalah...',
    options: [
      { key: 'A', content: '$12$' },
      { key: 'B', content: '$16$' },
      { key: 'C', content: '$28$' },
      { key: 'D', content: '$20$' },
      { key: 'E', content: '$52$' },
    ],
    correctAnswer: 'D',
    correctDisplay: 'D (20)',
    irt: { a: 1.3, b: 0.7, c: 0.2 },
    solution: {
      formal: [
        '**Diketahui:** $M = \\begin{pmatrix} 2 & -1 \\\\ 3 & 4 \\end{pmatrix}$, $N = \\begin{pmatrix} x & 2 \\\\ -1 & y \\end{pmatrix}$, $\\det(MN) = 110$, dan $x + y = 6$.',
        '**Ditanyakan:** Nilai dari $x^2 + y^2$.',
        '**Konsep:** Sifat determinan perkalian $\\det(MN) = \\det(M) \\cdot \\det(N)$ serta identitas aljabar $x^2 + y^2 = (x + y)^2 - 2xy$.',
        '**Langkah 1 (Hitung $\\det(M)$ dan $\\det(N)$):**\n$$\\det(M) = (2)(4) - (-1)(3) = 8 + 3 = 11$$\n$$\\det(N) = (x)(y) - (2)(-1) = xy + 2$$',
        '**Langkah 2 (Tentukan nilai $xy$):**\n$$\\det(M) \\cdot \\det(N) = 110 \\Rightarrow 11(xy + 2) = 110 \\Rightarrow xy + 2 = 10 \\Rightarrow xy = 8$$',
        'Catatan validitas: diskriminan persamaan kuadrat $t^2 - 6t + 8 = 0$ adalah $D = 36 - 32 = 4 > 0$, sehingga $x, y$ benar-benar real (yaitu pasangan $2$ dan $4$).',
        '**Langkah 3 (Hitung $x^2 + y^2$):**\n$$x^2 + y^2 = (x + y)^2 - 2xy = 6^2 - 2(8) = 36 - 16 = 20$$',
        '**Analisis Opsi Lain:** Opsi A ($12$) timbul bila keliru menulis $\\det(N) = xy - 2$ sehingga $xy = 12$. Opsi B ($16$) adalah nilai $2xy$. Opsi C ($28$) jika keliru menghitung $xy = 4$. Opsi E ($52$) akibat salah tanda $(x+y)^2 + 2xy$.',
        '**Kesimpulan:** Jawaban yang benar adalah **D ($20$)**.',
      ],
      smart: [
        'Jangan pernah mengalikan matriks $MN$ secara penuh untuk mencari determinannya! Gunakan $\\det(MN) = \\det(M) \\cdot \\det(N)$.',
        'Dapat $xy = 8$ dan $x + y = 6$ $\\to$ langsung tebak pasangan bilangan $2$ dan $4$!',
        'Maka $x^2 + y^2 = 2^2 + 4^2 = 4 + 16 = 20$.',
      ],
      trapNote:
        'Kesalahan paling umum adalah salah tanda pada diagonal sekunder determinan: $-(-1)(3)$ ditulis $-3$, atau $-(2)(-1)$ ditulis $-2$.',
    },
  },

  // ==================== NO. 6 (GAMBAR GEOMETRI) ====================
  {
    number: 6,
    slideId: 'slide-5',
    topic: 'Geometri',
    subtopic: 'Sudut pada Jajar Genjang & Garis Sejajar',
    hotsSkill: 'Penalaran sudut multilangkah dengan perbandingan dan garis sejajar',
    kind: 'multiple_choice',
    difficultyLabel: 'Sangat Tinggi',
    inlineVisual: 'geometry_no6',
    inlineStimulusText:
      'Gambar menunjukkan jajar genjang ABCD dengan sisi BA sejajar CD. Titik E terletak pada sisi BA dan titik F terletak pada sisi CD. Ruas garis EF membagi sudut BED sehingga perbandingan sudut BEF banding sudut FED adalah 2 banding 1. Diketahui sudut ADE = 2x, sudut BED = 6x + 54 derajat, dan sudut EFC = 130 derajat - 3x.',
    prompt:
      'Pada jajar genjang $ABCD$ di bawah ini, titik $E$ terletak pada sisi $BA$ dan titik $F$ terletak pada sisi $CD$. Ruas garis $EF$ membagi sudut $\\angle BED$ dengan perbandingan $\\angle BEF : \\angle FED = 2 : 1$. Jika $\\angle ADE = 2x$, $\\angle BED = 6x + 54^\\circ$, dan $\\angle EFC = 130^\\circ - 3x$, maka besar $\\angle BCD$ adalah...',
    options: [
      { key: 'A', content: '$70^\\circ$' },
      { key: 'B', content: '$110^\\circ$' },
      { key: 'C', content: '$124^\\circ$' },
      { key: 'D', content: '$132^\\circ$' },
      { key: 'E', content: '$138^\\circ$' },
    ],
    correctAnswer: 'B',
    correctDisplay: 'B (110°)',
    irt: { a: 1.45, b: 1.15, c: 0.2 },
    solution: {
      formal: [
        '**Diketahui:** $ABCD$ jajar genjang ($BA \\parallel CD$ dan $BC \\parallel AD$), titik $E$ di $BA$, titik $F$ di $CD$, $\\angle BEF : \\angle FED = 2 : 1$, $\\angle ADE = 2x$, $\\angle BED = 6x + 54^\\circ$, dan $\\angle EFC = 130^\\circ - 3x$.',
        '**Ditanyakan:** Besar $\\angle BCD$.',
        '**Langkah 1 (Nyatakan $\\angle BEF$ dalam $x$):** Karena $\\angle BEF : \\angle FED = 2 : 1$, maka:\n$$\\angle BEF = \\frac{2}{2 + 1} \\angle BED = \\frac{2}{3}(6x + 54^\\circ) = 4x + 36^\\circ$$',
        '**Langkah 2 (Gunakan sifat sudut dalam sepihak pada $BA \\parallel CD$):** Titik $B$ dan $C$ berada pada sisi yang sama dari garis potong $EF$, sehingga $\\angle BEF$ dan $\\angle EFC$ adalah sudut **dalam sepihak** yang jumlahnya $180^\\circ$:\n$$(4x + 36^\\circ) + (130^\\circ - 3x) = 180^\\circ$$\n$$x + 166^\\circ = 180^\\circ \\Rightarrow x = 14^\\circ$$',
        '**Langkah 3 (Hitung $\\angle ADE$ dan $\\angle BED$):**\n$$\\angle ADE = 2(14^\\circ) = 28^\\circ$$\n$$\\angle BED = 6(14^\\circ) + 54^\\circ = 84^\\circ + 54^\\circ = 138^\\circ$$',
        '**Langkah 4 (Cari $\\angle EDC$ dan $\\angle ADC$):** Karena $BA \\parallel CD$, sudut $\\angle BED$ dan $\\angle EDC$ adalah sudut dalam sepihak:\n$$\\angle EDC = 180^\\circ - \\angle BED = 180^\\circ - 138^\\circ = 42^\\circ$$\n$$\\angle ADC = \\angle ADE + \\angle EDC = 28^\\circ + 42^\\circ = 70^\\circ$$',
        '**Langkah 5 (Cari $\\angle BCD$):** Sudut berdekatan pada jajar genjang berjumlah $180^\\circ$:\n$$\\angle BCD = 180^\\circ - \\angle ADC = 180^\\circ - 70^\\circ = 110^\\circ$$',
        '**Analisis Opsi Lain:** Opsi A ($70^\\circ$) adalah besar $\\angle ADC$. Opsi C dan D akibat kesalahan aritmetika dalam menghitung $x$ atau sudut sepihak. Opsi E ($138^\\circ$) adalah besar $\\angle BED$.',
        '**Kesimpulan:** Besar $\\angle BCD$ adalah **B ($110^\\circ$)**.',
      ],
      smart: [
        'Trik super cepat: setelah dapat $x = 14^\\circ$ dari $(4x+36)+(130-3x)=180$, perhatikan bahwa pada jajar genjang $ABCD$:\n$$\\angle BCD = 180^\\circ - (\\angle ADE + \\angle EDC) = 180^\\circ - \\angle ADE - (180^\\circ - \\angle BED) = \\angle BED - \\angle ADE$$',
        'Sangat elegan! Langsung kurangkan:\n$$\\angle BCD = \\angle BED - \\angle ADE = (6x + 54^\\circ) - 2x = 4x + 54^\\circ = 4(14^\\circ) + 54^\\circ = 110^\\circ$$',
      ],
      trapNote:
        'Ingat relasi emas pada gambar ini: $\\angle BCD = \\angle BED - \\angle ADE$. Jangan keliru menganggap $\\angle BEF = \\angle EFC$ (keduanya dalam sepihak, bukan berseberangan!).',
    },
  },

  // ==================== NO. 7 (SHARED GROUP B) ====================
  {
    number: 7,
    slideId: 'slide-6',
    topic: 'Fungsi & Grafik',
    subtopic: 'Transformasi Kurva Kuadrat',
    hotsSkill: 'Menentukan efek komposisi translasi dan pencerminan pada titik potong',
    kind: 'multiple_choice',
    difficultyLabel: 'Tinggi',
    prompt:
      'Berdasarkan stimulus di atas, jika kurva $g(x)$ memotong sumbu-$y$ di titik $(0, y_1)$ dan kurva $f(x)$ memotong sumbu-$y$ di titik $(0, y_2)$, maka nilai dari $y_1 - y_2$ adalah...',
    options: [
      { key: 'A', content: '$2$' },
      { key: 'B', content: '$-2$' },
      { key: 'C', content: '$4$' },
      { key: 'D', content: '$20$' },
      { key: 'E', content: '$22$' },
    ],
    correctAnswer: 'A',
    correctDisplay: 'A (2)',
    irt: { a: 1.25, b: 0.55, c: 0.2 },
    solution: {
      formal: [
        '**Diketahui:** $g(x) = 12 - 2x^2$. Kurva $f(x)$ adalah hasil pergeseran $g(x)$ ke kanan $3$ satuan, ke bawah $4$ satuan, lalu dicerminkan terhadap sumbu-$x$.',
        '**Ditanyakan:** Nilai $y_1 - y_2$, dengan $y_1 = g(0)$ dan $y_2 = f(0)$.',
        '**Langkah 1 (Tentukan rumus $f(x)$):**\n1. Geser $3$ ke kanan ($x \\to x - 3$) dan $4$ ke bawah ($y \\to y - 4$):\n$$h(x) = g(x - 3) - 4 = 12 - 2(x - 3)^2 - 4 = 8 - 2(x - 3)^2$$\n2. Cerminkan terhadap sumbu-$x$ ($y \\to -y$):\n$$f(x) = -h(x) = 2(x - 3)^2 - 8$$',
        '**Langkah 2 (Hitung $y_1$ dan $y_2$):**\n- $y_1 = g(0) = 12 - 2(0)^2 = 12$.\n- $y_2 = f(0) = 2(0 - 3)^2 - 8 = 2(9) - 8 = 18 - 8 = 10$.',
        '**Langkah 3 (Hitung selisih):**\n$$y_1 - y_2 = 12 - 10 = 2$$',
        '**Analisis Opsi Lain:** Opsi B ($-2$) terbalik menghitung $y_2 - y_1$. Opsi C ($4$) mengira pergeseran ke bawah langsung mengurangi titik potong sumbu-$y$ sebesar $4$. Opsi D ($20$) salah memakai ordinat puncak $-8$ sebagai $y_2$. Opsi E ($22$) lupa mencerminkan tanda $f(0)$.',
        '**Kesimpulan:** Jawaban yang benar adalah **A ($2$)**.',
      ],
      smart: [
        'Bentuk puncak langsung! Puncak $g(x)$ ada di $(0, 12)$ dengan $a = -2$.',
        'Geser kanan $3$, bawah $4$ $\\to$ puncak $(3, 8)$, masih $a = -2$.',
        'Cerminkan sumbu-$x$ $\\to$ balik tanda $y$ dan $a$: puncak $(3, -8)$ dan $a = +2$, sehingga $f(x) = 2(x-3)^2 - 8$. Langsung masukkan $x=0 \\Rightarrow y_2 = 10$, jadi $12 - 10 = 2$.',
      ],
      trapNote:
        'Titik potong sumbu-$y$ tidak berubah hanya sebesar pergeseran vertikal $4$, karena pergeseran horizontal $3$ satuan ikut menggeser nilai $x = 0$ pada fungsi asal menjadi $g(-3)$!',
    },
  },

  // ==================== NO. 8 (SHARED GROUP B) ====================
  {
    number: 8,
    slideId: 'slide-6',
    topic: 'Fungsi & Grafik',
    subtopic: 'Titik Puncak Hasil Transformasi',
    hotsSkill: 'Melacak pergerakan titik kritis pada komposisi transformasi berurutan',
    kind: 'multiple_choice',
    difficultyLabel: 'Menengah-Tinggi',
    prompt: 'Berdasarkan stimulus di atas, koordinat titik puncak kurva $y = f(x)$ adalah...',
    options: [
      { key: 'A', content: '$(3, 8)$' },
      { key: 'B', content: '$(-3, -8)$' },
      { key: 'C', content: '$(-3, 8)$' },
      { key: 'D', content: '$(3, -8)$' },
      { key: 'E', content: '$(3, -16)$' },
    ],
    correctAnswer: 'D',
    correctDisplay: 'D (3, -8)',
    irt: { a: 1.15, b: 0.25, c: 0.2 },
    solution: {
      formal: [
        '**Diketahui:** $g(x) = 12 - 2x^2$ digeser $3$ satuan ke kanan, $4$ satuan ke bawah, lalu dicerminkan terhadap sumbu-$x$.',
        '**Ditanyakan:** Koordinat titik puncak $y = f(x)$.',
        '**Langkah 1 (Tentukan puncak awal $g(x)$):** Pada $g(x) = -2(x - 0)^2 + 12$, titik puncak awal adalah $P_0(0, 12)$.',
        '**Langkah 2 (Translasi $(3, -4)$):**\n$$P_1(0 + 3,\\; 12 - 4) = P_1(3, 8)$$',
        '**Langkah 3 (Pencerminan terhadap sumbu-$x$):** Aturan refleksi terhadap sumbu-$x$ adalah $(x, y) \\mapsto (x, -y)$:\n$$P_2(3, -8)$$',
        '**Verifikasi dengan bentuk aljabar:** $f(x) = 2(x - 3)^2 - 8$ memiliki titik puncak $(3, -8)$.',
        '**Analisis Opsi Lain:** Opsi A $(3, 8)$ lupa langkah refleksi terhadap sumbu-$x$. Opsi B $(-3, -8)$ dan C $(-3, 8)$ salah arah translasi horizontal. Opsi E $(3, -16)$ salah mengubah koordinat $y$.',
        '**Kesimpulan:** Titik puncak kurva $f(x)$ adalah **D $(3, -8)$**.',
      ],
      smart: [
        'Cukup lacak **satu titik** (titik puncak) tanpa menjabarkan persamaan kuadrat:\n$$(0, 12) \\xrightarrow{\\text{kanan } 3,\\text{ bawah } 4} (3, 8) \\xrightarrow{\\text{cermin sb-}x} (3, -8)$$',
      ],
      trapNote:
        'Urutan transformasi sangat penting! Jika pencerminan dilakukan sebelum translasi, hasilnya akan berbeda ($(3, -16)$). Ikuti urutan tepat sesuai kalimat soal.',
    },
  },

  // ==================== NO. 9 (SHARED GROUP B) ====================
  {
    number: 9,
    slideId: 'slide-6',
    topic: 'Fungsi & Grafik',
    subtopic: 'Analisis Sifat Kurva Kuadrat',
    hotsSkill: 'Evaluasi multiprosedural sifat parabola dari hasil transformasi',
    kind: 'multiple_choice',
    difficultyLabel: 'Tinggi',
    prompt: 'Berdasarkan stimulus di atas, pernyataan yang **benar** mengenai kurva $y = f(x)$ adalah...',
    options: [
      { key: 'A', content: 'Terbuka ke bawah' },
      { key: 'B', content: 'Titik puncaknya berada di kuadran I' },
      { key: 'C', content: 'Memotong sumbu-$x$ di dua titik dengan jarak $4$ satuan' },
      { key: 'D', content: 'Menyinggung sumbu-$x$ di titik $(3, 0)$' },
      { key: 'E', content: 'Mempunyai sumbu simetri $x = -3$' },
    ],
    correctAnswer: 'C',
    correctDisplay: 'C (Jarak titik potong sb-x = 4)',
    irt: { a: 1.35, b: 0.85, c: 0.2 },
    solution: {
      formal: [
        '**Diketahui:** Persamaan hasil transformasi $f(x) = 2(x - 3)^2 - 8$.',
        '**Ditanyakan:** Satu pernyataan yang benar mengenai kurva $f(x)$.',
        '**Langkah 1 (Cek arah buka — Opsi A):** Koefisien $x^2$ adalah $a = 2 > 0$, sehingga parabola **terbuka ke atas** (Opsi A **salah**).',
        '**Langkah 2 (Cek kuadran titik puncak — Opsi B):** Titik puncak $(3, -8)$ memiliki $x > 0$ dan $y < 0$, sehingga berada di **kuadran IV** (Opsi B **salah**).',
        '**Langkah 3 (Cek titik potong sumbu-$x$ — Opsi C & D):** Tetapkan $f(x) = 0$:\n$$2(x - 3)^2 - 8 = 0 \\Rightarrow (x - 3)^2 = 4 \\Rightarrow x - 3 = \\pm 2$$\n$$x_1 = 1 \\quad \\text{dan} \\quad x_2 = 5$$',
        'Kurva memotong sumbu-$x$ di dua titik berbeda, yaitu $(1, 0)$ dan $(5, 0)$, bukan menyinggung (Opsi D **salah**). Jarak kedua titik tersebut adalah $|5 - 1| = 4$ satuan (Opsi C **benar**).',
        '**Langkah 4 (Cek sumbu simetri — Opsi E):** Sumbu simetri melalui absis titik puncak, yaitu $x = 3$ (Opsi E **salah**).',
        '**Kesimpulan:** Pernyataan yang benar adalah **C**.',
      ],
      smart: [
        'Dari puncak $(3, -8)$ dan $a = 2$ (terbuka ke atas), pasti parabola menembus sumbu-$x$ di kiri dan kanan $x = 3$ secara simetris.',
        'Jarak dari puncak ke sumbu-$x$ adalah $8$. Karena $2(\\Delta x)^2 = 8 \\Rightarrow \\Delta x = 2$, maka bentangan total (jarak dua akar) adalah $2 \\Delta x = 4$ satuan!',
      ],
      trapNote:
        'Jangan lupa membalik arah bukaan parabola ketika terjadi pencerminan terhadap sumbu-$x$!',
    },
  },

  // ==================== NO. 10 (SHARED GROUP C — GAMBAR GEOMETRI) ====================
  {
    number: 10,
    slideId: 'slide-7',
    topic: 'Geometri',
    subtopic: 'Teorema Pythagoras & Keliling pada Bidang Koordinat',
    hotsSkill: 'Deduce tinggi dari luas lalu terapkan Pythagoras ganda',
    kind: 'multiple_choice',
    difficultyLabel: 'Tinggi',
    prompt:
      'Berdasarkan gambar dan stimulus jajar genjang $ABCD$ di atas, jumlah keliling segitiga $BDE$ dan panjang sisi miring $CD$ adalah...',
    options: [
      { key: 'A', content: '$18 + 6\\sqrt{2}$' },
      { key: 'B', content: '$24 + 6\\sqrt{2}$' },
      { key: 'C', content: '$24 + 12\\sqrt{2}$' },
      { key: 'D', content: '$28 + 6\\sqrt{2}$' },
      { key: 'E', content: '$30 + 6\\sqrt{2}$' },
    ],
    correctAnswer: 'B',
    correctDisplay: 'B (24 + 6√2)',
    irt: { a: 1.3, b: 0.75, c: 0.2 },
    solution: {
      formal: [
        '**Diketahui:** Luas $ABCD = 84$, $B(-2, 0)$, $E(6, 0)$, $C(12, 0)$, dan $DE \\perp BC$.',
        '**Ditanyakan:** $(\\text{Keliling } \\triangle BDE) + CD$.',
        '**Langkah 1 (Panjang segmen alas):**\n- $BC = 12 - (-2) = 14$ satuan.\n- $BE = 6 - (-2) = 8$ satuan.\n- $EC = 12 - 6 = 6$ satuan.',
        '**Langkah 2 (Cari tinggi $DE$ dari luas jajar genjang):**\n$$\\text{Luas } ABCD = BC \\times DE \\Rightarrow 84 = 14 \\times DE \\Rightarrow DE = 6 \\text{ satuan}$$',
        '**Langkah 3 (Hitung $CD$ pada $\\triangle DEC$ siku-siku di $E$):**\n$$CD = \\sqrt{EC^2 + DE^2} = \\sqrt{6^2 + 6^2} = \\sqrt{72} = 6\\sqrt{2} \\text{ satuan}$$',
        '**Langkah 4 (Hitung $BD$ pada $\\triangle BDE$ siku-siku di $E$):**\n$$BD = \\sqrt{BE^2 + DE^2} = \\sqrt{8^2 + 6^2} = \\sqrt{100} = 10 \\text{ satuan}$$',
        '**Langkah 5 (Hitung jumlah yang diminta):**\n$$\\text{Keliling } \\triangle BDE + CD = (BE + DE + BD) + CD = (8 + 6 + 10) + 6\\sqrt{2} = 24 + 6\\sqrt{2}$$',
        '**Analisis Opsi Lain:** Opsi A ($18 + 6\\sqrt{2}$) lupa menjumlahkan tinggi $DE = 6$. Opsi C menggandakan $CD$. Opsi D memakai $BC=14$ bukan $BE=8$. Opsi E salah menambahkan $EC = 6$.',
        '**Kesimpulan:** Jawaban yang benar adalah **B ($24 + 6\\sqrt{2}$)**.',
      ],
      smart: [
        'Kenali dua segitiga siku-siku istimewa sekaligus!\n- $\\triangle DEC$ adalah siku-siku sama kaki $(6, 6) \\Rightarrow CD = 6\\sqrt{2}$.\n- $\\triangle BDE$ adalah tripel Pythagoras $(6, 8, 10) \\Rightarrow$ keliling $= 6 + 8 + 10 = 24$.',
        'Langsung gabungkan: $24 + 6\\sqrt{2}$!',
      ],
      trapNote:
        'Hati-hati menghitung panjang alas $BC$: karena absis $B$ bernilai **negatif** ($-2$), jaraknya adalah $12 - (-2) = 14$, bukan $12 - 2 = 10$!',
    },
  },

  // ==================== NO. 11 (SHARED GROUP C — GAMBAR GEOMETRI) ====================
  {
    number: 11,
    slideId: 'slide-7',
    topic: 'Geometri',
    subtopic: 'Perbandingan Luas Bangun Datar',
    hotsSkill: 'Dekomposisi bangun gabungan menjadi trapesium dan segitiga',
    kind: 'multiple_choice',
    difficultyLabel: 'Menengah-Tinggi',
    prompt:
      'Berdasarkan gambar dan stimulus jajar genjang $ABCD$ di atas, perbandingan antara **luas trapesium $ABED$** dan **luas segitiga $DEC$** adalah...',
    options: [
      { key: 'A', content: '$7 : 3$' },
      { key: 'B', content: '$10 : 3$' },
      { key: 'C', content: '$11 : 3$' },
      { key: 'D', content: '$14 : 3$' },
      { key: 'E', content: '$11 : 6$' },
    ],
    correctAnswer: 'C',
    correctDisplay: 'C (11 : 3)',
    irt: { a: 1.15, b: 0.35, c: 0.2 },
    solution: {
      formal: [
        '**Diketahui:** Luas $ABCD = 84$, $AD = BC = 14$, $BE = 8$, $EC = 6$, dan tinggi $DE = 6$.',
        '**Ditanyakan:** $\\text{Luas } ABED : \\text{Luas } DEC$.',
        '**Langkah 1 (Luas segitiga $DEC$):**\n$$L_{DEC} = \\frac{1}{2} \\times EC \\times DE = \\frac{1}{2} \\times 6 \\times 6 = 18 \\text{ satuan luas}$$',
        '**Langkah 2 (Luas trapesium $ABED$):**\n$$L_{ABED} = L_{ABCD} - L_{DEC} = 84 - 18 = 66 \\text{ satuan luas}$$',
        '*(Verifikasi dengan rumus trapesium: $\\frac{AD + BE}{2} \\times DE = \\frac{14 + 8}{2} \\times 6 = 11 \\times 6 = 66$.)*',
        '**Langkah 3 (Sederhanakan perbandingan):**\n$$L_{ABED} : L_{DEC} = 66 : 18 = 11 : 3$$',
        '**Analisis Opsi Lain:** Opsi A ($7:3$) salah menghitung luas trapesium. Opsi B ($10:3$) akibat memakai $BC=10$ (salah tanda pada $B(-2,0)$). Opsi D ($14:3$) membandingkan luas total $ABCD$ ($84$) dengan $DEC$ ($18$). Opsi E ($11:6$) lupa mengalikan $\\frac{1}{2}$ pada segitiga $DEC$.',
        '**Kesimpulan:** Jawaban yang benar adalah **C ($11 : 3$)**.',
      ],
      smart: [
        'Tinggi $DE$ sama persis pada trapesium $ABED$ dan segitiga $DEC$, sehingga **coret tinggi $DE$**! Perbandingan luas hanya ditentukan oleh jumlah sisi sejajar:\n$$L_{ABED} : L_{DEC} = (AD + BE) : EC = (14 + 8) : 6 = 22 : 6 = 11 : 3$$',
      ],
      trapNote:
        'Tidak perlu menghitung tinggi $DE = 6$ sama sekali bila hanya diminta rasio luas! Cukup bandingkan $(AD + BE)$ terhadap $EC$.',
    },
  },

  // ==================== NO. 12 (SHARED GROUP C — GAMBAR GEOMETRI) ====================
  {
    number: 12,
    slideId: 'slide-7',
    topic: 'Geometri',
    subtopic: 'Koordinat Titik Sudut & Gradien Diagonal',
    hotsSkill: 'Sintesis sifat vektor sisi sejajar dan gradien garis',
    kind: 'multiple_choice',
    difficultyLabel: 'Sangat Tinggi',
    prompt:
      'Berdasarkan gambar dan stimulus jajar genjang $ABCD$ di atas, jika $(p, q)$ adalah koordinat titik $A$ dan $m$ adalah gradien garis yang melalui titik $A$ dan $C$, maka nilai dari $p \\cdot q - 20m$ adalah...',
    options: [
      { key: 'A', content: '$-42$' },
      { key: 'B', content: '$-48$' },
      { key: 'C', content: '$-54$' },
      { key: 'D', content: '$42$' },
      { key: 'E', content: '$54$' },
    ],
    correctAnswer: 'A',
    correctDisplay: 'A (-42)',
    irt: { a: 1.4, b: 1.1, c: 0.2 },
    solution: {
      formal: [
        '**Diketahui:** $B(-2, 0)$, $E(6, 0)$, $C(12, 0)$, tinggi $DE = 6$, dan $DE \\perp BC$.',
        '**Ditanyakan:** Nilai $p \\cdot q - 20m$, dengan $A(p, q)$ dan $m = \\text{gradien } AC$.',
        '**Langkah 1 (Tentukan koordinat titik $D$):** Karena $DE \\perp BC$ (sumbu-$x$) dan $y_D > 0$, maka absis $D$ sama dengan absis $E$ dan ordinatnya sama dengan tinggi $DE$:\n$$D = (6, 6)$$',
        '**Langkah 2 (Tentukan koordinat titik $A$):** Pada jajar genjang $ABCD$, vektor $\\overrightarrow{DA} = \\overrightarrow{CB}$:\n$$\\overrightarrow{CB} = (-2 - 12,\\; 0 - 0) = (-14, 0)$$\n$$A = D + \\overrightarrow{CB} = (6 - 14,\\; 6 + 0) = (-8, 6)$$',
        'Maka $p = -8$ dan $q = 6$.',
        '**Langkah 3 (Hitung gradien garis $AC$):**\n$$m = \\frac{y_C - y_A}{x_C - x_A} = \\frac{0 - 6}{12 - (-8)} = \\frac{-6}{20} = -\\frac{3}{10}$$',
        '**Langkah 4 (Hitung $p \\cdot q - 20m$):**\n$$p \\cdot q - 20m = (-8)(6) - 20\\left(-\\frac{3}{10}\\right) = -48 - (-6) = -48 + 6 = -42$$',
        '**Analisis Opsi Lain:** Opsi B ($-48$) berhenti pada $p \\cdot q$ saja. Opsi C ($-54$) salah tanda menjadi $-48 - 6$. Opsi D ($42$) dan E ($54$) kehilangan tanda negatif pada $p = -8$.',
        '**Kesimpulan:** Jawaban yang benar adalah **A ($-42$)**.',
      ],
      smart: [
        'Hitung $20m$ langsung dari $\\Delta y$! Karena jarak horizontal $x_C - x_A = 12 - (-8) = 20$, maka:\n$$20m = 20 \\cdot \\frac{\\Delta y}{\\Delta x} = 20 \\cdot \\frac{\\Delta y}{20} = \\Delta y = -6$$',
        'Jadi $pq - 20m = (-8)(6) - (-6) = -48 + 6 = -42$!',
      ],
      trapNote:
        'Arah geser dari $D(6, 6)$ ke $A$ adalah ke **kiri** sejauh panjang $BC = 14$, sehingga $p = 6 - 14 = -8$ (bukan $6 + 14$).',
    },
  },

  // ==================== NO. 13 (ISIAN SINGKAT — BILANGAN CACAH) ====================
  {
    number: 13,
    slideId: 'slide-8',
    topic: 'Peluang & Pencacahan',
    subtopic: 'Permutasi Angka dengan Syarat Ganda',
    hotsSkill: 'Analisis himpunan beririsan pada posisi awal-akhir dan syarat kemunculan digit wajib',
    kind: 'short_answer',
    difficultyLabel: 'Sangat Tinggi',
    prompt:
      'Banyaknya susunan **lima angka berbeda** (dari kiri ke kanan) yang dibentuk dari himpunan angka $\\{0, 1, 2, 3, 4, 5\\}$ dengan ketentuan:\n- angka pertama adalah $1, 2,$ atau $4$,\n- angka terakhir adalah $0, 2,$ atau $4$, dan\n- angka **$3$** wajib muncul pada susunan tersebut,\nadalah... *(tulislah jawaban Anda dengan bilangan cacah)*',
    correctAnswer: '126',
    correctDisplay: '126',
    irt: { a: 1.5, b: 1.25, c: 0.0 },
    solution: {
      formal: [
        '**Diketahui:** Pool angka $\\{0, 1, 2, 3, 4, 5\\}$ ($6$ angka berbeda). Akan disusun $5$ posisi: $d_1\\,d_2\\,d_3\\,d_4\\,d_5$ tanpa angka berulang.',
        '**Syarat:** $d_1 \\in \\{1, 2, 4\\}$, $d_5 \\in \\{0, 2, 4\\}$, $d_1 \\neq d_5$, dan angka $3$ wajib muncul.',
        '**Ditanyakan:** Banyaknya susunan yang memenuhi seluruh syarat.',
        '**Langkah 1 (Hitung pasangan $(d_1, d_5)$ yang valid):**\n- Banyak kombinasi tanpa syarat berbeda $= 3 \\times 3 = 9$ pasangan.\n- Karena angka tidak boleh berulang, pasangan kembar $(2, 2)$ dan $(4, 4)$ **harus dibuang** ($2$ pasangan).\n- Jadi ada $9 - 2 = 7$ pasangan $(d_1, d_5)$ yang valid: $(1,0), (1,2), (1,4), (2,0), (2,4), (4,0), (4,2)$.',
        '**Langkah 2 (Isi tiga posisi tengah $d_2, d_3, d_4$ dengan syarat wajib ada $3$):**\nPerhatikan bahwa angka $3$ **tidak pernah** terpakai di posisi $d_1$ maupun $d_5$. Artinya, setelah $d_1$ dan $d_5$ dipilih, tersisa $6 - 2 = 4$ angka yang **selalu memuat angka $3$**.',
        'Cara mengisi 3 posisi tengah dengan memuat angka $3$:\n- Pilih posisi untuk angka $3$: ada **$3$** pilihan ($d_2$, $d_3$, atau $d_4$).\n- Pilih dan urutkan $2$ posisi tengah sisanya dari $3$ angka tersisa (selain $d_1, d_5, 3$): $P(3, 2) = 3 \\times 2 = 6$ cara.\n- Total cara mengisi posisi tengah $= 3 \\times 6 = 18$ cara untuk **setiap** pasangan $(d_1, d_5)$.',
        '**Langkah 3 (Total seluruh susunan):**\n$$7 \\times 18 = 126 \\text{ susunan}$$',
        '**Kesimpulan:** Banyaknya susunan bilangan lima angka yang memenuhi syarat adalah **126**.',
      ],
      smart: [
        'Cek dengan komplemen untuk bagian tengah! Tanpa syarat wajib ada $3$, 3 posisi tengah dari 4 angka sisa adalah $4 \\times 3 \\times 2 = 24$ cara.',
        'Susunan yang **tidak** memuat angka $3$ (hanya dari 3 angka selain $3$) adalah $3 \\times 2 \\times 1 = 6$ cara.',
        'Maka bagian tengah yang memuat $3$: $24 - 6 = 18$. Kalikan dengan pasangan ujung $(3 \\times 3 - 2 = 7)$:\n$$7 \\times 18 = 126$$',
      ],
      trapNote:
        'Ada dua jebakan klasik: (1) lupa membuang irisan kembar $(2, 2)$ dan $(4, 4)$ sehingga menulis $9$ pasangan bukan $7$; (2) lupa bahwa angka $3$ bisa menempati $3$ posisi berbeda di tengah ($d_2, d_3, d_4$).',
    },
  },

  // ==================== NO. 14 ====================
  {
    number: 14,
    slideId: 'slide-9',
    topic: 'Aljabar & Aritmetika',
    subtopic: 'Estimasi & Perbandingan Persentase',
    hotsSkill: 'Optimalisasi perbandingan nilai dengan identitas selisih kuadrat',
    kind: 'multiple_choice',
    difficultyLabel: 'Tinggi',
    prompt: 'Manakah di bawah ini yang memiliki nilai **terbesar**?',
    options: [
      { key: 'A', content: '$16\\%$ dari $240$ dikurangi $2\\%$ dari $115$' },
      { key: 'B', content: '$18\\%$ dari $220$ dikurangi $3\\%$ dari $120$' },
      { key: 'C', content: '$19\\%$ dari $210$ dikurangi $2\\%$ dari $185$' },
      { key: 'D', content: '$20\\%$ dari $200$ dikurangi $4\\%$ dari $105$' },
      { key: 'E', content: '$22\\%$ dari $180$ dikurangi $1\\%$ dari $310$' },
    ],
    correctAnswer: 'E',
    correctDisplay: 'E (36,5)',
    irt: { a: 1.25, b: 0.65, c: 0.2 },
    solution: {
      formal: [
        '**Diketahui:** Lima ekspresi selisih persentase yang sangat berdekatan nilainya.',
        '**Ditanyakan:** Ekspresi dengan nilai terbesar.',
        '**Langkah 1 (Hitung setiap suku secara eksak):**\n- **A:** $0{,}16 \\times 240 - 0{,}02 \\times 115 = 38{,}4 - 2{,}3 = 36{,}1$\n- **B:** $0{,}18 \\times 220 - 0{,}03 \\times 120 = 39{,}6 - 3{,}6 = 36{,}0$\n- **C:** $0{,}19 \\times 210 - 0{,}02 \\times 185 = 39{,}9 - 3{,}7 = 36{,}2$\n- **D:** $0{,}20 \\times 200 - 0{,}04 \\times 105 = 40{,}0 - 4{,}2 = 35{,}8$\n- **E:** $0{,}22 \\times 180 - 0{,}01 \\times 310 = 39{,}6 - 3{,}1 = 36{,}5$',
        '**Langkah 2 (Bandingkan seluruh hasil):** $35{,}8 < 36{,}0 < 36{,}1 < 36{,}2 < 36{,}5$.',
        '**Analisis Opsi Lain:** Opsi D memiliki suku pertama terbesar ($40{,}0$), namun pengurangnya juga paling besar ($4{,}2$), sehingga justru menjadi nilai **terkecil**. Opsi A, B, dan C seluruhnya berada di bawah $36{,}5$.',
        '**Kesimpulan:** Nilai terbesar adalah **E ($36{,}5$)**.',
      ],
      smart: [
        'Gunakan **titik patokan $40$** dan identitas selisih kuadrat $(20 - d)(20 + d) = 400 - d^2$! Semua suku pertama memiliki pola $(20 \\pm d)\\% \\times 10(20 \\mp d) = 40 - 0{,}1d^2$.',
        'Jadi kita cukup membandingkan **total defisit dari $40$** (cari yang **paling kecil**!):\n- A ($d=4$): defisit $1{,}6 + 2{,}3 = 3{,}9$\n- B ($d=2$): defisit $0{,}4 + 3{,}6 = 4{,}0$\n- C ($d=1$): defisit $0{,}1 + 3{,}7 = 3{,}8$\n- D ($d=0$): defisit $0{,}0 + 4{,}2 = 4{,}2$\n- E ($d=2$): defisit $0{,}4 + 3{,}1 = \\mathbf{3{,}5}$ (TERKECIL $\\Rightarrow$ nilai E terbesar!).',
      ],
      trapNote:
        'Jangan langsung memilih opsi D hanya karena prinsip maksimum AM-GM ($20\\%$ dari $200 = 40$) tanpa memperhitungkan besarnya suku pengurang!',
    },
  },

  // ==================== NO. 15 ====================
  {
    number: 15,
    slideId: 'slide-10',
    topic: 'Bilangan & Eksponen',
    subtopic: 'Faktorisasi Prima & Bilangan Kuadrat Sempurna',
    hotsSkill: 'Dekomposisi basis komposit untuk uji paritas eksponen prima',
    kind: 'multiple_choice',
    difficultyLabel: 'Tinggi',
    prompt: 'Manakah di bawah ini yang merupakan **bilangan kuadrat sempurna**?',
    options: [
      { key: 'A', content: '$6^5 \\cdot 10^4 \\cdot 15^3$' },
      { key: 'B', content: '$6^3 \\cdot 12^4 \\cdot 15^5$' },
      { key: 'C', content: '$6^5 \\cdot 10^3 \\cdot 15^3$' },
      { key: 'D', content: '$10^5 \\cdot 12^3 \\cdot 15^4$' },
      { key: 'E', content: '$6^4 \\cdot 10^5 \\cdot 15^5$' },
    ],
    correctAnswer: 'C',
    correctDisplay: 'C (6⁵ · 10³ · 15³)',
    irt: { a: 1.25, b: 0.6, c: 0.2 },
    solution: {
      formal: [
        '**Diketahui:** Lima hasil kali bilangan berpangkat dengan basis komposit ($6, 10, 12, 15$).',
        '**Ditanyakan:** Bilangan yang merupakan kuadrat sempurna.',
        '**Konsep:** Suatu bilangan bulat positif merupakan **kuadrat sempurna** jika dan hanya jika pada faktorisasi primanya, **seluruh pangkat faktor prima bernilai genap**. Gunakan $6 = 2 \\cdot 3$, $10 = 2 \\cdot 5$, $12 = 2^2 \\cdot 3$, dan $15 = 3 \\cdot 5$.',
        '**Uji setiap opsi:**\n- **A:** $(2\\cdot 3)^5 (2\\cdot 5)^4 (3\\cdot 5)^3 = 2^{5+4} \\cdot 3^{5+3} \\cdot 5^{4+3} = 2^9 \\cdot 3^8 \\cdot 5^7$ (pangkat $2$ dan $5$ ganjil $\\to$ **bukan**).\n- **B:** $(2\\cdot 3)^3 (2^2\\cdot 3)^4 (3\\cdot 5)^5 = 2^{3+8} \\cdot 3^{3+4+5} \\cdot 5^5 = 2^{11} \\cdot 3^{12} \\cdot 5^5$ (pangkat $2$ dan $5$ ganjil $\\to$ **bukan**).\n- **C:** $(2\\cdot 3)^5 (2\\cdot 5)^3 (3\\cdot 5)^3 = 2^{5+3} \\cdot 3^{5+3} \\cdot 5^{3+3} = 2^8 \\cdot 3^8 \\cdot 5^6 = (2^4 \\cdot 3^4 \\cdot 5^3)^2$ (seluruh pangkat genap $\\to$ **kuadrat sempurna!**).\n- **D:** $(2\\cdot 5)^5 (2^2\\cdot 3)^3 (3\\cdot 5)^4 = 2^{11} \\cdot 3^7 \\cdot 5^9$ (semua pangkat ganjil $\\to$ **bukan**).\n- **E:** $(2\\cdot 3)^4 (2\\cdot 5)^5 (3\\cdot 5)^5 = 2^9 \\cdot 3^9 \\cdot 5^{10}$ (pangkat $2$ dan $3$ ganjil $\\to$ **bukan**).',
        '**Kesimpulan:** Jawaban yang benar adalah **C**.',
      ],
      smart: [
        'Cek paritas (ganjil/genap) **satu faktor prima** saja untuk mengeliminasi cepat! Mulai dari faktor prima **$5$** (paling sedikit muncul):\n- A: $5^{4+3} = 5^7$ (ganjil, gugur!).\n- B: $5^5$ (ganjil, gugur!).\n- D: $5^{5+4} = 5^9$ (ganjil, gugur!).\nSisa **C** dan **E** saja! Cek faktor prima **$2$** pada C dan E:\n- C: $2^{5+3} = 2^8$ (GENAP $\\to$ langsung pilih **C**!).\n- E: $2^{4+5} = 2^9$ (ganjil, gugur!).',
      ],
      trapNote:
        'Pangkat ganjil pada basis komposit (seperti $6^5 \\cdot 10^3 \\cdot 15^3$) tetap bisa menghasilkan kuadrat sempurna karena faktor prima yang sama saling berpasangan!',
    },
  },

  // ==================== NO. 16 (PG KOMPLEKS 1-2-3-4) ====================
  {
    number: 16,
    slideId: 'slide-11',
    topic: 'Geometri Analitik',
    subtopic: 'Persamaan Garis Lurus Tegak Lurus',
    hotsSkill: 'Pengujian ganda kondisi garis tegak lurus terhadap himpunan titik',
    kind: 'multiple_choice_complex',
    difficultyLabel: 'Tinggi',
    prompt:
      'Suatu garis $l$ pada bidang-$xy$ melalui titik $(4, -3)$ dan **tegak lurus** terhadap garis $3x - 2y = 10$. Manakah di antara titik-titik berikut yang **TIDAK** dilalui oleh garis $l$?',
    statements: [
      '$(-2, 5)$',
      '$(10, -7)$',
      '$(-5, 4)$',
      '$(-8, 5)$',
    ],
    options: [
      { key: 'A', content: '(1), (2), dan (3) saja yang benar' },
      { key: 'B', content: '(1) dan (3) saja yang benar' },
      { key: 'C', content: '(2) dan (4) saja yang benar' },
      { key: 'D', content: 'Hanya (4) yang benar' },
      { key: 'E', content: 'Semua pernyataan benar' },
    ],
    correctAnswer: 'B',
    correctDisplay: 'B ((1) dan (3) saja)',
    irt: { a: 1.3, b: 0.7, c: 0.2 },
    solution: {
      formal: [
        '**Diketahui:** Garis $l$ melalui $(4, -3)$ dan tegak lurus garis $3x - 2y = 10$.',
        '**Ditanyakan:** Nomor titik yang **TIDAK** dilalui garis $l$.',
        '**Langkah 1 (Cari gradien garis acuan dan garis $l$):**\n$$3x - 2y = 10 \\Rightarrow y = \\frac{3}{2}x - 5 \\Rightarrow m_1 = \\frac{3}{2}$$',
        'Syarat tegak lurus $m_1 \\cdot m_l = -1$:\n$$m_l = -\\frac{2}{3}$$',
        '**Langkah 2 (Susun persamaan garis $l$):**\n$$y - (-3) = -\\frac{2}{3}(x - 4) \\Rightarrow 3y + 9 = -2x + 8 \\Rightarrow 2x + 3y = -1$$',
        '**Langkah 3 (Uji setiap titik ke persamaan $2x + 3y = -1$):**\n- **(1) $(-2, 5)$:** $2(-2) + 3(5) = -4 + 15 = 11 \\neq -1$ $\\to$ **TIDAK dilalui** (memenuhi pertanyaan).\n- **(2) $(10, -7)$:** $2(10) + 3(-7) = 20 - 21 = -1$ $\\to$ **DILALUI** (tidak memenuhi).\n- **(3) $(-5, 4)$:** $2(-5) + 3(4) = -10 + 12 = 2 \\neq -1$ $\\to$ **TIDAK dilalui** (memenuhi pertanyaan).\n- **(4) $(-8, 5)$:** $2(-8) + 3(5) = -16 + 15 = -1$ $\\to$ **DILALUI** (tidak memenuhi).',
        '**Analisis Opsi Lain:** Hanya pernyataan (1) dan (3) yang **tidak** dilalui garis $l$, sehingga opsi A, C, D, dan E salah.',
        '**Kesimpulan:** Jawaban yang benar adalah **B ((1) dan (3) saja yang benar)**.',
      ],
      smart: [
        'Trik kilat garis tegak lurus dari $Ax + By = C$: langsung tukar koefisien dan balik satu tanda menjadi **$Bx - Ay = k$** (di sini $3x - 2y = 10 \\to 2x + 3y = k$).',
        'Masukkan titik $(4, -3)$ untuk dapat $k$: $2(4) + 3(-3) = -1$, jadi garisnya **$2x + 3y = -1$**.',
        'Uji titik **(1)** dulu: $2(-2)+3(5) = 11 \\neq -1$ (benar tidak dilalui). Lalu cek **(2)**: $20-21=-1$ (gagal!). Di opsi standar SNBT, jika (1) benar dan (2) salah, langsung eliminasi A, C, D, E $\\Rightarrow$ **pasti B**!',
      ],
      trapNote:
        'Baca kata **TIDAK** dengan saksama! Banyak peserta memilih (2) dan (4) karena mengira soal menanyakan titik yang *dilalui* garis.',
    },
  },

  // ==================== NO. 17 (TABEL OPERASI BINER + P vs Q, 4 OPSI) ====================
  {
    number: 17,
    slideId: 'slide-12',
    topic: 'Logika & Operasi Baru',
    subtopic: 'Tabel Operasi Biner & Hubungan P–Q',
    hotsSkill: 'Membaca operasi tak komutatif pada tabel dan mengevaluasi kuantitas majemuk',
    kind: 'multiple_choice_pq',
    difficultyLabel: 'Tinggi',
    inlineVisual: 'binary_op_table',
    inlineBinaryTable: BINARY_OP_TABLE_17,
    inlineStimulusText:
      'Tabel menyajikan operasi biner pada himpunan {2, 3, 5, 7, 9}, dengan baris menunjukkan elemen pertama a dan kolom menunjukkan elemen kedua b. Operasi baru a nabla b didefinisikan sebagai (a bintang bundar b) ditambah (b bintang bundar a) dikurangi b. Bandingkan kuantitas P yaitu (3 nabla 5) atau (7 nabla 3) dengan kuantitas Q yaitu 5.',
    prompt:
      'Tabel berikut menyajikan operasi biner $\\otimes$ pada himpunan $\\{2, 3, 5, 7, 9\\}$ (baris menyatakan elemen pertama $a$, kolom menyatakan elemen kedua $b$).\n\nOperasi $\\nabla$ didefinisikan dengan aturan:\n$$a \\nabla b = (a \\otimes b) + (b \\otimes a) - b$$\nuntuk semua $a, b \\in \\{2, 3, 5, 7, 9\\}$. Berdasarkan informasi yang diberikan, manakah hubungan antara kuantitas $P$ dan $Q$ berikut yang benar?',
    pqTable: {
      pContent: '$3 \\nabla 5$ atau $7 \\nabla 3$',
      qContent: '$5$',
    },
    options: [
      { key: 'A', content: '$P > Q$' },
      { key: 'B', content: '$P < Q$' },
      { key: 'C', content: '$P = Q$' },
      {
        key: 'D',
        content:
          'Informasi yang diberikan tidak cukup untuk memutuskan salah satu dari tiga pilihan di atas',
      },
    ],
    correctAnswer: 'A',
    correctDisplay: 'A (P > Q)',
    irt: { a: 1.35, b: 0.8, c: 0.25 },
    solution: {
      formal: [
        '**Diketahui:** Definisi $a \\nabla b = (a \\otimes b) + (b \\otimes a) - b$ dengan nilai operasi diambil dari tabel (baris = $a$, kolom = $b$).',
        '**Ditanyakan:** Perbandingan pasti antara $P$ ($3 \\nabla 5$ atau $7 \\nabla 3$) dan $Q = 5$.',
        '**Langkah 1 (Hitung kemungkinan pertama: $3 \\nabla 5$):**\n- $3 \\otimes 5$ (baris $3$, kolom $5$) $= 6$.\n- $5 \\otimes 3$ (baris $5$, kolom $3$) $= 9$.\n$$3 \\nabla 5 = 6 + 9 - 5 = 10$$',
        '**Langkah 2 (Hitung kemungkinan kedua: $7 \\nabla 3$):**\n- $7 \\otimes 3$ (baris $7$, kolom $3$) $= 4$.\n- $3 \\otimes 7$ (baris $3$, kolom $7$) $= 5$.\n$$7 \\nabla 3 = 4 + 5 - 3 = 6$$',
        '**Langkah 3 (Bandingkan seluruh kemungkinan $P$ dengan $Q = 5$):**\n- Untuk $P = 10$: $10 > 5$ ($P > Q$).\n- Untuk $P = 6$: $6 > 5$ ($P > Q$).',
        '**Analisis Opsi Lain:** Meskipun nilai $P$ ada dua ($10$ dan $6$), **keduanya** konsisten lebih besar dari $Q = 5$, sehingga hubungan $P > Q$ dapat diputuskan secara pasti (Opsi B, C, dan D salah).',
        '**Kesimpulan:** Jawaban yang benar adalah **A ($P > Q$)**.',
      ],
      smart: [
        'Jangan terkecoh kata **"atau"**! Banyak peserta otomatis memilih D begitu melihat ada dua kemungkinan nilai $P$.',
        'Periksa **semua** kemungkinan terhadap $Q = 5$: $10 > 5$ **dan** $6 > 5$. Karena kedua kasus sepakat pada tanda $>$, langsung kunci **A**!',
      ],
      trapNote:
        'Jebakan paling fatal: mengira pengurang di akhir rumus adalah $-a$ (bukan $-b$). Jika salah menghitung $7 \\nabla 3 = 4+5-7 = 2 < 5$, kamu akan tertipu memilih opsi D!',
    },
  },

  // ==================== NO. 18 (FUNGSI INVERS + P vs Q, 4 OPSI) ====================
  {
    number: 18,
    slideId: 'slide-13',
    topic: 'Fungsi & Grafik',
    subtopic: 'Invers Fungsi Rasional & Hubungan P–Q',
    hotsSkill: 'Menentukan domain nilai invers dan menguji konsistensi perbandingan dua kasus',
    kind: 'multiple_choice_pq',
    difficultyLabel: 'Tinggi',
    inlineStimulusText:
      'Fungsi g(x) didefinisikan sebagai (3x - 1) per (x + 2) untuk x tidak sama dengan negatif 2. Bandingkan kuantitas P yaitu g invers (a) untuk a = 1 atau a = 2 dengan kuantitas Q yaitu 2.',
    prompt:
      'Fungsi $g$ didefinisikan sebagai berikut:\n$$g(x) = \\frac{3x - 1}{x + 2}, \\quad x \\neq -2$$\nBerdasarkan informasi yang diberikan, manakah hubungan antara kuantitas $P$ dan $Q$ berikut yang benar?',
    pqTable: {
      pContent: '$g^{-1}(a)$ untuk $a = 1$ atau $a = 2$',
      qContent: '$2$',
    },
    options: [
      { key: 'A', content: '$P > Q$' },
      { key: 'B', content: '$P < Q$' },
      { key: 'C', content: '$P = Q$' },
      {
        key: 'D',
        content:
          'Informasi yang diberikan tidak cukup untuk memutuskan salah satu dari tiga pilihan di atas',
      },
    ],
    correctAnswer: 'D',
    correctDisplay: 'D (Tidak cukup)',
    irt: { a: 1.4, b: 0.9, c: 0.25 },
    solution: {
      formal: [
        '**Diketahui:** $g(x) = \\frac{3x - 1}{x + 2}$ dengan $x \\neq -2$.',
        '**Ditanyakan:** Perbandingan antara $P = g^{-1}(a)$ (untuk $a = 1$ atau $a = 2$) dengan $Q = 2$.',
        '**Langkah 1 (Cari rumus $g^{-1}(a)$):** Misalkan $a = \\frac{3x - 1}{x + 2}$:\n$$a(x + 2) = 3x - 1 \\Rightarrow ax + 2a = 3x - 1$$\n$$2a + 1 = x(3 - a) \\Rightarrow g^{-1}(a) = \\frac{2a + 1}{3 - a}, \\quad a \\neq 3$$',
        '**Langkah 2 (Hitung nilai $P$ untuk kedua nilai $a$):**\n- Untuk $a = 1$: $g^{-1}(1) = \\frac{2(1) + 1}{3 - 1} = \\frac{3}{2} = 1{,}5$.\n- Untuk $a = 2$: $g^{-1}(2) = \\frac{2(2) + 1}{3 - 2} = \\frac{5}{1} = 5$.',
        '**Langkah 3 (Bandingkan terhadap $Q = 2$):**\n- Saat $a = 1$: $P = 1{,}5 < 2 \\Rightarrow P < Q$.\n- Saat $a = 2$: $P = 5 > 2 \\Rightarrow P > Q$.',
        '**Analisis Opsi Lain:** Opsi B muncul sebagai jebakan apabila peserta salah menghitung $g(1) = \\frac{2}{3}$ dan $g(2) = \\frac{5}{4}$ (keduanya $< 2$) karena lupa menginverskan fungsi. Opsi A hanya benar saat $a=2$, dan C tidak pernah terjadi.',
        '**Kesimpulan:** Karena diperoleh dua arah ketidaksamaan yang bertentangan, jawaban yang benar adalah **D**.',
      ],
      smart: [
        'Trik super cepat invers pecahan $\\frac{px + q}{rx + s} \\to \\frac{-sx + q}{rx - p}$! Maka $g^{-1}(a) = \\frac{-2a - 1}{a - 3} = \\frac{2a + 1}{3 - a}$.',
        'Atau lebih cepat lagi tanpa mencari rumus invers: langsung pecahkan $g(x) = 1$ dan $g(x) = 2$!\n- $\\frac{3x-1}{x+2} = 1 \\Rightarrow 2x = 3 \\Rightarrow x = 1{,}5$ ($< 2$).\n- $\\frac{3x-1}{x+2} = 2 \\Rightarrow x = 5$ ($> 2$).',
        'Satu di bawah $2$, satu di atas $2$ $\\Rightarrow$ **langsung pilih D**!',
      ],
      trapNote:
        'Selalu periksa notasi $g^{-1}(a)$ vs $g(a)$. Jika langsung memasukkan $a=1, 2$ ke $g(x)$, kamu akan mendapat $\\frac{2}{3}$ dan $\\frac{5}{4}$ lalu terjebak memilih opsi B!',
    },
  },

  // ==================== NO. 19 (KECUKUPAN DATA, 5 OPSI) ====================
  {
    number: 19,
    slideId: 'slide-14',
    topic: 'Geometri Analitik',
    subtopic: 'Kecukupan Data: Kuadran Garis Lurus',
    hotsSkill: 'Evaluasi logika kecukupan data pada pertanyaan negatif (TIDAK melalui)',
    kind: 'data_sufficiency',
    difficultyLabel: 'Sangat Tinggi',
    prompt:
      'Diketahui persamaan garis $g$ adalah $y = mx + c$ dengan syarat $c > 0$.\nApakah garis $g$ **TIDAK** melalui kuadran IV?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut!',
    statements: [
      'Garis $g$ memotong sumbu-$x$ pada absis $x_0$ dengan $x_0 < 0$.',
      'Garis $g$ tegak lurus terhadap garis $4x + 2y = 9$.',
    ],
    options: [
      {
        key: 'A',
        content:
          'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.',
      },
      {
        key: 'B',
        content:
          'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.',
      },
      {
        key: 'C',
        content:
          'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU saja tidak cukup.',
      },
      {
        key: 'D',
        content:
          'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.',
      },
      {
        key: 'E',
        content: 'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.',
      },
    ],
    correctAnswer: 'D',
    correctDisplay: 'D ((1) saja cukup & (2) saja cukup)',
    irt: { a: 1.45, b: 1.15, c: 0.2 },
    solution: {
      formal: [
        '**Diketahui:** Garis $g: y = mx + c$ dengan $c > 0$ (memotong sumbu-$y$ positif di $(0, c)$).',
        '**Ditanyakan:** Apakah garis $g$ **TIDAK** melalui kuadran IV ($x > 0$ dan $y < 0$)?',
        '**Analisis awal:** Karena $c > 0$:\n- Jika $m \\ge 0$, maka untuk setiap $x > 0$ berlaku $y = mx + c \\ge c > 0$, sehingga garis **pasti TIDAK melalui** kuadran IV (jawaban: **YA**).\n- Jika $m < 0$, maka untuk $x$ cukup besar nilai $y$ menjadi negatif, sehingga garis **pasti melalui** kuadran IV (jawaban: **TIDAK**).\nJadi pertanyaan ekuivalen dengan menentukan secara pasti apakah **$m \\ge 0$**.',
        '**Uji Pernyataan (1) SAJA:** Garis memotong sumbu-$x$ di $x_0 = -\\frac{c}{m} < 0$. Karena $c > 0$, maka $-c < 0$. Agar $-\\frac{c}{m} < 0$, wajib berlaku **$m > 0$**. Dengan demikian garis pasti **tidak** melalui kuadran IV (jawaban pasti: YA). $\\Rightarrow$ **(1) SAJA CUKUP.**',
        '**Uji Pernyataan (2) SAJA:** Garis $4x + 2y = 9 \\Leftrightarrow y = -2x + \\frac{9}{2}$ memiliki gradien $m_1 = -2$. Karena garis $g$ tegak lurus terhadap garis tersebut, maka $m = -\\frac{1}{m_1} = \\frac{1}{2} > 0$. Dengan demikian garis pasti **tidak** melalui kuadran IV (jawaban pasti: YA). $\\Rightarrow$ **(2) SAJA CUKUP.**',
        '**Kesimpulan:** Karena masing-masing pernyataan secara terpisah cukup menjawab pertanyaan, jawabannya adalah **D**.',
      ],
      smart: [
        'Sketsa di kepala! Titik $(0, c)$ ada di **atas** sumbu-$x$.',
        '(1) Garis menghubungkan sumbu-$x$ kiri (negatif) dengan sumbu-$y$ atas (positif) $\\to$ condong naik ke kanan ($m > 0$) $\\to$ mustahil masuk kuadran IV! **Cukup!**',
        '(2) Garis tegak lurus $4x+2y=9$ (gradien $-2$) $\\to$ gradien $g$ pasti $+\\frac{1}{2}$ (menanjak!) $\\to$ mustahil masuk kuadran IV! **Cukup!**',
        'Dua-duanya mandiri cukup $\\Rightarrow$ langsung pilih **D**!',
      ],
      trapNote:
        'Pada soal kecukupan data, pertanyaan **YA/TIDAK** dianggap terjawab cukup baik saat kesimpulannya pasti YA maupun pasti TIDAK — selama tidak mungkin keduanya sekaligus.',
    },
  },

  // ==================== NO. 20 (KECUKUPAN DATA, 5 OPSI) ====================
  {
    number: 20,
    slideId: 'slide-15',
    topic: 'Aljabar & Aritmetika',
    subtopic: 'Kecukupan Data: Identitas Kuadrat & Solusi Ganda',
    hotsSkill: 'Mendeteksi ambiguitas tanda positif-negatif saat menggabungkan dua pernyataan kuadrat',
    kind: 'data_sufficiency',
    difficultyLabel: 'Sangat Tinggi',
    prompt:
      'Untuk bilangan real $x$ dan $y$, berapakah nilai dari $x^2 - y^2$?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut!',
    statements: [
      '$x^2 - 2xy + y^2 = 16$',
      '$x^2 + 2xy + y^2 = 9$',
    ],
    options: [
      {
        key: 'A',
        content:
          'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.',
      },
      {
        key: 'B',
        content:
          'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.',
      },
      {
        key: 'C',
        content:
          'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU saja tidak cukup.',
      },
      {
        key: 'D',
        content:
          'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.',
      },
      {
        key: 'E',
        content: 'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.',
      },
    ],
    correctAnswer: 'E',
    correctDisplay: 'E ((1) dan (2) tidak cukup)',
    irt: { a: 1.55, b: 1.45, c: 0.2 },
    solution: {
      formal: [
        '**Diketahui:** $x, y \\in \\mathbb{R}$.',
        '**Ditanyakan:** Nilai tunggal dari $x^2 - y^2 = (x - y)(x + y)$.',
        '**Uji Pernyataan (1) SAJA:** $(x - y)^2 = 16 \\Rightarrow x - y = 4$ atau $x - y = -4$. Nilai $(x + y)$ tidak diketahui, sehingga $x^2 - y^2$ tidak dapat ditentukan secara unik. $\\Rightarrow$ **(1) tidak cukup.**',
        '**Uji Pernyataan (2) SAJA:** $(x + y)^2 = 9 \\Rightarrow x + y = 3$ atau $x + y = -3$. Nilai $(x - y)$ tidak diketahui, sehingga $x^2 - y^2$ tidak dapat ditentukan secara unik. $\\Rightarrow$ **(2) tidak cukup.**',
        '**Uji Pernyataan (1) dan (2) BERSAMA-SAMA:** Dari kedua pernyataan diperoleh:\n$$|x - y| = 4 \\quad \\text{dan} \\quad |x + y| = 3$$\n$$|x^2 - y^2| = |x - y| \\cdot |x + y| = 4 \\times 3 = 12$$\nSehingga nilai $x^2 - y^2$ bisa **$+12$** atau **$-12$**! Mari buktikan dengan dua pasangan bilangan real yang valid:\n- Kasus 1: $x - y = 4$ dan $x + y = 3 \\Rightarrow x = 3{,}5,\\; y = -0{,}5$. Cek: $(x-y)^2 = 16$ ✓, $(x+y)^2 = 9$ ✓, dan $x^2 - y^2 = 12{,}25 - 0{,}25 = \\mathbf{+12}$.\n- Kasus 2: $x - y = 4$ dan $x + y = -3 \\Rightarrow x = 0{,}5,\\; y = -3{,}5$. Cek: $(x-y)^2 = 16$ ✓, $(x+y)^2 = 9$ ✓, dan $x^2 - y^2 = 0{,}25 - 12{,}25 = \\mathbf{-12}$.',
        '**Analisis Opsi Lain:** Opsi C adalah jebakan paling menggoda karena peserta langsung mengalikan $\\sqrt{16} \\times \\sqrt{9} = 4 \\times 3 = 12$ dan lupa bahwa akar kuadrat suatu persamaan menghasilkan dua tanda ($\\pm$).',
        '**Kesimpulan:** Bahkan saat digabungkan, nilai $x^2 - y^2$ masih ambigu ($+12$ atau $-12$), sehingga jawabannya adalah **E**.',
      ],
      smart: [
        'Uji **simetri tukar $x \\leftrightarrow y$**! Lihat kedua pernyataan:\n- $(y - x)^2 = (x - y)^2 = 16$ (tidak berubah!)\n- $(y + x)^2 = (x + y)^2 = 9$ (tidak berubah!)',
        'Namun ekspresi yang ditanyakan **$x^2 - y^2$ BERUBAH TANDA** saat $x$ dan $y$ ditukar ($y^2 - x^2 = -(x^2 - y^2)$)!',
        'Selama $x^2 - y^2 \\neq 0$, pasti ada sepasang nilai berlawanan tanda ($+k$ dan $-k$) yang memenuhi kedua persamaan sekaligus $\\Rightarrow$ langsung kunci **E** dalam 5 detik!',
      ],
      trapNote:
        'Ini adalah jebakan klasik SNBT tingkat puncak! Jika persamaan kedua diketahui simetris terhadap penukaran $(x, y)$, maka besaran antisimetris $x^2 - y^2$ tidak akan pernah bernilai tunggal kecuali sama dengan $0$.',
    },
  },
];

export function getQuestionsBySlide(slideId: string): QuestionItem[] {
  return QUESTIONS.filter((q) => q.slideId === slideId).sort((a, b) => a.number - b.number);
}
