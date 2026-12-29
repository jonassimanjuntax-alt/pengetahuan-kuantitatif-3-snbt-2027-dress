/**
 * Utilitas Text-to-Speech (TTS) multibahasa untuk membacakan soal, stimulus,
 * dan pembahasan secara natural tanpa membacakan kode LaTeX mentah.
 */

export type SpeechLang = 'id-ID' | 'en-US';

const ENGLISH_STOPWORDS = new Set([
  'the',
  'and',
  'for',
  'with',
  'that',
  'this',
  'from',
  'which',
  'what',
  'find',
  'given',
  'calculate',
  'value',
  'equation',
  'function',
  'following',
  'determine',
  'statement',
  'whether',
  'sufficient',
  'answer',
  'line',
  'curve',
  'triangle',
  'parallelogram',
]);

const INDONESIAN_STOPWORDS = new Set([
  'yang',
  'dan',
  'adalah',
  'dari',
  'pada',
  'dengan',
  'untuk',
  'jika',
  'maka',
  'nilai',
  'titik',
  'garis',
  'kurva',
  'persamaan',
  'pernyataan',
  'berikut',
  'diketahui',
  'tentukan',
  'benar',
  'salah',
  'cukup',
  'tidak',
  'atau',
  'sehingga',
  'terhadap',
]);

/**
 * Mendeteksi bahasa dominan teks (Indonesia vs Inggris) agar suara TTS menyesuaikan otomatis.
 */
export function detectSpeechLanguage(text: string): SpeechLang {
  const words = text
    .toLowerCase()
    .replace(/[^a-z\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2);

  let idHits = 0;
  let enHits = 0;

  for (const w of words) {
    if (INDONESIAN_STOPWORDS.has(w)) idHits++;
    if (ENGLISH_STOPWORDS.has(w)) enHits++;
  }

  if (enHits > idHits && enHits >= 2) return 'en-US';
  return 'id-ID';
}

/**
 * Mengonversi potongan LaTeX di dalam ekspresi menjadi pelafalan lisan alami.
 */
function convertLatexBodyToSpeech(raw: string, lang: SpeechLang): string {
  const isId = lang === 'id-ID';
  let s = raw;

  // Matriks pmatrix / bmatrix
  s = s.replace(/\\begin\{[pb]matrix\}([\s\S]*?)\\end\{[pb]matrix\}/g, (_, body: string) => {
    const rows = body
      .split(/\\\\/)
      .map((r) => r.trim())
      .filter(Boolean)
      .map((r, idx) => {
        const cols = r
          .split('&')
          .map((c) => c.trim())
          .join(', ');
        return isId ? `baris ${idx + 1}: ${cols}` : `row ${idx + 1}: ${cols}`;
      });
    return isId ? `matriks dengan ${rows.join('; ')}` : `matrix with ${rows.join('; ')}`;
  });

  // Hapus pembungkus \text{...}, \mathrm{...}, \mathbf{...}
  s = s.replace(/\\(?:text|mathrm|mathbf|operatorname)\{([^}]*)\}/g, '$1');

  // Pecahan bertingkat / sederhana (ulangi 2 kali untuk nested)
  for (let i = 0; i < 2; i++) {
    s = s.replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g, (_, num: string, den: string) =>
      isId ? `(${num}) per (${den})` : `(${num}) over (${den})`
    );
  }

  // Akar pangkat n
  s = s.replace(/\\sqrt\[([^\]]+)\]\{([^{}]+)\}/g, (_, deg: string, body: string) =>
    isId ? `akar pangkat ${deg} dari (${body})` : `${deg}-th root of (${body})`
  );

  // Akar kuadrat
  for (let i = 0; i < 2; i++) {
    s = s.replace(/\\sqrt\{([^{}]+)\}/g, (_, body: string) =>
      isId ? `akar dari (${body})` : `square root of (${body})`
    );
  }

  // Pangkat invers fungsi & eksponen umum
  s = s.replace(/\^\{-1\}/g, isId ? ' invers' : ' inverse');
  s = s.replace(/\^\{?\\circ\}?/g, isId ? ' derajat' : ' degrees');
  s = s.replace(/\^T\b|\^\{T\}/g, isId ? ' transpose' : ' transpose');
  s = s.replace(/\^2\b|\^\{2\}/g, isId ? ' kuadrat' : ' squared');
  s = s.replace(/\^3\b|\^\{3\}/g, isId ? ' pangkat tiga' : ' cubed');
  s = s.replace(/\^\{([^{}]+)\}/g, (_, exp: string) =>
    isId ? ` pangkat ${exp}` : ` to the power of ${exp}`
  );
  s = s.replace(/\^([a-zA-Z0-9])/g, (_, exp: string) =>
    isId ? ` pangkat ${exp}` : ` to the power of ${exp}`
  );

  // Subskrip
  s = s.replace(/_\{([^{}]+)\}/g, (_, sub: string) => ` ${sub}`);
  s = s.replace(/_([a-zA-Z0-9])/g, (_, sub: string) => ` ${sub}`);

  // Simbol matematika umum
  const replacements: Array<[RegExp, string]> = [
    [/\\angle\s*/g, isId ? 'sudut ' : 'angle '],
    [/\\triangle\s*/g, isId ? 'segitiga ' : 'triangle '],
    [/\\perp/g, isId ? ' tegak lurus ' : ' perpendicular to '],
    [/\\parallel/g, isId ? ' sejajar ' : ' parallel to '],
    [/\\otimes/g, isId ? ' bintang bundar ' : ' circle times '],
    [/\\nabla/g, isId ? ' delta terbalik ' : ' nabla '],
    [/\\det/g, isId ? 'determinan ' : 'determinant '],
    [/\\cdot|\\times/g, isId ? ' kali ' : ' times '],
    [/\\div/g, isId ? ' dibagi ' : ' divided by '],
    [/\\pm/g, isId ? ' plus minus ' : ' plus or minus '],
    [/\\neq/g, isId ? ' tidak sama dengan ' : ' not equal to '],
    [/\\leq|\\le/g, isId ? ' kurang dari atau sama dengan ' : ' less than or equal to '],
    [/\\geq|\\ge/g, isId ? ' lebih dari atau sama dengan ' : ' greater than or equal to '],
    [/\\in\b/g, isId ? ' anggota ' : ' in '],
    [/\\notin\b/g, isId ? ' bukan anggota ' : ' not in '],
    [/\\mathbb\{R\}/g, isId ? 'bilangan real' : 'real numbers'],
    [/\\mathbb\{Z\}/g, isId ? 'bilangan bulat' : 'integers'],
    [/\\Rightarrow|\\implies/g, isId ? ' sehingga ' : ' implies '],
    [/\\Leftrightarrow/g, isId ? ' jika dan hanya jika ' : ' if and only if '],
    [/\\infty/g, isId ? 'tak hingga' : 'infinity'],
    [/\\pi\b/g, 'pi'],
    [/\\theta/g, isId ? 'teta' : 'theta'],
    [/\\alpha/g, isId ? 'alfa' : 'alpha'],
    [/\\beta/g, isId ? 'beta' : 'beta'],
    [/\\quad|\\qquad|\\,|\\;|\\:|\\!/g, ' '],
    [/\\left|\\right/g, ''],
    [/\\\{/g, isId ? 'himpunan ' : 'set '],
    [/\\\}/g, ''],
    [/\\%/g, isId ? ' persen' : ' percent'],
    [/:/g, isId ? ' banding ' : ' to '],
    [/=/g, isId ? ' sama dengan ' : ' equals '],
    [/</g, isId ? ' kurang dari ' : ' less than '],
    [/>/g, isId ? ' lebih dari ' : ' greater than '],
    [/\+/g, isId ? ' tambah ' : ' plus '],
    [/(?<=[a-zA-Z0-9\)\]])\s*-\s*/g, isId ? ' kurang ' : ' minus '],
    [/(^|[\s\(=\[,])-\s*(?=\d|[a-zA-Z])/g, isId ? '$1negatif ' : '$1negative '],
  ];

  for (const [pattern, target] of replacements) {
    s = s.replace(pattern, target);
  }

  // Hapus command LaTeX sisa dan kurung kurawal kosong
  s = s.replace(/\\[a-zA-Z]+/g, ' ');
  s = s.replace(/[{}]/g, '');

  return s;
}

/**
 * Mengubah naskah lengkap (teks + markup $...$ / $$...$$ + markdown **bold**)
 * menjadi teks bersih yang nyaman dan akurat untuk dibacakan oleh Web Speech API.
 */
export function sanitizeMathForSpeech(text: string, langOverride?: SpeechLang): string {
  const lang = langOverride ?? detectSpeechLanguage(text);
  const isId = lang === 'id-ID';

  let out = text;

  // Konversi blok $$...$$ terlebih dahulu
  out = out.replace(/\$\$([\s\S]*?)\$\$/g, (_, body: string) =>
    ` ${convertLatexBodyToSpeech(body, lang)} `
  );

  // Konversi inline $...$
  out = out.replace(/\$([^$]+)\$/g, (_, body: string) =>
    ` ${convertLatexBodyToSpeech(body, lang)} `
  );

  // Bersihkan tanda markdown sederhana
  out = out.replace(/\*\*([^*]+)\*\*/g, '$1');
  out = out.replace(/\*([^*]+)\*/g, '$1');

  // Persentase dan simbol Unicode di luar blok $...$
  out = out.replace(/(\d+)\s*%/g, isId ? '$1 persen' : '$1 percent');
  out = out.replace(/°/g, isId ? ' derajat' : ' degrees');
  out = out.replace(/≠/g, isId ? ' tidak sama dengan ' : ' not equal to ');
  out = out.replace(/≤/g, isId ? ' kurang dari atau sama dengan ' : ' less than or equal to ');
  out = out.replace(/≥/g, isId ? ' lebih dari atau sama dengan ' : ' greater than or equal to ');
  out = out.replace(/×/g, isId ? ' kali ' : ' times ');
  out = out.replace(/⊗/g, isId ? ' bintang bundar ' : ' circle times ');
  out = out.replace(/∇/g, isId ? ' nabla ' : ' nabla ');
  out = out.replace(/√/g, isId ? 'akar dari ' : 'square root of ');
  out = out.replace(/∠/g, isId ? 'sudut ' : 'angle ');
  out = out.replace(/⊥/g, isId ? ' tegak lurus ' : ' perpendicular to ');
  out = out.replace(/–|—/g, ', ');

  // Rapikan tanda baca & spasi berlebih
  out = out.replace(/\s+,/g, ',');
  out = out.replace(/\s+\./g, '.');
  out = out.replace(/\s{2,}/g, ' ').trim();

  return out;
}

/**
 * Memilih suara Web Speech API paling natural untuk bahasa target.
 */
export function selectBestVoice(
  voices: SpeechSynthesisVoice[],
  lang: SpeechLang
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;

  const prefix = lang.slice(0, 2).toLowerCase();
  const candidates = voices.filter((v) => v.lang.toLowerCase().startsWith(prefix));
  if (!candidates.length) return null;

  const rankVoice = (v: SpeechSynthesisVoice): number => {
    const name = v.name.toLowerCase();
    let score = 0;
    if (name.includes('natural')) score += 50;
    if (name.includes('neural')) score += 45;
    if (name.includes('google')) score += 40;
    if (name.includes('gadis') || name.includes('ardi') || name.includes('damayanti')) score += 35;
    if (name.includes('microsoft')) score += 25;
    if (v.lang.toLowerCase() === lang.toLowerCase()) score += 15;
    if (!v.localService) score += 10;
    return score;
  };

  return [...candidates].sort((a, b) => rankVoice(b) - rankVoice(a))[0];
}
