// Açık Matematik — v2 Prosedürel, Görsel & Hata Teşhisli SAT Matematik Sınav Motoru
import type { DiagramSpec } from './examDiagrams';

export type Difficulty = 1 | 2 | 3;

export interface Choice {
  text: string;
  diagnosis: string;
}

export interface GeneratedQuestion {
  id: string;
  unit: string;
  unitTitle: string;
  lessonId: string;
  difficulty: Difficulty;
  tag: string;
  prompt: string;
  diagram?: DiagramSpec;
  hint: string;
  choices: Choice[];
  answer: number;
  steps: string[];
  mistakeNote: string;
}

export class Rng {
  private s: number;
  constructor(seed: number) {
    this.s = seed >>> 0 || 123456789;
  }
  next(): number {
    this.s = (this.s + 0x6d2b79f5) | 0;
    let t = Math.imul(this.s ^ (this.s >>> 15), 1 | this.s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  int(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }
  pick<T>(arr: readonly T[]): T {
    return arr[Math.floor(this.next() * arr.length)];
  }
  shuffle<T>(arr: readonly T[]): T[] {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(this.next() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
}

export function hashSeed(code: string): number {
  let h = 2166136261;
  for (let i = 0; i < code.length; i++) {
    h ^= code.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function randomSeedCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = 'AM-';
  for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

const fmt = (n: number, d = 1) => {
  const r = Number(n.toFixed(d));
  return String(r === 0 ? 0 : r).replace('.', ',');
};

type Distractor = { val: number; diag: string };

function packChoices(
  rng: Rng,
  correctVal: number,
  distractors: Distractor[],
  unit: string,
  digits = 1,
): { choices: Choice[]; answer: number } {
  const u = unit ? ` ${unit}` : '';
  const correctStr = fmt(correctVal, digits) + u;
  const seen = new Set<string>([correctStr]);
  const wrongs: Choice[] = [];
  for (const d of distractors) {
    if (!Number.isFinite(d.val)) continue;
    const s = fmt(d.val, digits) + u;
    if (!seen.has(s)) {
      seen.add(s);
      wrongs.push({ text: s, diagnosis: d.diag });
    }
    if (wrongs.length === 3) break;
  }
  for (const m of [0.5, 2, 1.5, -1, 3, 1.25]) {
    if (wrongs.length === 3) break;
    const cand = correctVal === 0 ? m * 4 : correctVal * m;
    const s = fmt(cand, digits) + u;
    if (!seen.has(s)) {
      seen.add(s);
      wrongs.push({ text: s, diagnosis: 'İşlem adımında işaret veya katsayı hatası yaptın.' });
    }
  }
  const correctChoice: Choice = { text: correctStr, diagnosis: 'Doğru matematiksel akıl yürütme ve hesaplama!' };
  const all = rng.shuffle([correctChoice, ...wrongs.slice(0, 3)]);
  return { choices: all, answer: all.indexOf(correctChoice) };
}

function packTextChoices(
  rng: Rng,
  correctText: string,
  distractors: { text: string; diag: string }[],
): { choices: Choice[]; answer: number } {
  const correctChoice: Choice = { text: correctText, diagnosis: 'Doğru matematiksel akıl yürütme!' };
  const wrongs: Choice[] = distractors.slice(0, 3).map((d) => ({ text: d.text, diagnosis: d.diag }));
  const all = rng.shuffle([correctChoice, ...wrongs]);
  return { choices: all, answer: all.indexOf(correctChoice) };
}

type Generator = {
  id: string;
  unit: string;
  unitTitle: string;
  lessonId: string;
  difficulty: Difficulty;
  build: (rng: Rng) => Omit<GeneratedQuestion, 'id' | 'unit' | 'unitTitle' | 'lessonId' | 'difficulty'>;
};

export const GENERATORS: Generator[] = [
  // ── 1. MANTIK VE KÜMELER ────────────────────────────────────────────────
  {
    id: 'logic-imp',
    unit: 'mantik-ve-kumeler',
    unitTitle: 'Mantık ve Kümeler',
    lessonId: 'mantik-ve-kumeler/01-onermeler-ve-baglaclar',
    difficulty: 1,
    build: (rng) => {
      const cfg = rng.pick([
        { expr: '(1 \\Rightarrow 0) \\vee (0 \\Rightarrow 1)', ans: 1, w1: 0, why: '$1 \\Rightarrow 0 \\equiv 0$ ve $0 \\Rightarrow 1 \\equiv 1$; $0 \\vee 1 \\equiv 1$.' },
        { expr: '(1 \\Rightarrow 0) \\wedge (1 \\vee 0)', ans: 0, w1: 1, why: '$1 \\Rightarrow 0 \\equiv 0$ olduğundan $0 \\wedge 1 \\equiv 0$.' },
        { expr: '(0 \\Rightarrow 0) \\Leftrightarrow (1 \\wedge 1)', ans: 1, w1: 0, why: '$0 \\Rightarrow 0 \\equiv 1$ ve $1 \\wedge 1 \\equiv 1$; $1 \\Leftrightarrow 1 \\equiv 1$.' },
      ]);
      const { choices, answer } = packTextChoices(rng, cfg.ans === 1 ? '1 (Doğru)' : '0 (Yanlış)', [
        { text: cfg.w1 === 1 ? '1 (Doğru)' : '0 (Yanlış)', diag: '$0 \\Rightarrow 1 \\equiv 1$ ve $0 \\Rightarrow 0 \\equiv 1$ kurallarını unutma; koşullu önerme yalnızca $1 \\Rightarrow 0$’da yanlıştır!' },
        { text: 'Belirsiz', diag: 'Önerme mantığında her bileşik önermenin kesin bir doğruluk değeri ($0$ veya $1$) vardır.' },
        { text: 'Totoloji değildir', diag: 'Sayısal sabitlerden oluşan bu ifadenin tek bir doğruluk değeri vardır.' },
      ]);
      return {
        tag: 'Bileşik Önerme Doğruluk Değeri',
        prompt: `$${cfg.expr}$ bileşik önermesinin doğruluk değeri aşağıdakilerden hangisidir?`,
        hint: 'Koşullu önerme ($p \\Rightarrow q$) yalnızca $1 \\Rightarrow 0$ durumunda $0$ olur.',
        choices,
        answer,
        steps: [cfg.why],
        mistakeNote: '$p \\Rightarrow q \\equiv p’ \\vee q$ özdeşliğini kullanmak hata riskini sıfırlar.',
      };
    },
  },
  {
    id: 'logic-venn',
    unit: 'mantik-ve-kumeler',
    unitTitle: 'Mantık ve Kümeler',
    lessonId: 'mantik-ve-kumeler/03-kumeler-ve-venn-diyagramlari',
    difficulty: 2,
    build: (rng) => {
      const a = rng.int(10, 20);
      const b = rng.int(10, 18);
      const inter = rng.int(3, Math.min(a, b) - 2);
      const uni = a + b - inter;
      const { choices, answer } = packChoices(
        rng,
        uni,
        [
          { val: a + b, diag: 'Kesişimi ($s(A \\cap B)$) iki kez saydın; bir kez çıkarmalısın!' },
          { val: a + b - 2 * inter, diag: 'Kesişimi iki kez çıkararak yalnızca simetrik farkı ($A \\Delta B$) buldun!' },
          { val: a + b + inter, diag: 'Kesişimi çıkarmak yerine topladın!' },
        ],
        'eleman',
        0,
      );
      return {
        tag: 'İçerme–Dışlama İlkesi s(A ∪ B)',
        diagram: { type: 'venn-ab', a, b, inter },
        prompt: `İki küme için $s(A) = ${a}$, $s(B) = ${b}$ ve $s(A \\cap B) = ${inter}$ veriliyor. $s(A \\cup B)$ kaçtır?`,
        hint: '$s(A \\cup B) = s(A) + s(B) - s(A \\cap B)$.',
        choices,
        answer,
        steps: [`$s(A \\cup B) = ${a} + ${b} - ${inter} = ${uni}$.`],
        mistakeNote: 'Ortak elemanlar iki kümede de sayıldığı için $s(A \\cap B)$ bir kez çıkarılır.',
      };
    },
  },
  {
    id: 'logic-subset',
    unit: 'mantik-ve-kumeler',
    unitTitle: 'Mantık ve Kümeler',
    lessonId: 'mantik-ve-kumeler/03-kumeler-ve-venn-diyagramlari',
    difficulty: 3,
    build: (rng) => {
      const n = rng.pick([4, 5, 6, 7]);
      const proper = Math.pow(2, n) - 1;
      const { choices, answer } = packChoices(
        rng,
        proper,
        [
          { val: Math.pow(2, n), diag: 'Tüm alt kümeleri ($2^n$) buldun; öz alt kümede kümenin kendisi ($1$) çıkarılır!' },
          { val: Math.pow(2, n) - 2, diag: 'Boş kümeyi de çıkardın; boş küme bir öz alt kümedir!' },
          { val: 2 * n, diag: '$2^n$ yerine $2n$ hesapladın!' },
        ],
        '',
        0,
      );
      return {
        tag: 'Öz Alt Küme Sayısı (2ⁿ − 1)',
        prompt: `$n = ${n}$ elemanlı bir $A$ kümesinin kendisi hariç (**öz alt küme**) sayısı kaçtır?`,
        hint: 'Toplam alt küme $= 2^n$, öz alt küme $= 2^n - 1$.',
        choices,
        answer,
        steps: [`$2^{${n}} - 1 = ${Math.pow(2, n)} - 1 = ${proper}$.`],
        mistakeNote: 'Boş küme ($\\emptyset$) her kümenin alt kümesidir; öz alt kümede sadece kümenin kendisi hariç tutulur.',
      };
    },
  },

  // ── 2. SAYI SİSTEMLERİ VE SAYILAR TEORİSİ ───────────────────────────────
  {
    id: 'num-mod',
    unit: 'sayilar-ve-bolunebilme',
    unitTitle: 'Sayı Sistemleri ve Sayılar Teorisi',
    lessonId: 'sayilar-ve-bolunebilme/03-ebob-ekok-ve-moduler-aritmetik',
    difficulty: 1,
    build: (rng) => {
      const m = rng.pick([5, 6, 7, 8, 9]);
      const a = rng.int(23, 65);
      const r = a % m;
      const { choices, answer } = packChoices(
        rng,
        r,
        [
          { val: (r + 1) % m, diag: 'Bölme kalanını $1$ fazla buldun.' },
          { val: (r + m - 1) % m, diag: 'Bölme kalanını $1$ eksik buldun.' },
          { val: Math.floor(a / m), diag: 'Kalanı değil, tam bölümü ($\\lfloor a/m \\rfloor$) seçtin!' },
        ],
        '',
        0,
      );
      return {
        tag: 'Modüler Aritmetik Kalan Hesabı',
        diagram: { type: 'mod-clock', m, a },
        prompt: `$${a} \\equiv x \\pmod{${m}}$ denkliğini sağlayan en küçük doğal sayı $x$ ($0 \\le x < ${m}$) kaçtır?`,
        hint: `$${a}$ sayısını $${m}$’ye böl ve kalanı al.`,
        choices,
        answer,
        steps: [`$${a} = ${Math.floor(a / m)} \\times ${m} + ${r} \\Rightarrow x = ${r}$.`],
        mistakeNote: 'Modüler aritmetikte $x$ her zaman bölmeden elde edilen kalandır.',
      };
    },
  },
  {
    id: 'num-divcount',
    unit: 'sayilar-ve-bolunebilme',
    unitTitle: 'Sayı Sistemleri ve Sayılar Teorisi',
    lessonId: 'sayilar-ve-bolunebilme/02-asal-sayilar-ve-bolunebilme',
    difficulty: 2,
    build: (rng) => {
      const cfg = rng.pick([
        { n: 72, fac: '2^3 \\cdot 3^2', ans: 12, w1: 6, w2: 5, w3: 24 },
        { n: 120, fac: '2^3 \\cdot 3^1 \\cdot 5^1', ans: 16, w1: 8, w2: 6, w3: 32 },
        { n: 180, fac: '2^2 \\cdot 3^2 \\cdot 5^1', ans: 18, w1: 9, w2: 12, w3: 36 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.ans,
        [
          { val: cfg.w1, diag: 'Asal çarpanların üslerine $1$ eklemeyi unuttun!' },
          { val: cfg.w2, diag: 'Üsleri çarpmak yerine topladın!' },
          { val: cfg.w3, diag: 'Negatif bölenleri de ekleyerek tüm tam sayı bölenlerini ($2 \\times \\text{PBS}$) buldun!' },
        ],
        'bölen',
        0,
      );
      return {
        tag: 'Pozitif Tam Bölen Sayısı (PBS)',
        prompt: `$${cfg.n}$ sayısının kaç tane **pozitif tam sayı böleni** vardır?`,
        hint: 'Asal çarpanlarına ayır ($p^a q^b \\dots$) ve üsleri $1$ artırıp çarp: $(a+1)(b+1)\\dots$.',
        choices,
        answer,
        steps: [`$${cfg.n} = ${cfg.fac} \\Rightarrow \\text{PBS} = ${cfg.ans}$.`],
        mistakeNote: 'Her asal çarpanın $0$. kuvveti ($p^0 = 1$) de dahil edildiği için üslere $+1$ eklenir.',
      };
    },
  },
  {
    id: 'num-gcdlcm',
    unit: 'sayilar-ve-bolunebilme',
    unitTitle: 'Sayı Sistemleri ve Sayılar Teorisi',
    lessonId: 'sayilar-ve-bolunebilme/03-ebob-ekok-ve-moduler-aritmetik',
    difficulty: 3,
    build: (rng) => {
      const cfg = rng.pick([
        { a: 24, b: 36, gcd: 12, lcm: 72 },
        { a: 18, b: 30, gcd: 6, lcm: 90 },
        { a: 20, b: 28, gcd: 4, lcm: 140 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.lcm,
        [
          { val: cfg.a * cfg.b, diag: '$a \\cdot b$ çarpımını EBOB’a bölmeyi unuttun!' },
          { val: cfg.gcd, diag: 'EKOK yerine EBOB’u seçtin!' },
          { val: cfg.lcm / 2, diag: 'Ortak çarpan hesabında yarıya böldün.' },
        ],
        '',
        0,
      );
      return {
        tag: 'EBOB · EKOK = a · b Özdeşliği',
        prompt: `İki pozitif tam sayı $${cfg.a}$ ve $${cfg.b}$ için $\\text{EBOB}(${cfg.a}, ${cfg.b}) = ${cfg.gcd}$ olduğuna göre $\\text{EKOK}(${cfg.a}, ${cfg.b})$ kaçtır?`,
        hint: '$\\text{EKOK}(a, b) = (a \\cdot b) / \\text{EBOB}(a, b)$.',
        choices,
        answer,
        steps: [`$\\text{EKOK} = \\dfrac{${cfg.a} \\times ${cfg.b}}{${cfg.gcd}} = ${cfg.lcm}$.`],
        mistakeNote: 'İki sayının çarpımı daima EBOB ile EKOK’unun çarpımına eşittir.',
      };
    },
  },

  // ── 3. DENKLEMLER, EŞİTSİZLİKLER VE MUTLAK DEĞER ───────────────────────
  {
    id: 'eq-disc',
    unit: 'denklemler-ve-esitsizlikler',
    unitTitle: 'Denklemler, Eşitsizlikler ve Mutlak Değer',
    lessonId: 'denklemler-ve-esitsizlikler/02-ikinci-derece-denklemler-ve-diskriminant',
    difficulty: 1,
    build: (rng) => {
      const a = rng.pick([1, 2]);
      const b = rng.pick([-6, -4, 4, 6]);
      const c = rng.pick([2, 3, 5]);
      const disc = b * b - 4 * a * c;
      const { choices, answer } = packChoices(
        rng,
        disc,
        [
          { val: b * b + 4 * a * c, diag: '$b^2 - 4ac$ yerine $b^2 + 4ac$ hesapladın!' },
          { val: b * b - 2 * a * c, diag: '$4ac$ yerine $2ac$ aldın!' },
          { val: -b * b - 4 * a * c, diag: 'Negatif $b$’nin karesini eksi aldın ($b^2$ daima pozitiftir!).' },
        ],
        '',
        0,
      );
      return {
        tag: 'Diskriminant Hesabı (Δ = b² − 4ac)',
        diagram: { type: 'quad-parab', a, b, c, disc },
        prompt: `$${a === 1 ? '' : a}x^2 ${b >= 0 ? '+' : '-'} ${Math.abs(b)}x + ${c} = 0$ denkleminin diskriminantı ($\\Delta$) kaçtır?`,
        hint: '$\\Delta = b^2 - 4ac$.',
        choices,
        answer,
        steps: [`$\\Delta = (${b})^2 - 4(${a})(${c}) = ${b * b} - ${4 * a * c} = ${disc}$.`],
        mistakeNote: '$\\Delta > 0$ iki reel kök, $\\Delta = 0$ çift katlı kök, $\\Delta < 0$ reel kök yok.',
      };
    },
  },
  {
    id: 'eq-vieta',
    unit: 'denklemler-ve-esitsizlikler',
    unitTitle: 'Denklemler, Eşitsizlikler ve Mutlak Değer',
    lessonId: 'denklemler-ve-esitsizlikler/02-ikinci-derece-denklemler-ve-diskriminant',
    difficulty: 2,
    build: (rng) => {
      const r1 = rng.pick([2, 3, 4]);
      const r2 = rng.pick([5, 6, 7]);
      const sum = r1 + r2;
      const prod = r1 * r2;
      const sqSum = r1 * r1 + r2 * r2;
      const { choices, answer } = packChoices(
        rng,
        sqSum,
        [
          { val: sum * sum, diag: '$(x_1 + x_2)^2 = x_1^2 + x_2^2 + 2x_1x_2$’dir; $2x_1x_2$ çıkarmayı unuttun!' },
          { val: sum * sum + 2 * prod, diag: '$2x_1x_2$ çıkarmak yerine topladın!' },
          { val: sum * sum - prod, diag: '$2x_1x_2$ yerine yalnızca $x_1x_2$ çıkardın!' },
        ],
        '',
        0,
      );
      return {
        tag: 'Vieta Formülleri: x₁² + x₂²',
        prompt: `$x^2 - ${sum}x + ${prod} = 0$ denkleminin kökleri $x_1$ ve $x_2$ olduğuna göre $x_1^2 + x_2^2$ toplamı kaçtır?`,
        hint: '$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2 x_1 x_2$.',
        choices,
        answer,
        steps: [
          `Vieta: $x_1 + x_2 = ${sum}$ ve $x_1 x_2 = ${prod}$.`,
          `$x_1^2 + x_2^2 = ${sum}^2 - 2(${prod}) = ${sum * sum} - ${2 * prod} = ${sqSum}$.`,
        ],
        mistakeNote: 'Kökleri tek tek bulmadan simetrik ifadeleri doğrudan Vieta ile hesaplayabilirsin.',
      };
    },
  },
  {
    id: 'eq-abs',
    unit: 'denklemler-ve-esitsizlikler',
    unitTitle: 'Denklemler, Eşitsizlikler ve Mutlak Değer',
    lessonId: 'denklemler-ve-esitsizlikler/03-esitsizlikler-ve-mutlak-deger',
    difficulty: 3,
    build: (rng) => {
      const c = rng.int(1, 5);
      const r = rng.int(3, 6);
      const count = 2 * r - 1;
      const { choices, answer } = packChoices(
        rng,
        count,
        [
          { val: 2 * r + 1, diag: 'Kesin küçüktür ($<$) olduğu için uç noktalar dahil değildir!' },
          { val: r, diag: 'Yalnızca merkezin sağ tarafındaki tam sayıları saydın!' },
          { val: 2 * r, diag: 'Açık aralıkta $(a, b)$ tam sayı adedi $b - a - 1$’dir.' },
        ],
        'tam sayı',
        0,
      );
      return {
        tag: 'Mutlak Değer Eşitsizliği Tam Sayı Adedi',
        prompt: `$|x - ${c}| < ${r}$ eşitsizliğini sağlayan kaç farklı **$x$ tam sayısı** vardır?`,
        hint: `$-${r} < x - ${c} < ${r} \\Rightarrow ${c - r} < x < ${c + r}$.`,
        choices,
        answer,
        steps: [
          `Çözüm aralığı: $(${c - r},\\ ${c + r})$ açık aralığı.`,
          `Tam sayı adedi: $(${c + r}) - (${c - r}) - 1 = ${count}$.`,
        ],
        mistakeNote: '$|x - c| < r$ merkez $c$’ye uzaklığı $r$’den küçük olan noktalar kümesidir.',
      };
    },
  },

  // ── 4. FONKSİYONLAR VE DÖNÜŞÜMLER ───────────────────────────────────────
  {
    id: 'func-comp',
    unit: 'fonksiyonlar',
    unitTitle: 'Fonksiyonlar ve Dönüşümler',
    lessonId: 'fonksiyonlar/02-bileske-ve-ters-fonksiyon',
    difficulty: 1,
    build: (rng) => {
      const x = rng.int(2, 5);
      const a = rng.pick([2, 3]);
      const b = rng.pick([1, 2, 4]);
      const gx = x + b;
      const fgx = a * gx - 1;
      const gfx = a * x - 1 + b;
      const { choices, answer } = packChoices(
        rng,
        fgx,
        [
          { val: gfx, diag: 'Sırayı karıştırıp $(g \\circ f)(x)$ hesapladın; önce sağdaki $g(x)$ uygulanır!' },
          { val: gx, diag: 'Yalnızca içteki $g(x)$’i bulup $f$’ye koymayı unuttun!' },
          { val: a * x - 1, diag: 'Yalnızca $f(x)$’i hesapladın!' },
        ],
        '',
        0,
      );
      return {
        tag: 'Bileşke Fonksiyon (f ∘ g)(x)',
        diagram: { type: 'func-comp', x, gExpr: `x + ${b}`, fExpr: `${a}u − 1` },
        prompt: `$f(x) = ${a}x - 1$ ve $g(x) = x + ${b}$ veriliyor. $(f \\circ g)(${x})$ değeri kaçtır?`,
        hint: 'Önce içerideki $g(x)$’i bul, sonucu $f$’nin içine yaz: $f(g(x))$.',
        choices,
        answer,
        steps: [
          `$g(${x}) = ${x} + ${b} = ${gx}$.`,
          `$f(${gx}) = ${a}(${gx}) - 1 = ${fgx}$.`,
        ],
        mistakeNote: 'Bileşke işleminde değişme özelliği yoktur: genelde $f(g(x)) \\neq g(f(x))$.',
      };
    },
  },
  {
    id: 'func-inv',
    unit: 'fonksiyonlar',
    unitTitle: 'Fonksiyonlar ve Dönüşümler',
    lessonId: 'fonksiyonlar/02-bileske-ve-ters-fonksiyon',
    difficulty: 2,
    build: (rng) => {
      const a = rng.pick([2, 3, 4]);
      const b = rng.pick([3, 5, 7]);
      const ans = rng.int(2, 6);
      const y = a * ans + b;
      const { choices, answer } = packChoices(
        rng,
        ans,
        [
          { val: a * y + b, diag: '$f^{-1}(y)$ yerine doğrudan $f(y)$ hesapladın!' },
          { val: (y + b) / a, diag: '$+b$’yi karşıya geçirirken işaret değiştirmeyi unuttun!' },
          { val: y - b, diag: 'Sonucu $a$ katsayısına bölmeyi unuttun!' },
        ],
        '',
        0,
      );
      return {
        tag: 'Ters Fonksiyon Değeri f⁻¹(y)',
        prompt: `$f(x) = ${a}x + ${b}$ birebir ve örten fonksiyonu için $f^{-1}(${y})$ kaçtır?`,
        hint: '$f^{-1}(y) = x \\iff f(x) = y$ denklemini çöz!',
        choices,
        answer,
        steps: [`$${a}x + ${b} = ${y} \\Rightarrow ${a}x = ${y - b} \\Rightarrow x = ${ans}$.`],
        mistakeNote: 'Ters fonksiyonun kuralını yazmadan doğrudan $f(x) = y$ çözmek en hızlı yoldur.',
      };
    },
  },
  {
    id: 'func-shift',
    unit: 'fonksiyonlar',
    unitTitle: 'Fonksiyonlar ve Dönüşümler',
    lessonId: 'fonksiyonlar/03-grafik-oteleme-simetri-ve-olcekleme',
    difficulty: 3,
    build: (rng) => {
      const h = rng.int(2, 5);
      const k = rng.int(1, 4);
      const { choices, answer } = packTextChoices(
        rng,
        `${h} birim SAĞA ve ${k} birim YUKARI`,
        [
          { text: `${h} birim SOLA ve ${k} birim YUKARI`, diag: 'Parantez içindeki $x - h$ grafiği sola değil SAĞA öteler!' },
          { text: `${h} birim SAĞA ve ${k} birim AŞAĞI`, diag: 'Dışarıdaki $+k$ grafiği aşağı değil YUKARI öteler!' },
          { text: `${h} birim SOLA ve ${k} birim AŞAĞI`, diag: 'Her iki öteleme yönünü de ters aldın.' },
        ],
      );
      return {
        tag: 'Grafik Öteleme Dönüşümü',
        prompt: `$y = f(x)$ grafiğinden $y = f(x - ${h}) + ${k}$ grafiğini elde etmek için eğri nasıl ötelenmelidir?`,
        hint: 'İçerideki $(-h)$ sağa, dışarıdaki $(+k)$ yukarı öteler.',
        choices,
        answer,
        steps: [`$x \\to x - ${h}$: ${h} birim sağa; $+${k}$: ${k} birim yukarı.`],
        mistakeNote: 'Yatay dönüşümler sezgisel olarak ters yönde, dikey dönüşümler ise işaretle aynı yönde çalışır.',
      };
    },
  },

  // ── 5. POLİNOMLAR VE PARABOL ────────────────────────────────────────────
  {
    id: 'poly-rem',
    unit: 'polinomlar-ve-parabol',
    unitTitle: 'Polinomlar ve Parabol',
    lessonId: 'polinomlar-ve-parabol/01-polinomlar-ve-kalan-teoremi',
    difficulty: 1,
    build: (rng) => {
      const a = rng.pick([1, 2, 3]);
      const k = rng.pick([2, 3, 4]);
      const rem = a * a * a - k * a + 5;
      const { choices, answer } = packChoices(
        rng,
        rem,
        [
          { val: (-a) * (-a) * (-a) - k * (-a) + 5, diag: '$(x - a)$ için $x = -a$ değil, $x = +a$ yerine yazılır!' },
          { val: 5, diag: '$P(0)$ sabit terimini seçtin; kalan $P(a)$’dır!' },
          { val: rem + k * a, diag: `$-${k}x$ terimini hesaplamayı unuttun!` },
        ],
        '',
        0,
      );
      return {
        tag: 'Polinom Kalan Teoremi P(a)',
        diagram: { type: 'poly-rem', a, polyStr: `x³ − ${k}x + 5` },
        prompt: `$P(x) = x^3 - ${k}x + 5$ polinomunun $(x - ${a})$ ile bölümünden kalan kaçtır?`,
        hint: 'Böleni sıfırlayan $x = a$ değerini $P(x)$’te yerine yaz: $\\text{Kalan} = P(a)$.',
        choices,
        answer,
        steps: [`$P(${a}) = ${a}^3 - ${k}(${a}) + 5 = ${a * a * a} - ${k * a} + 5 = ${rem}$.`],
        mistakeNote: 'Uzun bölme yapmadan $(x - a)$ ile bölümünden kalan her zaman $P(a)$’dır.',
      };
    },
  },
  {
    id: 'poly-vertex',
    unit: 'polinomlar-ve-parabol',
    unitTitle: 'Polinomlar ve Parabol',
    lessonId: 'polinomlar-ve-parabol/03-parabol-tepe-noktasi-ve-optimizasyon',
    difficulty: 2,
    build: (rng) => {
      const r = rng.int(2, 5);
      const k = rng.int(1, 7);
      const b = -2 * r;
      const c = r * r + k;
      const { choices, answer } = packChoices(
        rng,
        k,
        [
          { val: r, diag: 'Parabolün en küçük değerini ($k$) değil, o değerin alındığı $x = r$ apsisini buldun!' },
          { val: c, diag: 'Parabolün $y$-eksenini kestiği $c = f(0)$ noktasını seçtin!' },
          { val: -k, diag: 'Tepe noktası ordinatında işaret hatası yaptın.' },
        ],
        '',
        0,
      );
      return {
        tag: 'Parabol En Küçük Değer (Tepe Noktası k)',
        prompt: `$f(x) = x^2 ${b}x + ${c}$ parabolünün alabileceği **en küçük değer** kaçtır?`,
        hint: 'Önce $r = -b/(2a)$, sonra en küçük değer $k = f(r)$.',
        choices,
        answer,
        steps: [
          `$r = -(${b})/2 = ${r}$.`,
          `$k = f(${r}) = ${r}^2 - ${2 * r}(${r}) + ${c} = ${k}$.`,
        ],
        mistakeNote: 'Kolları yukarı ($a > 0$) parabol en küçük değerini tepe noktasının ordinatı $k = f(r)$’de alır.',
      };
    },
  },
  {
    id: 'poly-opt',
    unit: 'polinomlar-ve-parabol',
    unitTitle: 'Polinomlar ve Parabol',
    lessonId: 'polinomlar-ve-parabol/03-parabol-tepe-noktasi-ve-optimizasyon',
    difficulty: 3,
    build: (rng) => {
      const L = rng.pick([20, 24, 32, 40]);
      const maxArea = (L * L) / 8;
      const { choices, answer } = packChoices(
        rng,
        maxArea,
        [
          { val: (L / 4) * (L / 4), diag: 'Bir kenarın duvar olduğunu unutup 4 kenarlı kare alanı hesapladın!' },
          { val: L / 4, diag: 'Maksimum alanı değil, kısa kenar uzunluğu $x = L/4$’ü buldun!' },
          { val: (L * L) / 4, diag: '$A(x) = x(L - 2x)$ tepe noktasında $2$ çarpanını unuttun!' },
        ],
        'm²',
        0,
      );
      return {
        tag: 'Parabolle Alan Optimizasyonu',
        prompt: `Bir kenarı düz bir duvar olan dikdörtgen bahçenin diğer $3$ kenarı toplam $${L}\\ \\text{m}$ telle çevrilecektir ($A(x) = x(${L} - 2x)$). Elde edilebilecek **en büyük alan** kaç $\\text{m}^2$’dir?`,
        hint: '$A(x) = -2x^2 + Lx$ parabolünün tepe noktası $r = L/4$’tedir.',
        choices,
        answer,
        steps: [
          `$r = -${L} / (2 \\cdot (-2)) = ${L / 4}\\ \\text{m}$.`,
          `$A_{\\max} = ${L / 4} \\times (${L} - ${L / 2}) = ${maxArea}\\ \\text{m}^2$.`,
        ],
        mistakeNote: 'İkinci derece optimizasyon problemleri türeve gerek kalmadan parabolün tepe noktasıyla çözülür.',
      };
    },
  },

  // ── 6. ÜSTEL VE LOGARİTMİK FONKSİYONLAR ─────────────────────────────────
  {
    id: 'log-eval',
    unit: 'ustel-ve-logaritma',
    unitTitle: 'Üstel ve Logaritmik Fonksiyonlar',
    lessonId: 'ustel-ve-logaritma/02-logaritma-ozellikleri-ve-taban-degisimi',
    difficulty: 1,
    build: (rng) => {
      const cfg = rng.pick([
        { b: 2, p: 4, x: 16 },
        { b: 2, p: 5, x: 32 },
        { b: 3, p: 3, x: 27 },
        { b: 3, p: 4, x: 81 },
        { b: 5, p: 3, x: 125 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.p,
        [
          { val: cfg.x / cfg.b, diag: 'Logaritma bölme değil, tabanın kaçıncı kuvveti olduğunu sorar!' },
          { val: cfg.p + 1, diag: 'Kuvvet sayımında $1$ fazla aldın.' },
          { val: cfg.p - 1, diag: 'Kuvvet sayımında $1$ eksik aldın.' },
        ],
        '',
        0,
      );
      return {
        tag: 'Temel Logaritma Değeri',
        diagram: { type: 'log-curve', base: cfg.b, x: cfg.x },
        prompt: `$\\log_{${cfg.b}}(${cfg.x})$ ifadesinin sayısal değeri kaçtır?`,
        hint: `$${cfg.b}^y = ${cfg.x}$ denklemini sağlayan $y$ kuvvetini bul.`,
        choices,
        answer,
        steps: [`$${cfg.b}^{${cfg.p}} = ${cfg.x} \\Rightarrow \\log_{${cfg.b}}(${cfg.x}) = ${cfg.p}$.`],
        mistakeNote: 'Logaritma daima "tabanın kaçıncı kuvveti?" sorusunun yanıtıdır.',
      };
    },
  },
  {
    id: 'log-prod',
    unit: 'ustel-ve-logaritma',
    unitTitle: 'Üstel ve Logaritmik Fonksiyonlar',
    lessonId: 'ustel-ve-logaritma/02-logaritma-ozellikleri-ve-taban-degisimi',
    difficulty: 2,
    build: (rng) => {
      const cfg = rng.pick([
        { b: 6, x1: 4, x2: 9, ans: 2 },
        { b: 10, x1: 25, x2: 40, ans: 3 },
        { b: 2, x1: 6, x2: 3, sub: true, ans: 1 },
      ]);
      const isSub = Boolean((cfg as { sub?: boolean }).sub);
      const { choices, answer } = packChoices(
        rng,
        cfg.ans,
        [
          { val: cfg.ans + 1, diag: 'Taban kuvvetini bir fazla hesapladın.' },
          { val: isSub ? cfg.x1 - cfg.x2 : cfg.x1 + cfg.x2, diag: 'Logaritmalar toplanırken içler toplanmaz, ÇARPILIR!' },
          { val: cfg.ans * 2, diag: 'Kuvveti 2 ile çarptın.' },
        ],
        '',
        0,
      );
      return {
        tag: 'Logaritma Toplam/Fark Kuralı',
        prompt: `$\\log_{${cfg.b}}(${cfg.x1}) ${isSub ? '-' : '+'} \\log_{${cfg.b}}(${cfg.x2})$ işleminin sonucu kaçtır?`,
        hint: isSub ? '$\\log_a x - \\log_a y = \\log_a(x/y)$' : '$\\log_a x + \\log_a y = \\log_a(x \\cdot y)$',
        choices,
        answer,
        steps: [
          isSub
            ? `$\\log_{${cfg.b}}(${cfg.x1}/${cfg.x2}) = \\log_{${cfg.b}}(${cfg.x1 / cfg.x2}) = ${cfg.ans}$.`
            : `$\\log_{${cfg.b}}(${cfg.x1} \\cdot ${cfg.x2}) = \\log_{${cfg.b}}(${cfg.x1 * cfg.x2}) = ${cfg.ans}$.`,
        ],
        mistakeNote: 'Aynı tabandaki logaritmaların toplamı çarpıma, farkı bölme işlemine dönüşür.',
      };
    },
  },
  {
    id: 'log-rule72',
    unit: 'ustel-ve-logaritma',
    unitTitle: 'Üstel ve Logaritmik Fonksiyonlar',
    lessonId: 'ustel-ve-logaritma/03-ustel-logaritmik-denklemler-ve-uygulamalar',
    difficulty: 3,
    build: (rng) => {
      const r = rng.pick([4, 6, 8, 9, 12]);
      const t = 72 / r;
      const { choices, answer } = packChoices(
        rng,
        t,
        [
          { val: 100 / r, diag: 'Basit faiz ($100/r$) kullandın; bileşik büyümede 72 Kuralı ($72/r$) geçerlidir!' },
          { val: r, diag: 'Yıl yerine faiz oranını seçtin.' },
          { val: t * 2, diag: '4 katına çıkma süresini buldun!' },
        ],
        'yıl',
        0,
      );
      return {
        tag: 'Bileşik Büyüme: 72 Kuralı',
        prompt: `Yıllık $\\%${r}$ bileşik büyüme hızıyla artan bir birikim, **72 Kuralı’na** göre yaklaşık kaç yılda **2 katına** çıkar?`,
        hint: '$t_{\\text{2 kat}} \\approx 72 / r$.',
        choices,
        answer,
        steps: [`$t \\approx \\dfrac{72}{${r}} = ${t}\\ \\text{yıl}$.`],
        mistakeNote: '72 Kuralı $\\ln 2 \\approx 0{,}693$ sabitinin pratik yakınsamasıdır.',
      };
    },
  },

  // ── 7. TRİGONOMETRİ VE BİRİM ÇEMBER ─────────────────────────────────────
  {
    id: 'trig-pyth',
    unit: 'trigonometri',
    unitTitle: 'Trigonometri ve Birim Çember',
    lessonId: 'trigonometri/01-birim-cember-ve-trigonometrik-oranlar',
    difficulty: 1,
    build: (rng) => {
      const cfg = rng.pick([
        { s: 0.6, c: 0.8, deg: 37 },
        { s: 0.8, c: 0.6, deg: 53 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.c,
        [
          { val: Number((1 - cfg.s).toFixed(1)), diag: '$\\sin\\theta + \\cos\\theta = 1$ değil, $\\sin^2\\theta + \\cos^2\\theta = 1$’dir!' },
          { val: Number((cfg.c * cfg.c).toFixed(2)), diag: '$\\cos^2\\theta$ değerini buldun; karekök almayı unuttun!' },
          { val: cfg.s, diag: '$\\sin\\theta$ değerini tekrar seçtin.' },
        ],
        '',
        1,
      );
      return {
        tag: 'Birim Çember Pisagor Özdeşliği',
        diagram: { type: 'unit-circ', deg: cfg.deg },
        prompt: `Dar açı ($0 < \\theta < 90^\\circ$) için $\\sin\\theta = ${fmt(cfg.s, 1)}$ olduğuna göre $\\cos\\theta$ değeri kaçtır?`,
        hint: '$\\cos\\theta = \\sqrt{1 - \\sin^2\\theta}$.',
        choices,
        answer,
        steps: [`$\\cos\\theta = \\sqrt{1 - ${fmt(cfg.s, 1)}^2} = \\sqrt{${fmt(1 - cfg.s * cfg.s, 2)}} = ${fmt(cfg.c, 1)}$.`],
        mistakeNote: '3–4–5 dik üçgeni ($0{,}6$–$0{,}8$–$1$) birim çemberin en hızlı dostudur.',
      };
    },
  },
  {
    id: 'trig-double',
    unit: 'trigonometri',
    unitTitle: 'Trigonometri ve Birim Çember',
    lessonId: 'trigonometri/02-toplam-fark-yarim-aci-ozdeslikleri',
    difficulty: 2,
    build: (rng) => {
      const cfg = rng.pick([
        { s: 0.6, c: 0.8, ans: 0.96 },
        { s: 0.8, c: 0.6, ans: 0.96 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.ans,
        [
          { val: Number((2 * cfg.s).toFixed(2)), diag: '$\\sin(2\\alpha) = 2\\sin\\alpha$ değildir! $\\sin(2\\alpha) = 2\\sin\\alpha\\cos\\alpha$’dır (ve sinüs asla $1$’i geçemez!).' },
          { val: Number((cfg.s * cfg.c).toFixed(2)), diag: 'Öndeki $2$ çarpanını unuttun!' },
          { val: Number((cfg.c * cfg.c - cfg.s * cfg.s).toFixed(2)), diag: '$\\sin(2\\alpha)$ yerine $\\cos(2\\alpha)$ hesapladın!' },
        ],
        '',
        2,
      );
      return {
        tag: 'Yarım Açı Özdeşliği sin(2α)',
        prompt: `Dar açı $\\alpha$ için $\\sin\\alpha = ${fmt(cfg.s, 1)}$ ve $\\cos\\alpha = ${fmt(cfg.c, 1)}$ veriliyor. $\\sin(2\\alpha)$ kaçtır?`,
        hint: '$\\sin(2\\alpha) = 2\\sin\\alpha\\cos\\alpha$.',
        choices,
        answer,
        steps: [`$\\sin(2\\alpha) = 2 \\times ${fmt(cfg.s, 1)} \\times ${fmt(cfg.c, 1)} = ${fmt(cfg.ans, 2)}$.`],
        mistakeNote: 'Yarım açı formülünde $2$ çarpanını ve $\\cos\\alpha$’yı asla unutma.',
      };
    },
  },
  {
    id: 'trig-coslaw',
    unit: 'trigonometri',
    unitTitle: 'Trigonometri ve Birim Çember',
    lessonId: 'trigonometri/03-ters-trigonometri-sinus-kosinus-teoremleri',
    difficulty: 3,
    build: (rng) => {
      const cfg = rng.pick([
        { a: 3, b: 5, deg: 120, cos: -0.5, c: 7 },
        { a: 5, b: 8, deg: 60, cos: 0.5, c: 7 },
        { a: 3, b: 8, deg: 60, cos: 0.5, c: 7 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.c,
        [
          { val: cfg.c * cfg.c, diag: '$c^2$ değerini buldun; karekök almayı unuttun!' },
          { val: Number(Math.sqrt(cfg.a * cfg.a + cfg.b * cfg.b).toFixed(1)), diag: '$-2ab\\cos C$ terimini unutup doğrudan Pisagor yaptın!' },
          { val: Number(Math.sqrt(cfg.a * cfg.a + cfg.b * cfg.b + 2 * cfg.a * cfg.b * cfg.cos).toFixed(1)), diag: '$-2ab\\cos C$ işaretini artı aldın!' },
        ],
        '',
        0,
      );
      return {
        tag: 'Kosinüs Teoremi (c² = a² + b² − 2ab cos C)',
        prompt: `Bir $ABC$ üçgeninde $a = ${cfg.a}$, $b = ${cfg.b}$ ve aradaki açı $C = ${cfg.deg}^\\circ$ ($\\cos ${cfg.deg}^\\circ = ${fmt(cfg.cos, 1)}$) ise $c$ kenarının uzunluğu kaçtır?`,
        hint: '$c^2 = a^2 + b^2 - 2ab\\cos C$.',
        choices,
        answer,
        steps: [
          `$c^2 = ${cfg.a}^2 + ${cfg.b}^2 - 2(${cfg.a})(${cfg.b})(${fmt(cfg.cos, 1)}) = ${cfg.c * cfg.c}$.`,
          `$c = \\sqrt{${cfg.c * cfg.c}} = ${cfg.c}$.`,
        ],
        mistakeNote: 'Geniş açıda ($120^\\circ$) $\\cos C$ negatif olduğundan $-2ab\\cos C$ terimi pozitif katkı yapar.',
      };
    },
  },

  // ── 8. DİZİLER, SERİLER VE YAKINSAKLIK ──────────────────────────────────
  {
    id: 'seq-arith',
    unit: 'diziler-ve-seriler',
    unitTitle: 'Diziler, Seriler ve Yakınsaklık',
    lessonId: 'diziler-ve-seriler/01-aritmetik-ve-geometrik-diziler',
    difficulty: 1,
    build: (rng) => {
      const a1 = rng.int(2, 7);
      const d = rng.int(3, 6);
      const n = rng.pick([8, 10, 12]);
      const an = a1 + (n - 1) * d;
      const { choices, answer } = packChoices(
        rng,
        an,
        [
          { val: a1 + n * d, diag: '$(n - 1)d$ yerine $n \\cdot d$ ekledin!' },
          { val: a1 * d, diag: 'Aritmetik dizide terimler çarpılmaz, $d$ eklenir.' },
          { val: an - d, diag: 'Bir önceki terimi ($a_{n-1}$) buldun.' },
        ],
        '',
        0,
      );
      return {
        tag: 'Aritmetik Dizi Genel Terimi',
        prompt: `İlk terimi $a_1 = ${a1}$ ve ortak farkı $d = ${d}$ olan aritmetik dizinin **$${n}.$ terimi ($a_{${n}}$)** kaçtır?`,
        hint: '$a_n = a_1 + (n - 1)d$.',
        choices,
        answer,
        steps: [`$a_{${n}} = ${a1} + (${n} - 1)\\cdot ${d} = ${a1} + ${(n - 1) * d} = ${an}$.`],
        mistakeNote: '$1.$ terimden $n.$ terime geçmek için $n$ değil $(n - 1)$ adım atılır.',
      };
    },
  },
  {
    id: 'seq-zeno',
    unit: 'diziler-ve-seriler',
    unitTitle: 'Diziler, Seriler ve Yakınsaklık',
    lessonId: 'diziler-ve-seriler/02-sonsuz-seriler-ve-zeno-paradoksu',
    difficulty: 2,
    build: (rng) => {
      const cfg = rng.pick([
        { a: 6, r: 0.5, rStr: '1/2', s: 12 },
        { a: 8, r: 0.5, rStr: '1/2', s: 16 },
        { a: 6, r: 0.25, rStr: '1/4', s: 8 },
        { a: 12, r: 0.25, rStr: '1/4', s: 16 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.s,
        [
          { val: cfg.a / cfg.r, diag: '$a_1 / (1 - r)$ yerine $a_1 / r$ hesapladın!' },
          { val: cfg.a * (1 - cfg.r), diag: '$(1 - r)$’ye bölmek yerine çarptın!' },
          { val: cfg.a + cfg.a * cfg.r, diag: 'Yalnızca ilk iki terimi topladın.' },
        ],
        '',
        0,
      );
      return {
        tag: 'Sonsuz Geometrik Seri Toplamı (S_∞)',
        diagram: { type: 'geo-series', a: cfg.a, rStr: cfg.rStr },
        prompt: `İlk terimi $a_1 = ${cfg.a}$ ve ortak oranı $r = ${cfg.rStr}$ olan **sonsuz geometrik serinin** toplamı ($S_\\infty$) kaçtır?`,
        hint: '$|r| < 1$ olduğundan $S_\\infty = \\dfrac{a_1}{1 - r}$.',
        choices,
        answer,
        steps: [`$S_\\infty = \\dfrac{${cfg.a}}{1 - ${cfg.rStr}} = ${cfg.s}$.`],
        mistakeNote: 'Sonsuz geometrik seri yalnızca $|r| < 1$ iken yakınsar.',
      };
    },
  },
  {
    id: 'seq-taylor',
    unit: 'diziler-ve-seriler',
    unitTitle: 'Diziler, Seriler ve Yakınsaklık',
    lessonId: 'diziler-ve-seriler/03-yakinsaklik-testleri-ve-taylor-serisi',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'x − x³/3! + x⁵/5! − … (yalnızca tek kuvvetler, işaretler dönüşümlü)',
        [
          { text: '1 − x²/2! + x⁴/4! − … (çift kuvvetler)', diag: 'Bu $\\cos x$ fonksiyonunun Maclaurin serisidir (çift fonksiyon)!' },
          { text: '1 + x + x²/2! + x³/3! + … (tüm kuvvetler artı)', diag: 'Bu $e^x$ fonksiyonunun Maclaurin serisidir!' },
          { text: '1 + x + x² + x³ + … (faktöriyelsiz)', diag: 'Bu $1/(1-x)$ geometrik serisidir!' },
        ],
      );
      return {
        tag: 'Maclaurin (Taylor) Seri Açılımı',
        prompt: `Tek bir fonksiyon olan $\\sin x$’in $x = 0$ merkezli **Maclaurin (Taylor) seri açılımı** hangisidir?`,
        hint: '$\\sin(-x) = -\\sin x$ tek fonksiyon olduğundan yalnızca tek kuvvetler yer alır.',
        choices,
        answer,
        steps: ['$\\sin x = x - \\dfrac{x^3}{3!} + \\dfrac{x^5}{5!} - \\dots$'],
        mistakeNote: 'Küçük açılarda ilk terim $\\sin x \\approx x$ ünlü küçük açı yakınsamasını verir.',
      };
    },
  },

  // ── 9. PERMÜTASYON, KOMBİNASYON VE OLASILIK ─────────────────────────────
  {
    id: 'prob-comb',
    unit: 'sayma-ve-olasilik',
    unitTitle: 'Permütasyon, Kombinasyon ve Olasılık',
    lessonId: 'sayma-ve-olasilik/01-sayma-ilkesi-permutasyon-ve-kombinasyon',
    difficulty: 1,
    build: (rng) => {
      const cfg = rng.pick([
        { n: 5, r: 2, c: 10, p: 20 },
        { n: 6, r: 2, c: 15, p: 30 },
        { n: 6, r: 3, c: 20, p: 120 },
        { n: 7, r: 2, c: 21, p: 42 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.c,
        [
          { val: cfg.p, diag: 'Sıra önemsiz olduğu için permütasyon $P(n,r)$ değil, $r!$’e bölerek kombinasyon $C(n,r)$ bulmalısın!' },
          { val: cfg.n * cfg.r, diag: '$n \\times r$ çarptın; kombinasyon formülü $n! / (r!(n-r)!)$’dir.' },
          { val: cfg.c + cfg.r, diag: 'Kombinasyon açılımını tekrar kontrol et.' },
        ],
        'komite',
        0,
      );
      return {
        tag: 'Kombinasyon Seçimi C(n, r)',
        diagram: { type: 'comb-grid', n: cfg.n, r: cfg.r },
        prompt: `$${cfg.n}$ kişilik bir gruptan **$${cfg.r}$ kişilik** (sıranın önemsiz olduğu) bir çalışma ekibi kaç farklı şekilde seçilebilir?`,
        hint: '$C(n, r) = \\dfrac{n!}{r!(n - r)!}$.',
        choices,
        answer,
        steps: [`$C(${cfg.n}, ${cfg.r}) = \\dfrac{${cfg.p}}{${cfg.r}!} = ${cfg.c}$.`],
        mistakeNote: 'Seçim = Kombinasyon ($C$), Sıralama = Permütasyon ($P$).',
      };
    },
  },
  {
    id: 'prob-binom',
    unit: 'sayma-ve-olasilik',
    unitTitle: 'Permütasyon, Kombinasyon ve Olasılık',
    lessonId: 'sayma-ve-olasilik/02-pascal-ucgeni-ve-binom-acilimi',
    difficulty: 2,
    build: (rng) => {
      const n = rng.pick([4, 5, 6]);
      const sum = Math.pow(2, n);
      const { choices, answer } = packChoices(
        rng,
        sum,
        [
          { val: n + 1, diag: 'Terim sayısını ($n+1$) buldun; katsayılar toplamı $(1+1)^n = 2^n$’dir!' },
          { val: n * n, diag: '$2^n$ yerine $n^2$ hesapladın!' },
          { val: Math.pow(2, n - 1), diag: 'Üssü $1$ eksik aldın.' },
        ],
        '',
        0,
      );
      return {
        tag: 'Pascal Satırı & Binom Katsayıları Toplamı',
        prompt: `$(a + b)^{${n}}$ binom açılımındaki **tüm katsayıların toplamı** kaçtır?`,
        hint: 'Değişkenlere $a = 1, b = 1$ yaz: $(1 + 1)^n = 2^n$.',
        choices,
        answer,
        steps: [`$(1 + 1)^{${n}} = 2^{${n}} = ${sum}$.`],
        mistakeNote: 'Pascal üçgeninin $n.$ satırındaki sayıların toplamı her zaman $2^n$’dir.',
      };
    },
  },
  {
    id: 'prob-bayes',
    unit: 'sayma-ve-olasilik',
    unitTitle: 'Permütasyon, Kombinasyon ve Olasılık',
    lessonId: 'sayma-ve-olasilik/03-kosullu-olasilik-ve-bayes-teoremi',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packChoices(
        rng,
        50,
        [
          { val: 90, diag: 'Taban oranı (nadirlik) ihmal ettin! %10 yanlış pozitif sağlıklı 900 kişide 90 kişi eder!' },
          { val: 10, diag: 'Hasta oranını doğrudan seçtin; test pozitif çıktıktan sonra olasılık güncellenir.' },
          { val: 1, diag: 'Bayes paydasını tekrar kontrol et.' },
        ],
        '%',
        0,
      );
      return {
        tag: 'Bayes Teoremi & Koşullu Olasılık',
        prompt: `Bir toplumun $\\%10$’unda görülen bir hastalık için testin doğru pozitif oranı $\\%90$, sağlıklı birine yanlış pozitif verme oranı $\\%10$’dur. Testi **pozitif** çıkan bir kişinin gerçekten hasta olma olasılığı yüzde kaçtır?`,
        hint: '1000 kişi düşün: 100 hasta → 90 pozitif; 900 sağlıklı → 90 yanlış pozitif!',
        choices,
        answer,
        steps: [
          '1000 kişide $100$ hasta ($90$ doğru $+$) ve $900$ sağlıklı ($90$ yanlış $+$).',
          '$P(\\text{Hasta} \\mid +) = \\dfrac{90}{90 + 90} = \\dfrac{90}{180} = \\%50$.',
        ],
        mistakeNote: 'Bayes Teoremi sezgimizin düştüğü taban oranı (base-rate) yanılgısını tamamen giderir.',
      };
    },
  },

  // ── 10. KARMAŞIK SAYILAR ────────────────────────────────────────────────
  {
    id: 'comp-mod',
    unit: 'karmasik-sayilar',
    unitTitle: 'Karmaşık Sayılar',
    lessonId: 'karmasik-sayilar/01-sanal-birim-ve-argand-duzlemi',
    difficulty: 1,
    build: (rng) => {
      const cfg = rng.pick([
        { a: 3, b: 4, m: 5 },
        { a: 6, b: -8, m: 10 },
        { a: -5, b: 12, m: 13 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.m,
        [
          { val: cfg.m * cfg.m, diag: '$|z|^2 = a^2 + b^2$ buldun; karekök almayı unuttun!' },
          { val: Math.abs(cfg.a) + Math.abs(cfg.b), diag: 'Öklid uzaklığı yerine $|a| + |b|$ topladın!' },
          { val: Math.abs(cfg.a - cfg.b), diag: 'Katsayıları çıkarmak yerine karelerinin toplamının karekökünü almalısın.' },
        ],
        '',
        0,
      );
      return {
        tag: 'Karmaşık Sayı Modülü |z|',
        diagram: { type: 'argand-vec', a: cfg.a, b: cfg.b },
        prompt: `$z = ${cfg.a} ${cfg.b >= 0 ? '+' : '-'} ${Math.abs(cfg.b)}i$ karmaşık sayısının Argand düzleminde orijine uzaklığı (**modülü $|z|$**) kaçtır?`,
        hint: '$|z| = \\sqrt{a^2 + b^2}$.',
        choices,
        answer,
        steps: [`$|z| = \\sqrt{(${cfg.a})^2 + (${cfg.b})^2} = \\sqrt{${cfg.m * cfg.m}} = ${cfg.m}$.`],
        mistakeNote: 'Modül hesaplarken $i$ katılmaz: $|a + bi| = \\sqrt{a^2 + b^2} \\ge 0$.',
      };
    },
  },
  {
    id: 'comp-ipow',
    unit: 'karmasik-sayilar',
    unitTitle: 'Karmaşık Sayılar',
    lessonId: 'karmasik-sayilar/01-sanal-birim-ve-argand-duzlemi',
    difficulty: 2,
    build: (rng) => {
      const cfg = rng.pick([
        { exp: 25, rem: 1, ans: 'i' },
        { exp: 42, rem: 2, ans: '−1' },
        { exp: 59, rem: 3, ans: '−i' },
        { exp: 84, rem: 0, ans: '1' },
      ]);
      const opts = ['1', 'i', '−1', '−i'].filter((x) => x !== cfg.ans);
      const { choices, answer } = packTextChoices(rng, cfg.ans, [
        { text: opts[0], diag: '$i$’nin kuvvetleri $4$’te bir tekrar eder ($i^0=1, i^1=i, i^2=-1, i^3=-i$); üssü $4$’e bölüp kalanı al!' },
        { text: opts[1], diag: `$${cfg.exp} \\equiv ${cfg.rem} \\pmod 4$ kalanını tekrar kontrol et.` },
        { text: opts[2], diag: '$i$’nin 4’lü döngüsünü kontrol et.' },
      ]);
      return {
        tag: 'Sanal Birim i’nin Kuvvetleri',
        prompt: `$i = \\sqrt{-1}$ olmak üzere $i^{${cfg.exp}}$ ifadesi hangisine eşittir?`,
        hint: 'Üssü $4$’e bölüp kalanı kullan: $i^0=1,\\ i^1=i,\\ i^2=-1,\\ i^3=-i$.',
        choices,
        answer,
        steps: [`$${cfg.exp} \\equiv ${cfg.rem} \\pmod 4 \\Rightarrow i^{${cfg.exp}} = i^{${cfg.rem}} = ${cfg.ans}$.`],
        mistakeNote: 'Her $\\times i$ işlemi $90^\\circ$ döndürdüğü için $4$ adımda ($360^\\circ$) başa dönülür.',
      };
    },
  },
  {
    id: 'comp-demoivre',
    unit: 'karmasik-sayilar',
    unitTitle: 'Karmaşık Sayılar',
    lessonId: 'karmasik-sayilar/03-de-moivre-teoremi-ve-birligin-kokleri',
    difficulty: 3,
    build: (rng) => {
      const n = rng.pick([3, 4, 5, 6, 8]);
      const step = 360 / n;
      const { choices, answer } = packChoices(
        rng,
        step,
        [
          { val: 180 / n, diag: 'Tam çember $180^\\circ$ değil, $360^\\circ$’dir!' },
          { val: step * 2, diag: 'Ardışık iki kök yerine bir kök atladın!' },
          { val: 360 - step, diag: 'Ardışık açı farkı $360^\\circ / n$’dir.' },
        ],
        '°',
        0,
      );
      return {
        tag: 'Birliğin n. Kökleri (zⁿ = 1)',
        prompt: `$z^{${n}} = 1$ denkleminin karmaşık düzlemdeki $${n}$ adet kökü birim çember üzerine eşit aralıklarla dizilir. Ardışık iki kök arasındaki merkez açı kaç derecedir?`,
        hint: 'Tam çember $360^\\circ$’yi $n$ eşit parçaya böl.',
        choices,
        answer,
        steps: [`$\\Delta\\theta = \\dfrac{360^\\circ}{${n}} = ${step}^\\circ$.`],
        mistakeNote: 'Birliğin $n.$ kökleri birim çemberde düzgün bir $n$-gen oluşturur.',
      };
    },
  },

  // ── 11. ÜÇGENLER, BENZERLİK VE ÇOKGENLER ────────────────────────────────
  {
    id: 'tri-euclid',
    unit: 'ucgenler-ve-cokgenler',
    unitTitle: 'Üçgenler, Benzerlik ve Çokgenler',
    lessonId: 'ucgenler-ve-cokgenler/01-pisagor-ve-oklid-bagintilari',
    difficulty: 1,
    build: (rng) => {
      const cfg = rng.pick([
        { p: 4, k: 9, h: 6 },
        { p: 2, k: 8, h: 4 },
        { p: 4, k: 16, h: 8 },
        { p: 9, k: 16, h: 12 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.h,
        [
          { val: cfg.p * cfg.k, diag: '$h^2 = p \\cdot k$ değerini buldun; karekök almayı unuttun!' },
          { val: (cfg.p + cfg.k) / 2, diag: 'Geometrik ortalama ($\\sqrt{pk}$) yerine aritmetik ortalama aldın!' },
          { val: cfg.p + cfg.k, diag: 'Yükseklik yerine hipotenüs uzunluğunu ($p + k$) seçtin!' },
        ],
        'cm',
        0,
      );
      return {
        tag: 'Öklid Yükseklik Bağıntısı (h² = p · k)',
        diagram: { type: 'tri-euclid', p: cfg.p, k: cfg.k },
        prompt: `Bir dik üçgende dik açıdan hipotenüse inen yükseklik ($h$), hipotenüsü $p = ${cfg.p}\\ \\text{cm}$ ve $k = ${cfg.k}\\ \\text{cm}$ uzunluğunda iki parçaya ayırıyor. Yükseklik $h$ kaç cm’dir?`,
        hint: '$h^2 = p \\cdot k$.',
        choices,
        answer,
        steps: [`$h = \\sqrt{${cfg.p} \\times ${cfg.k}} = \\sqrt{${cfg.p * cfg.k}} = ${cfg.h}\\ \\text{cm}$.`],
        mistakeNote: 'Öklid yüksekliği hipotenüs parçalarının geometrik ortalamasıdır: $h = \\sqrt{p\\cdot k}$.',
      };
    },
  },
  {
    id: 'tri-area-k2',
    unit: 'ucgenler-ve-cokgenler',
    unitTitle: 'Üçgenler, Benzerlik ve Çokgenler',
    lessonId: 'ucgenler-ve-cokgenler/02-benzerlik-ve-thales-teoremi',
    difficulty: 2,
    build: (rng) => {
      const k = rng.pick([2, 3, 4]);
      const a1 = rng.pick([5, 6, 8, 10]);
      const a2 = a1 * k * k;
      const { choices, answer } = packChoices(
        rng,
        a2,
        [
          { val: a1 * k, diag: 'Alanlar oranı benzerlik oranı $k$’ye değil, $k^2$’ye eşittir!' },
          { val: a1 * k * k * k, diag: '$k^3$ 3B hacim oranıdır; 2B alan için $k^2$ kullanılır!' },
          { val: a1 + k * k, diag: 'Çarpmak yerine topladın!' },
        ],
        'cm²',
        0,
      );
      return {
        tag: 'Benzer Üçgenlerde Alan Oranı (k²)',
        prompt: `Benzer iki üçgenin benzerlik oranı $k = ${k}$’tür. Küçük üçgenin alanı $${a1}\\ \\text{cm}^2$ ise büyük üçgenin alanı kaç $\\text{cm}^2$’dir?`,
        hint: '$A_{\\text{büyük}} / A_{\\text{küçük}} = k^2$.',
        choices,
        answer,
        steps: [`$A_{\\text{büyük}} = ${a1} \\times ${k}^2 = ${a1} \\times ${k * k} = ${a2}\\ \\text{cm}^2$.`],
        mistakeNote: 'Kenarlar $k$ katına çıkınca alan $k^2$, hacim $k^3$ katına çıkar.',
      };
    },
  },
  {
    id: 'tri-poly',
    unit: 'ucgenler-ve-cokgenler',
    unitTitle: 'Üçgenler, Benzerlik ve Çokgenler',
    lessonId: 'ucgenler-ve-cokgenler/03-ucgenin-merkezleri-ve-cokgenler',
    difficulty: 3,
    build: (rng) => {
      const n = rng.pick([5, 6, 8, 9, 10, 12]);
      const ext = 360 / n;
      const intr = 180 - ext;
      const { choices, answer } = packChoices(
        rng,
        intr,
        [
          { val: ext, diag: 'İç açı yerine bir dış açıyı ($360^\\circ/n$) buldun!' },
          { val: (n - 2) * 180, diag: 'Bir iç açı yerine tüm iç açılar toplamını buldun!' },
          { val: 180 - 180 / n, diag: 'Dış açılar toplamı $180^\\circ$ değil, $360^\\circ$’dir!' },
        ],
        '°',
        0,
      );
      return {
        tag: 'Düzgün Çokgen Bir İç Açısı',
        prompt: `Düzgün bir **${n}-genin** bir iç açısının ölçüsü kaç derecedir?`,
        hint: 'En hızlı yol: önce bir dış açıyı bul ($360^\\circ / n$), sonra $180^\\circ$’den çıkar!',
        choices,
        answer,
        steps: [`Dış açı $= 360^\\circ / ${n} = ${ext}^\\circ \\Rightarrow$ İç açı $= 180^\\circ - ${ext}^\\circ = ${intr}^\\circ$.`],
        mistakeNote: 'Dış açılar toplamı tüm çokgenlerde $360^\\circ$ olduğundan dış açıdan gitmek her zaman daha hızlıdır.',
      };
    },
  },

  // ── 12. ÇEMBER, DAİRE VE YAYLAR ─────────────────────────────────────────
  {
    id: 'circ-inscribed',
    unit: 'cember-ve-daire',
    unitTitle: 'Çember, Daire ve Yaylar',
    lessonId: 'cember-ve-daire/01-cemberde-acilar-ve-thales-90',
    difficulty: 1,
    build: (rng) => {
      const beta = rng.pick([64, 88, 110, 136, 150]);
      const alpha = beta / 2;
      const { choices, answer } = packChoices(
        rng,
        alpha,
        [
          { val: beta, diag: 'Çevre açı merkez açıya eşit değil, yarısına eşittir!' },
          { val: 180 - beta, diag: '$180^\\circ - \\beta$ yerine $\\beta / 2$ alınır.' },
          { val: 360 - beta, diag: 'Ters yayı buldun!' },
        ],
        '°',
        0,
      );
      return {
        tag: 'Çevre Açı – Merkez Açı İlişkisi',
        prompt: `Bir çemberde aynı yayı gören merkez açının ölçüsü $${beta}^\\circ$ ise bu yayı gören **çevre açının** ölçüsü kaç derecedir?`,
        hint: 'Çevre açı = Merkez açı / 2.',
        choices,
        answer,
        steps: [`$\\alpha = ${beta}^\\circ / 2 = ${alpha}^\\circ$.`],
        mistakeNote: 'Aynı yayı gören tüm çevre açılar birbirine eşittir ve gördükleri yayın yarısı kadardır.',
      };
    },
  },
  {
    id: 'circ-power',
    unit: 'cember-ve-daire',
    unitTitle: 'Çember, Daire ve Yaylar',
    lessonId: 'cember-ve-daire/02-kirisler-tegetler-ve-kuvvet-teoremi',
    difficulty: 2,
    build: (rng) => {
      const cfg = rng.pick([
        { pa: 4, pb: 6, pc: 3, pd: 8 },
        { pa: 3, pb: 10, pc: 5, pd: 6 },
        { pa: 6, pb: 8, pc: 4, pd: 12 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.pd,
        [
          { val: cfg.pa + cfg.pb - cfg.pc, diag: 'Parçaların toplamı değil, ÇARPIMLARI eşittir ($PA\\cdot PB = PC\\cdot PD$)!' },
          { val: cfg.pa * cfg.pb, diag: '$PC$’ye bölmeyi unuttun!' },
          { val: cfg.pd / 2, diag: 'Bölme adımını tekrar kontrol et.' },
        ],
        'cm',
        0,
      );
      return {
        tag: 'Çemberde İç Kiriş Kuvvet Teoremi',
        diagram: { type: 'circ-chord', pa: cfg.pa, pb: cfg.pb, pc: cfg.pc },
        prompt: `Çember içinde $P$ noktasında kesişen iki kirişte $|PA| = ${cfg.pa}\\ \\text{cm}$, $|PB| = ${cfg.pb}\\ \\text{cm}$ ve $|PC| = ${cfg.pc}\\ \\text{cm}$ ise $|PD|$ kaç cm’dir?`,
        hint: '$|PA| \\cdot |PB| = |PC| \\cdot |PD|$.',
        choices,
        answer,
        steps: [`$${cfg.pa} \\times ${cfg.pb} = ${cfg.pc} \\times |PD| \\Rightarrow |PD| = ${cfg.pa * cfg.pb}/${cfg.pc} = ${cfg.pd}\\ \\text{cm}$.`],
        mistakeNote: 'Kuvvet teoremi benzer üçgenlerden doğrudan çıkar.',
      };
    },
  },
  {
    id: 'circ-sector',
    unit: 'cember-ve-daire',
    unitTitle: 'Çember, Daire ve Yaylar',
    lessonId: 'cember-ve-daire/03-daire-alani-yay-uzunlugu-ve-pi',
    difficulty: 3,
    build: (rng) => {
      const cfg = rng.pick([
        { r: 6, ang: 60, ans: 6 },
        { r: 6, ang: 120, ans: 12 },
        { r: 12, ang: 30, ans: 12 },
        { r: 8, ang: 90, ans: 16 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.ans,
        [
          { val: cfg.r * cfg.r, diag: 'Tüm dairenin alanını ($\\pi r^2$) buldun; açı oranı $\\alpha/360^\\circ$ ile çarpmalısın!' },
          { val: (cfg.ang / 360) * 2 * cfg.r, diag: 'Dilim alanı yerine yay uzunluğunu ($2\\pi r \\cdot \\alpha/360$) buldun!' },
          { val: cfg.ans * 2, diag: 'Açı oranında 2 kat hata yaptın.' },
        ],
        'π',
        0,
      );
      return {
        tag: 'Daire Dilimi Alanı',
        prompt: `Yarıçapı $r = ${cfg.r}\\ \\text{cm}$ ve merkez açısı $\\alpha = ${cfg.ang}^\\circ$ olan daire diliminin alanı kaç **$\\pi\\ \\text{cm}^2$**’dir?`,
        hint: '$A = \\dfrac{\\alpha}{360^\\circ} \\cdot \\pi r^2$.',
        choices,
        answer,
        steps: [`$A = \\dfrac{${cfg.ang}}{360} \\cdot \\pi (${cfg.r}^2) = ${cfg.ans}\\pi$.`],
        mistakeNote: 'Yay uzunluğu $2\\pi r$, daire alanı $\\pi r^2$ ile orantılıdır.',
      };
    },
  },

  // ── 13. ANALİTİK GEOMETRİ VE KONİKLER ───────────────────────────────────
  {
    id: 'anal-perp',
    unit: 'analitik-geometri',
    unitTitle: 'Analitik Geometri ve Konikler',
    lessonId: 'analitik-geometri/01-dogru-analitigi-egim-ve-uzaklik',
    difficulty: 1,
    build: (rng) => {
      const cfg = rng.pick([
        { m1: '2', m2: -0.5 },
        { m1: '-0,5', m2: 2 },
        { m1: '0,25', m2: -4 },
        { m1: '-4', m2: 0.25 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.m2,
        [
          { val: -cfg.m2, diag: 'Ters çevirdin ama eksi işaretini unuttun ($m_1 \\cdot m_2 = -1$)!' },
          { val: 1 / cfg.m2, diag: 'Sadece işaretini değiştirdin; çarpmaya göre tersini de almalısın!' },
          { val: 0, diag: 'Sıfır eğimli doğru yalnızca düşey doğruya diktir.' },
        ],
        '',
        2,
      );
      return {
        tag: 'Dik Doğruların Eğim Çarpımı (m₁·m₂ = −1)',
        prompt: `Eğimi $m_1 = ${cfg.m1}$ olan bir doğruya **dik** olan doğrunun eğimi ($m_2$) kaçtır?`,
        hint: '$m_2 = -1 / m_1$.',
        choices,
        answer,
        steps: [`$m_2 = -\\dfrac{1}{${cfg.m1}} = ${fmt(cfg.m2, 2)}$.`],
        mistakeNote: 'Dik doğrunun eğimi: hem ters çevir hem işaret değiştir!',
      };
    },
  },
  {
    id: 'anal-dist',
    unit: 'analitik-geometri',
    unitTitle: 'Analitik Geometri ve Konikler',
    lessonId: 'analitik-geometri/01-dogru-analitigi-egim-ve-uzaklik',
    difficulty: 2,
    build: (rng) => {
      const cfg = rng.pick([
        { x0: 2, y0: 3, A: 3, B: 4, C: -3, d: 3, str: '3x + 4y − 3 = 0' },
        { x0: 1, y0: 2, A: 3, B: 4, C: 9, d: 4, str: '3x + 4y + 9 = 0' },
        { x0: 4, y0: 1, A: 3, B: -4, C: 2, d: 2, str: '3x − 4y + 2 = 0' },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.d,
        [
          { val: cfg.d * 5, diag: 'Paydadaki $\\sqrt{A^2 + B^2} = 5$ değerine bölmeyi unuttun!' },
          { val: cfg.d * 2, diag: 'Payı hesaplarken katsayı hatası yaptın.' },
          { val: cfg.d + 1, diag: 'Mutlak değer içindeki sabit terimi ($C$) kontrol et.' },
        ],
        'birim',
        0,
      );
      return {
        tag: 'Nokta–Doğru Uzaklık Formülü',
        diagram: { type: 'line-dist', x0: cfg.x0, y0: cfg.y0, lineStr: cfg.str },
        prompt: `$P(${cfg.x0}, ${cfg.y0})$ noktasının $${cfg.str}$ doğrusuna olan en kısa (dik) uzaklığı kaç birimdir?`,
        hint: '$d = \\dfrac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}$.',
        choices,
        answer,
        steps: [
          `Pay: $|${cfg.A}(${cfg.x0}) + (${cfg.B})(${cfg.y0}) + (${cfg.C})| = ${cfg.d * 5}$.`,
          `Payda: $\\sqrt{${cfg.A}^2 + (${cfg.B})^2} = 5 \\Rightarrow d = ${cfg.d * 5}/5 = ${cfg.d}$.`,
        ],
        mistakeNote: 'Paydadaki $\\sqrt{A^2 + B^2}$ normal vektörün uzunluğudur (3–4–5 üçgeni = 5).',
      };
    },
  },
  {
    id: 'anal-ellipse',
    unit: 'analitik-geometri',
    unitTitle: 'Analitik Geometri ve Konikler',
    lessonId: 'analitik-geometri/02-cember-ve-elips-denklemleri',
    difficulty: 3,
    build: (rng) => {
      const cfg = rng.pick([
        { a: 5, b: 3, c: 4 },
        { a: 10, b: 6, c: 8 },
        { a: 13, b: 5, c: 12 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.c,
        [
          { val: cfg.c * cfg.c, diag: '$c^2 = a^2 - b^2$ buldun; karekök almayı unuttun!' },
          { val: Number(Math.sqrt(cfg.a * cfg.a + cfg.b * cfg.b).toFixed(1)), diag: 'Elipste $c^2 = a^2 - b^2$’dir; $a^2 + b^2$ hiperbol formülüdür!' },
          { val: cfg.a - cfg.b, diag: 'Karelerini almadan doğrudan $a - b$ çıkardın!' },
        ],
        'birim',
        0,
      );
      return {
        tag: 'Elips Odak Uzaklığı (c² = a² − b²)',
        prompt: `$\\dfrac{x^2}{${cfg.a * cfg.a}} + \\dfrac{y^2}{${cfg.b * cfg.b}} = 1$ elipsinde odakların merkeze uzaklığı ($c$) kaç birimdir?`,
        hint: 'Elipste $c^2 = a^2 - b^2$.',
        choices,
        answer,
        steps: [`$c = \\sqrt{${cfg.a * cfg.a} - ${cfg.b * cfg.b}} = \\sqrt{${cfg.c * cfg.c}} = ${cfg.c}$.`],
        mistakeNote: 'Elipste odak içeridedir ($c < a \\Rightarrow c^2 = a^2 - b^2$); hiperbolde dışarıdadır ($c^2 = a^2 + b^2$).',
      };
    },
  },

  // ── 14. UZAY GEOMETRİSİ VE KATI CİSİMLER ────────────────────────────────
  {
    id: 'solid-euler',
    unit: 'kati-cisimler',
    unitTitle: 'Uzay Geometrisi ve Katı Cisimler',
    lessonId: 'kati-cisimler/03-platonik-cisimler-ve-euler-formulu',
    difficulty: 1,
    build: (rng) => {
      const cfg = rng.pick([
        { name: 'Küp', V: 8, F: 6, E: 12 },
        { name: 'Düzgün Sekizyüzlü', V: 6, F: 8, E: 12 },
        { name: 'Düzgün Onikiyüzlü', V: 20, F: 12, E: 30 },
        { name: 'Düzgün Yirmiyüzlü', V: 12, F: 20, E: 30 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.E,
        [
          { val: cfg.V + cfg.F, diag: '$V - E + F = 2$ gereği $E = V + F - 2$’dir; $2$ çıkarmayı unuttun!' },
          { val: cfg.V + cfg.F + 2, diag: '$2$ çıkarmak yerine ekledin!' },
          { val: Math.abs(cfg.V - cfg.F) + 2, diag: 'Euler formülünde $V$ ve $F$ toplanır: $E = V + F - 2$.' },
        ],
        'ayrıt',
        0,
      );
      return {
        tag: 'Euler Çokyüzlü Formülü (V − E + F = 2)',
        diagram: { type: 'solid-euler', name: cfg.name, V: cfg.V, F: cfg.F },
        prompt: `**${cfg.name}** dışbükey çokyüzlüsünün $V = ${cfg.V}$ köşesi ve $F = ${cfg.F}$ yüzü vardır. Euler formülüne göre kaç **ayrıtı ($E$)** vardır?`,
        hint: '$V - E + F = 2 \\Rightarrow E = V + F - 2$.',
        choices,
        answer,
        steps: [`$E = ${cfg.V} + ${cfg.F} - 2 = ${cfg.E}$ ayrıt.`],
        mistakeNote: 'Her dışbükey çokyüzlü için $V - E + F = 2$ evrensel topolojik bir değişmezdir.',
      };
    },
  },
  {
    id: 'solid-cone',
    unit: 'kati-cisimler',
    unitTitle: 'Uzay Geometrisi ve Katı Cisimler',
    lessonId: 'kati-cisimler/02-silindir-koni-ve-kure-hacmi',
    difficulty: 2,
    build: (rng) => {
      const r = rng.pick([3, 6]);
      const h = rng.pick([4, 5, 6]);
      const v = (r * r * h) / 3;
      const { choices, answer } = packChoices(
        rng,
        v,
        [
          { val: r * r * h, diag: 'Koni hacminde $1/3$ çarpanını unutup silindir hacmini buldun!' },
          { val: (r * r * h) / 2, diag: '$1/3$ yerine $1/2$ ile çarptın!' },
          { val: (2 * r * h) / 3, diag: '$r^2$ yerine $2r$ kullandın!' },
        ],
        'π',
        0,
      );
      return {
        tag: 'Dik Dairesel Koni Hacmi',
        prompt: `Taban yarıçapı $r = ${r}\\ \\text{cm}$ ve yüksekliği $h = ${h}\\ \\text{cm}$ olan dik dairesel koninin hacmi kaç **$\\pi\\ \\text{cm}^3$**’tür?`,
        hint: '$V_{\\text{koni}} = \\dfrac{1}{3}\\pi r^2 h$.',
        choices,
        answer,
        steps: [`$V = \\dfrac{1}{3} \\pi (${r}^2)(${h}) = ${v}\\pi$.`],
        mistakeNote: 'Sivri uçlu tüm cisimlerde (piramit ve koni) hacim katsayısı $1/3$’tür.',
      };
    },
  },
  {
    id: 'solid-sphere',
    unit: 'kati-cisimler',
    unitTitle: 'Uzay Geometrisi ve Katı Cisimler',
    lessonId: 'kati-cisimler/02-silindir-koni-ve-kure-hacmi',
    difficulty: 3,
    build: (rng) => {
      const r = rng.pick([3, 6]);
      const v = (4 * r * r * r) / 3;
      const { choices, answer } = packChoices(
        rng,
        v,
        [
          { val: 4 * r * r, diag: 'Küre hacmi yerine yüzey alanını ($4\\pi r^2$) buldun!' },
          { val: r * r * r, diag: '$4/3$ çarpanını unuttun!' },
          { val: 2 * r * r * r, diag: 'Çevreleyen silindirin hacmini ($2\\pi r^3$) buldun!' },
        ],
        'π',
        0,
      );
      return {
        tag: 'Küre Hacmi (4/3 π r³)',
        prompt: `Yarıçapı $r = ${r}\\ \\text{cm}$ olan bir kürenin hacmi kaç **$\\pi\\ \\text{cm}^3$**’tür?`,
        hint: '$V_{\\text{küre}} = \\dfrac{4}{3}\\pi r^3$.',
        choices,
        answer,
        steps: [`$V = \\dfrac{4}{3}\\pi (${r}^3) = ${v}\\pi$.`],
        mistakeNote: 'Küre yüzey alanı $4\\pi r^2$, hacmi ise bunun integrali $\\frac{4}{3}\\pi r^3$’tür.',
      };
    },
  },

  // ── 15. VEKTÖRLER VE UZAYDA DOĞRU–DÜZLEM ────────────────────────────────
  {
    id: 'vec-dot',
    unit: 'vektorler',
    unitTitle: 'Vektörler ve Uzayda Doğru–Düzlem',
    lessonId: 'vektorler/02-nokta-carpim-aci-ve-izdusum',
    difficulty: 1,
    build: (rng) => {
      const cfg = rng.pick([
        { u1: 3, u2: 4, v1: 2, v2: -1, dot: 2 },
        { u1: 2, u2: 5, v1: 3, v2: 2, dot: 16 },
        { u1: 4, u2: -2, v1: 1, v2: 2, dot: 0 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.dot,
        [
          { val: cfg.u1 * cfg.v2 + cfg.u2 * cfg.v1, diag: 'Çapraz bileşenleri çarptın; aynı eksendeki bileşenler ($u_1 v_1 + u_2 v_2$) çarpılır!' },
          { val: cfg.u1 * cfg.v1 - cfg.u2 * cfg.v2, diag: 'İkinci terimi toplamak yerine çıkardın!' },
          { val: cfg.u1 + cfg.v1 + cfg.u2 + cfg.v2, diag: 'Bileşenleri çarpmak yerine topladın!' },
        ],
        '',
        0,
      );
      return {
        tag: 'Vektör Nokta Çarpımı (u · v)',
        diagram: { type: 'vec-dot', u1: cfg.u1, u2: cfg.u2, v1: cfg.v1, v2: cfg.v2 },
        prompt: `$\\vec{u} = (${cfg.u1}, ${cfg.u2})$ ve $\\vec{v} = (${cfg.v1}, ${cfg.v2})$ vektörlerinin **nokta (iç) çarpımı $\\vec{u} \\cdot \\vec{v}$** kaçtır?`,
        hint: '$\\vec{u} \\cdot \\vec{v} = u_1 v_1 + u_2 v_2$.',
        choices,
        answer,
        steps: [`$\\vec{u}\\cdot\\vec{v} = (${cfg.u1})(${cfg.v1}) + (${cfg.u2})(${cfg.v2}) = ${cfg.dot}$.`],
        mistakeNote: 'Nokta çarpım sıfır çıktığında ($\\vec{u}\\cdot\\vec{v} = 0$) vektörler birbirine tam diktir.',
      };
    },
  },
  {
    id: 'vec-perp',
    unit: 'vektorler',
    unitTitle: 'Vektörler ve Uzayda Doğru–Düzlem',
    lessonId: 'vektorler/02-nokta-carpim-aci-ve-izdusum',
    difficulty: 2,
    build: (rng) => {
      const cfg = rng.pick([
        { u1: 3, u2: 2, v1: 4, k: -6 },
        { u1: 2, u2: -5, v1: 5, k: 2 },
        { u1: 4, u2: 3, v1: -3, k: 4 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.k,
        [
          { val: -cfg.k, diag: 'Denklemi çözerken işaret hatası yaptın ($u_1 v_1 + u_2 k = 0$)!' },
          { val: cfg.k / 2, diag: 'Katsayıya bölme adımını kontrol et.' },
          { val: 0, diag: 'İkinci bileşeni $0$ seçmek diklik sağlamaz!' },
        ],
        '',
        0,
      );
      return {
        tag: 'Vektörlerde Diklik Şartı (u · v = 0)',
        prompt: `$\\vec{u} = (${cfg.u1}, ${cfg.u2})$ ve $\\vec{v} = (${cfg.v1}, k)$ vektörleri birbirine **dik** olduğuna göre $k$ reel sayısı kaçtır?`,
        hint: '$\\vec{u} \\perp \\vec{v} \\iff u_1 v_1 + u_2 k = 0$.',
        choices,
        answer,
        steps: [`$${cfg.u1}(${cfg.v1}) + (${cfg.u2})k = 0 \\Rightarrow k = ${cfg.k}$.`],
        mistakeNote: 'Diklik gördüğün her vektör sorusunda ilk hamle $\\vec{u}\\cdot\\vec{v} = 0$ yazmaktır.',
      };
    },
  },
  {
    id: 'vec-cross',
    unit: 'vektorler',
    unitTitle: 'Vektörler ve Uzayda Doğru–Düzlem',
    lessonId: 'vektorler/03-capraz-carpim-ve-uzayda-duzlem',
    difficulty: 3,
    build: (rng) => {
      const a = rng.pick([4, 6, 8]);
      const b = rng.pick([5, 6, 10]);
      const area = (a * b) / 2; // sin 30 = 0.5
      const { choices, answer } = packChoices(
        rng,
        area,
        [
          { val: a * b, diag: '$\\sin 30^\\circ = 1/2$ çarpanını unuttun!' },
          { val: area / 2, diag: 'Paralelkenar alanı yerine üçgen alanını ($\\frac{1}{2}\\|\\vec{u}\\times\\vec{v}\\|$) buldun!' },
          { val: a + b, diag: 'Uzunlukları toplamak alan vermez!' },
        ],
        'br²',
        0,
      );
      return {
        tag: 'Çapraz Çarpım & Paralelkenar Alanı',
        prompt: `Uzunlukları $\\|\\vec{u}\\| = ${a}$ ve $\\|\\vec{v}\\| = ${b}$, aralarındaki açı $\\theta = 30^\\circ$ ($\\sin 30^\\circ = 1/2$) olan iki vektörün oluşturduğu **paralelkenarın alanı ($\\|\\vec{u} \\times \\vec{v}\\|$)** kaç birimkaredir?`,
        hint: '$\\|\\vec{u} \\times \\vec{v}\\| = \\|\\vec{u}\\|\\|\\vec{v}\\|\\sin\\theta$.',
        choices,
        answer,
        steps: [`$\\|\\vec{u} \\times \\vec{v}\\| = ${a} \\times ${b} \\times 0{,}5 = ${area}\\ \\text{br}^2$.`],
        mistakeNote: 'Paralelkenar alanı $\\|\\vec{u}\\times\\vec{v}\\|$, üçgen alanı ise bunun yarısıdır.',
      };
    },
  },

  // ── 16. LİMİT VE SÜREKLİLİK ─────────────────────────────────────────────
  {
    id: 'lim-hole',
    unit: 'limit-ve-sureklilik',
    unitTitle: 'Limit ve Süreklilik',
    lessonId: 'limit-ve-sureklilik/01-limit-kavrami-ve-epsilon-delta',
    difficulty: 1,
    build: (rng) => {
      const a = rng.pick([2, 3, 4, 5]);
      const L = 2 * a;
      const { choices, answer } = packChoices(
        rng,
        L,
        [
          { val: 0, diag: '$0/0$ belirsizliğini sadeleştirmeden $0$ seçtin!' },
          { val: a, diag: 'İki kare farkı $(x-a)(x+a)$ sadeleşince $x + a = 2a$ kalır!' },
          { val: a * a, diag: '$a^2$ değerini seçtin; limit $a + a = 2a$’dır.' },
        ],
        '',
        0,
      );
      return {
        tag: '0/0 Belirsizliği & Kaldırılabilir Limit',
        diagram: { type: 'limit-hole', a, L },
        prompt: `$\\displaystyle\\lim_{x \\to ${a}} \\dfrac{x^2 - ${a * a}}{x - ${a}}$ limitinin değeri kaçtır?`,
        hint: 'Payı $(x - a)(x + a)$ diye çarpanlarına ayır ve $(x - a)$’ları sadeleştir!',
        choices,
        answer,
        steps: [`$\\lim_{x\\to ${a}} \\dfrac{(x-${a})(x+${a})}{x-${a}} = \\lim_{x\\to ${a}}(x+${a}) = ${L}$.`],
        mistakeNote: '$x \\to a$ iken $x \\neq a$ olduğu için $(x-a)$ sıfır değildir ve güvenle sadeleştirilebilir.',
      };
    },
  },
  {
    id: 'lim-sinx',
    unit: 'limit-ve-sureklilik',
    unitTitle: 'Limit ve Süreklilik',
    lessonId: 'limit-ve-sureklilik/02-belirsizlikler-ve-sikistirma-teoremi',
    difficulty: 2,
    build: (rng) => {
      const k = rng.pick([3, 4, 5, 6]);
      const m = rng.pick([1, 2]);
      const ans = k / m;
      const { choices, answer } = packChoices(
        rng,
        ans,
        [
          { val: 1, diag: 'İçerideki katsayıları ($k/m$) ihmal edip doğrudan $1$ seçtin!' },
          { val: 0, diag: '$0/0$ belirsizliği sıfır değildir!' },
          { val: k * m, diag: 'Bölmek yerine çarptın!' },
        ],
        '',
        1,
      );
      return {
        tag: 'Trigonometrik Limit: sin(kx) / (mx)',
        prompt: `$\\displaystyle\\lim_{x \\to 0} \\dfrac{\\sin(${k}x)}{${m === 1 ? '' : m}x}$ limitinin değeri kaçtır?`,
        hint: '$\\lim_{x\\to 0} \\dfrac{\\sin(kx)}{mx} = \\dfrac{k}{m}$.',
        choices,
        answer,
        steps: [`$\\lim_{x\\to 0}\\dfrac{\\sin(${k}x)}{${m === 1 ? '' : m}x} = \\dfrac{${k}}{${m}} = ${fmt(ans, 1)}$.`],
        mistakeNote: 'Temel trigonometrik limit $\\lim_{u\\to 0}(\\sin u)/u = 1$ yalnızca radyan cinsinden geçerlidir.',
      };
    },
  },
  {
    id: 'lim-cont',
    unit: 'limit-ve-sureklilik',
    unitTitle: 'Limit ve Süreklilik',
    lessonId: 'limit-ve-sureklilik/03-sureklilik-ve-ara-deger-teoremi',
    difficulty: 3,
    build: (rng) => {
      const a = rng.pick([2, 3]);
      const c = rng.pick([1, 4, 5]);
      const k = a * a + c;
      const { choices, answer } = packChoices(
        rng,
        k,
        [
          { val: a + c, diag: '$x^2$ yerine $x$ yazdın!' },
          { val: c, diag: 'Sabit terimi seçtin; sol limiti $x = a$’da hesaplamalısın.' },
          { val: 2 * a + c, diag: 'Türevi ($2a$) yerine fonksiyon değerini ($a^2 + c$) eşitlemelisin!' },
        ],
        '',
        0,
      );
      return {
        tag: 'Parçalı Fonksiyonda Süreklilik',
        prompt: `$x < ${a}$ için $f(x) = x^2 + ${c}$ ve $x \\ge ${a}$ için $f(x) = k$ biçiminde tanımlı fonksiyonun $x = ${a}$ noktasında **sürekli** olması için $k$ kaç olmalıdır?`,
        hint: 'Sol limit ($x \\to a^-$) sağ limite ve $f(a) = k$ değerine eşit olmalıdır.',
        choices,
        answer,
        steps: [`$\\lim_{x\\to ${a}^-} (x^2 + ${c}) = ${a}^2 + ${c} = ${k} \\Rightarrow k = ${k}$.`],
        mistakeNote: 'Süreklilik için sol limit = sağ limit = fonksiyon değeri ($f(a)$) şartı aranır.',
      };
    },
  },

  // ── 17. TÜREV VE UYGULAMALARI ───────────────────────────────────────────
  {
    id: 'der-tan',
    unit: 'turev-ve-uygulamalari',
    unitTitle: 'Türev ve Uygulamaları',
    lessonId: 'turev-ve-uygulamalari/01-turev-anlik-degisim-ve-teget',
    difficulty: 1,
    build: (rng) => {
      const a = rng.pick([1, 2, 3]);
      const x0 = rng.pick([2, 3, 4]);
      const slope = 2 * a * x0 + 3;
      const { choices, answer } = packChoices(
        rng,
        slope,
        [
          { val: a * x0 * x0 + 3 * x0, diag: 'Teğet eğimi ($f’(x_0)$) yerine fonksiyon değerini ($f(x_0)$) buldun!' },
          { val: 2 * a * x0, diag: '$+3x$ teriminin türevi olan $+3$’ü eklemeyi unuttun!' },
          { val: a * x0 + 3, diag: 'Kuvvet kuralında $x^2$ türevindeki $2$ çarpanını unuttun!' },
        ],
        '',
        0,
      );
      return {
        tag: 'Türev & Teğet Doğrusu Eğimi',
        diagram: { type: 'deriv-tan', x0, m: slope },
        prompt: `$f(x) = ${a === 1 ? '' : a}x^2 + 3x - 1$ eğrisine $x_0 = ${x0}$ noktasından çizilen **teğet doğrusunun eğimi** kaçtır?`,
        hint: 'Teğet eğimi $= f’(x_0)$.',
        choices,
        answer,
        steps: [`$f’(x) = ${2 * a}x + 3 \\Rightarrow f’(${x0}) = ${2 * a}(${x0}) + 3 = ${slope}$.`],
        mistakeNote: 'Türev, eğriye o noktada çizilen teğetin eğimidir.',
      };
    },
  },
  {
    id: 'der-chain',
    unit: 'turev-ve-uygulamalari',
    unitTitle: 'Türev ve Uygulamaları',
    lessonId: 'turev-ve-uygulamalari/02-zincir-kurali-ve-lhopital',
    difficulty: 2,
    build: (rng) => {
      const k = rng.pick([2, 3, 4]);
      const ans = 2 * k * (k * 1 + 1);
      const { choices, answer } = packChoices(
        rng,
        ans,
        [
          { val: 2 * (k + 1), diag: 'İçin türevi olan $k$ ile çarpmayı (Zincir Kuralı) unuttun!' },
          { val: (k + 1) * (k + 1), diag: 'Türev almadan doğrudan $f(1)$ hesapladın!' },
          { val: k * (k + 1), diag: 'Dış kuvvet olan $2$’yi öne indirmeyi unuttun!' },
        ],
        '',
        0,
      );
      return {
        tag: 'Zincir Kuralı [f(g(x))]′',
        prompt: `$h(x) = (${k}x + 1)^2$ fonksiyonunun $x = 1$ noktasındaki türevi **$h’(1)$** kaçtır?`,
        hint: 'Dış türev $\\times$ iç türev: $h’(x) = 2(${k}x + 1) \\cdot ${k}$.',
        choices,
        answer,
        steps: [`$h’(x) = 2(${k}x + 1)\\cdot ${k} \\Rightarrow h’(1) = 2(${k + 1})\\cdot ${k} = ${ans}$.`],
        mistakeNote: 'Zincir kuralında için türevini ($g’(x)$) çarpmayı asla unutma.',
      };
    },
  },
  {
    id: 'der-extrema',
    unit: 'turev-ve-uygulamalari',
    unitTitle: 'Türev ve Uygulamaları',
    lessonId: 'turev-ve-uygulamalari/03-ekstremum-optimizasyon-ve-egrilik',
    difficulty: 3,
    build: (rng) => {
      const a = rng.pick([1, 2, 3]);
      const minX = a;
      const { choices, answer } = packChoices(
        rng,
        minX,
        [
          { val: -a, diag: '$x = -a$ noktasında $f’’(-a) < 0$ olduğundan yerel MAKSİMUM vardır, minimum değil!' },
          { val: 0, diag: '$x = 0$ noktasında $f’’(0) = 0$ (dönüm noktasıdır, ekstremum değil)!' },
          { val: 3 * a * a, diag: 'Kök yerine katsayıyı seçtin!' },
        ],
        '',
        0,
      );
      return {
        tag: 'İkinci Türev Testi: Yerel Minimum',
        prompt: `$f(x) = x^3 - ${3 * a * a}x$ fonksiyonunun **yerel minimum** yaptığı $x$ apsisi kaçtır?`,
        hint: '$f’(x) = 0$ kritik noktalarını bul ve $f’’(x) > 0$ olanı seç!',
        choices,
        answer,
        steps: [
          `$f’(x) = 3x^2 - ${3 * a * a} = 0 \\Rightarrow x = \\pm ${a}$.`,
          `$f’’(x) = 6x$: $f’’(${a}) = ${6 * a} > 0$ olduğu için yerel minimum $x = ${a}$’dadır.`,
        ],
        mistakeNote: '$f’’(c) > 0$ yukarı bükey (çukur) → yerel minimum; $f’’(c) < 0$ aşağı bükey (tepe) → yerel maksimum.',
      };
    },
  },

  // ── 18. İNTEGRAL VE ALAN–HACİM HESABI ───────────────────────────────────
  {
    id: 'int-poly',
    unit: 'integral-ve-alan',
    unitTitle: 'İntegral ve Alan–Hacim Hesabı',
    lessonId: 'integral-ve-alan/01-riemann-toplamlari-ve-temel-teorem',
    difficulty: 1,
    build: (rng) => {
      const b = rng.pick([2, 3, 4]);
      const ans = b * b * b; // integral of 3x^2 from 0 to b is b^3
      const { choices, answer } = packChoices(
        rng,
        ans,
        [
          { val: 3 * b * b, diag: 'İntegral almadan doğrudan $f(b) = 3b^2$ değerini seçtin!' },
          { val: 6 * b, diag: 'İntegral yerine türev ($6x$) aldın!' },
          { val: (b * b * b) / 3, diag: 'Baştaki $3$ katsayısı $x^3/3$ ile sadeleşir: $[x^3]_0^b = b^3$!' },
        ],
        'br²',
        0,
      );
      return {
        tag: 'Belirli İntegral & Eğri Altı Alan',
        diagram: { type: 'int-area', b, fn: '3x²' },
        prompt: `$\\displaystyle\\int_0^{${b}} 3x^2\\,dx$ belirli integralinin değeri kaçtır?`,
        hint: '$\\int 3x^2\\,dx = x^3 + C$; Kalkülüsün Temel Teoremi ile $F(b) - F(0)$ hesapla.',
        choices,
        answer,
        steps: [`$\\left[x^3\\right]_0^{${b}} = ${b}^3 - 0 = ${ans}$.`],
        mistakeNote: 'Üs kuralı: $\\int x^n\\,dx = x^{n+1}/(n+1) + C$ ($n \\neq -1$).',
      };
    },
  },
  {
    id: 'int-sub',
    unit: 'integral-ve-alan',
    unitTitle: 'İntegral ve Alan–Hacim Hesabı',
    lessonId: 'integral-ve-alan/02-integral-teknikleri-degisken-degistirme',
    difficulty: 2,
    build: (rng) => {
      const b = rng.pick([1, 2]);
      const uTop = b * b + 1;
      const ans = (uTop * uTop - 1) / 2; // int_0^b 2x(x^2+1) dx = [u^2/2]_1^{b^2+1}
      const { choices, answer } = packChoices(
        rng,
        ans,
        [
          { val: uTop * uTop - 1, diag: '$u^2/2$ paydasındaki $2$’ye bölmeyi unuttun!' },
          { val: (uTop * uTop) / 2, diag: 'Alt sınır $x = 0 \\implies u = 1$ değerini ($1^2/2$) çıkarmayı unuttun!' },
          { val: ans + 2, diag: 'Değişken değiştirme sınırlarını ($x=0\\to u=1$) kontrol et.' },
        ],
        '',
        1,
      );
      return {
        tag: 'Değişken Değiştirme (u = x² + 1)',
        prompt: `$\\displaystyle\\int_0^{${b}} 2x(x^2 + 1)\\,dx$ integralinin değeri kaçtır?`,
        hint: '$u = x^2 + 1 \\Rightarrow du = 2x\\,dx$; sınırlar $u = 1$’den $u = b^2 + 1$’e gider!',
        choices,
        answer,
        steps: [`$\\int_1^{${uTop}} u\\,du = \\left[\\dfrac{u^2}{2}\\right]_1^{${uTop}} = \\dfrac{${uTop * uTop} - 1}{2} = ${fmt(ans, 1)}$.`],
        mistakeNote: 'Belirli integralde $u$’ya geçerken alt ve üst sınırları da $u$’ya dönüştürmeyi unutma.',
      };
    },
  },
  {
    id: 'int-disk',
    unit: 'integral-ve-alan',
    unitTitle: 'İntegral ve Alan–Hacim Hesabı',
    lessonId: 'integral-ve-alan/03-egriler-arasi-alan-ve-donel-hacim',
    difficulty: 3,
    build: (rng) => {
      const b = rng.pick([2, 4, 6]);
      const vol = (b * b) / 2; // pi * int_0^b (sqrt(x))^2 dx = pi * b^2 / 2
      const { choices, answer } = packChoices(
        rng,
        vol,
        [
          { val: b * b, diag: '$[x^2/2]_0^b$ integralinde $2$’ye bölmeyi unuttun!' },
          { val: (b * b * b) / 3, diag: '$[\\sqrt{x}]^2 = x$’tir, $x^2$ değil!' },
          { val: b, diag: 'İntegral almadan üst sınırı seçtin.' },
        ],
        'π',
        0,
      );
      return {
        tag: 'Disk Yöntemiyle Dönel Cisim Hacmi',
        prompt: `$y = \\sqrt{x}$ eğrisinin $[0, ${b}]$ aralığında $x$-ekseni etrafında $360^\\circ$ döndürülmesiyle oluşan paraboloidin hacmi kaç **$\\pi$** birimküptür?`,
        hint: '$V = \\pi \\int_0^b (\\sqrt{x})^2\\,dx = \\pi \\int_0^b x\\,dx$.',
        choices,
        answer,
        steps: [`$V = \\pi \\left[\\dfrac{x^2}{2}\\right]_0^{${b}} = ${vol}\\pi$.`],
        mistakeNote: 'Disk yönteminde $f(x)$’in karesi alınır ve $\\pi$ ile çarpılır.',
      };
    },
  },

  // ── 19. LİNEER CEBİR: MATRİSLER VE ÖZDEĞERLER ───────────────────────────
  {
    id: 'lin-det',
    unit: 'lineer-cebir',
    unitTitle: 'Lineer Cebir: Matrisler ve Özdeğerler',
    lessonId: 'lineer-cebir/02-determinant-ve-gauss-eliminasyonu',
    difficulty: 1,
    build: (rng) => {
      const cfg = rng.pick([
        { a: 4, b: 3, c: 2, d: 5, det: 14 },
        { a: 5, b: 2, c: 3, d: 4, det: 14 },
        { a: 3, b: 1, c: 2, d: 6, det: 16 },
        { a: 6, b: 4, c: 2, d: 3, det: 10 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.det,
        [
          { val: cfg.a * cfg.d + cfg.b * cfg.c, diag: '$ad - bc$ yerine $ad + bc$ topladın!' },
          { val: cfg.b * cfg.c - cfg.a * cfg.d, diag: 'Köşegenleri ters çıkardın ($bc - ad$ değil, $ad - bc$)!' },
          { val: cfg.a + cfg.d, diag: 'Determinant yerine matrisin izini ($\\text{tr} = a + d$) buldun!' },
        ],
        '',
        0,
      );
      return {
        tag: '2×2 Matris Determinantı (ad − bc)',
        diagram: { type: 'mat-det', a: cfg.a, b: cfg.b, c: cfg.c, d: cfg.d },
        prompt: `$A = \\begin{pmatrix} ${cfg.a} & ${cfg.b} \\\\ ${cfg.c} & ${cfg.d} \\end{pmatrix}$ matrisinin determinantı **$\\det(A)$** kaçtır?`,
        hint: '$\\det(A) = a d - b c$.',
        choices,
        answer,
        steps: [`$\\det(A) = (${cfg.a})(${cfg.d}) - (${cfg.b})(${cfg.c}) = ${cfg.a * cfg.d} - ${cfg.b * cfg.c} = ${cfg.det}$.`],
        mistakeNote: '$|\\det A|$ bu doğrusal dönüşümün 2B düzlemde alanları kaç katına çıkardığını gösterir.',
      };
    },
  },
  {
    id: 'lin-eigen',
    unit: 'lineer-cebir',
    unitTitle: 'Lineer Cebir: Matrisler ve Özdeğerler',
    lessonId: 'lineer-cebir/03-ozdegerler-ozvektorler-ve-kosegenlestirme',
    difficulty: 2,
    build: (rng) => {
      const l1 = rng.pick([2, 3, 4]);
      const l2 = rng.pick([5, 6, 7]);
      const tr = l1 + l2;
      const { choices, answer } = packChoices(
        rng,
        tr,
        [
          { val: l1 * l2, diag: 'Özdeğerler TOPLAMI iz ($\\text{tr} A$) verir; çarpım determinantı verir!' },
          { val: Math.abs(l2 - l1), diag: 'Özdeğerleri toplamak yerine çıkardın!' },
          { val: tr * 2, diag: 'Toplam hesabını tekrar kontrol et.' },
        ],
        '',
        0,
      );
      return {
        tag: 'Özdeğerler Toplamı = Matris İzi (tr A)',
        prompt: `Üst üçgen $A = \\begin{pmatrix} ${l1} & 4 \\\\ 0 & ${l2} \\end{pmatrix}$ matrisinin özdeğerlerinin toplamı ($\\lambda_1 + \\lambda_2$) kaçtır?`,
        hint: 'Üst üçgen matrisin özdeğerleri doğrudan ana köşegen elemanlarıdır ve $\\lambda_1 + \\lambda_2 = \\text{tr}(A)$.',
        choices,
        answer,
        steps: [`Özdeğerler $\\lambda_1 = ${l1},\\ \\lambda_2 = ${l2} \\Rightarrow \\lambda_1 + \\lambda_2 = ${tr}$.`],
        mistakeNote: 'Her kare matriste özdeğerler toplamı iz ($\text{tr}$), çarpımı determinant ($\det$) değerine eşittir.',
      };
    },
  },
  {
    id: 'lin-sing',
    unit: 'lineer-cebir',
    unitTitle: 'Lineer Cebir: Matrisler ve Özdeğerler',
    lessonId: 'lineer-cebir/02-determinant-ve-gauss-eliminasyonu',
    difficulty: 3,
    build: (rng) => {
      const cfg = rng.pick([
        { a: 2, b: 6, c: 3, k: 9 },
        { a: 3, b: 4, c: 6, k: 8 },
        { a: 4, b: 5, c: 8, k: 10 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.k,
        [
          { val: -cfg.k, diag: '$ak - bc = 0$ denkleminde işaret hatası yaptın!' },
          { val: (cfg.b * cfg.c) / cfg.a + 1, diag: 'Tekil matris için $\\det(A) = 0$ olmalıdır!' },
          { val: cfg.a + cfg.b + cfg.c, diag: 'Elemanları toplamak yerine $ak = bc$ çözmelisin.' },
        ],
        '',
        0,
      );
      return {
        tag: 'Tekil Matris Şartı (det A = 0)',
        prompt: `$A = \\begin{pmatrix} ${cfg.a} & ${cfg.b} \\\\ ${cfg.c} & k \\end{pmatrix}$ matrisinin **tersinin olmaması (tekil olması)** için $k$ kaç olmalıdır?`,
        hint: 'Tersin olmaması $\\iff \\det(A) = ${cfg.a}k - (${cfg.b})(${cfg.c}) = 0$.',
        choices,
        answer,
        steps: [`$${cfg.a}k = ${cfg.b * cfg.c} \\Rightarrow k = ${cfg.k}$.`],
        mistakeNote: 'Satırlar birbirinin katı olduğunda $\\det(A) = 0$ olur ve matrisin tersi yoktur.',
      };
    },
  },

  // ── 20. ÇOK DEĞİŞKENLİ KALKÜLÜS ─────────────────────────────────────────
  {
    id: 'mv-partial',
    unit: 'cok-degiskenli-kalkulus',
    unitTitle: 'Çok Değişkenli Kalkülüs',
    lessonId: 'cok-degiskenli-kalkulus/01-kismi-turevler-ve-teget-duzlem',
    difficulty: 1,
    build: (rng) => {
      const x = rng.pick([2, 3]);
      const y = rng.pick([1, 2, 4]);
      const ans = 2 * x * y; // f(x,y) = x^2 y + 5y^2 -> df/dx = 2xy
      const { choices, answer } = packChoices(
        rng,
        ans,
        [
          { val: 2 * x * y + 10 * y, diag: '$x$’e göre kısmi türevde $5y^2$ sabittir ve türevi $0$’dır!' },
          { val: x * x + 10 * y, diag: '$\\partial f / \\partial x$ yerine $\\partial f / \\partial y$ hesapladın!' },
          { val: x * y, diag: '$x^2$ türevindeki $2$ katsayısını unuttun!' },
        ],
        '',
        0,
      );
      return {
        tag: 'Kısmi Türev (∂f/∂x)',
        prompt: `$f(x, y) = x^2 y + 5y^2$ fonksiyonunun $x$’e göre kısmi türevinin $(${x}, ${y})$ noktasındaki değeri **$f_x(${x}, ${y})$** kaçtır?`,
        hint: '$y$’yi sabit sayı gibi düşün: $f_x(x, y) = 2xy$.',
        choices,
        answer,
        steps: [`$f_x(x, y) = 2xy \\Rightarrow f_x(${x}, ${y}) = 2(${x})(${y}) = ${ans}$.`],
        mistakeNote: 'Kısmi türevde yalnızca ilgili değişken hareket eder, diğer tüm değişkenler sabit tutulur.',
      };
    },
  },
  {
    id: 'mv-grad',
    unit: 'cok-degiskenli-kalkulus',
    unitTitle: 'Çok Değişkenli Kalkülüs',
    lessonId: 'cok-degiskenli-kalkulus/02-gradyan-vektoru-ve-yonlu-turev',
    difficulty: 2,
    build: (rng) => {
      const cfg = rng.pick([
        { fx: 3, fy: 4, norm: 5 },
        { fx: 6, fy: 8, norm: 10 },
        { fx: 5, fy: 12, norm: 13 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.norm,
        [
          { val: cfg.fx + cfg.fy, diag: 'Gradyan uzunluğu $|f_x| + |f_y|$ değil, Öklid normu $\\sqrt{f_x^2 + f_y^2}$’dir!' },
          { val: cfg.norm * cfg.norm, diag: '$\\|\\nabla f\\|^2$ buldun; karekök almayı unuttun!' },
          { val: Math.max(cfg.fx, cfg.fy), diag: 'Sadece en büyük bileşeni aldın; her iki bileşen birlikte katkıda bulunur.' },
        ],
        '',
        0,
      );
      return {
        tag: 'Gradyan & Maksimum Artış Hızı ||∇f||',
        diagram: { type: 'grad-vec', fx: cfg.fx, fy: cfg.fy },
        prompt: `Bir $f(x, y)$ yüzeyinin $P$ noktasındaki gradyan vektörü $\\nabla f(P) = (${cfg.fx}, ${cfg.fy})$ olarak bulunuyor. Bu noktada fonksiyonun **en hızlı artış oranı** kaçtır?`,
        hint: 'Maksimum yönlü türev $= \\|\\nabla f\\| = \\sqrt{f_x^2 + f_y^2}$.',
        choices,
        answer,
        steps: [`$\\|\\nabla f\\| = \\sqrt{${cfg.fx}^2 + ${cfg.fy}^2} = ${cfg.norm}$.`],
        mistakeNote: 'Gradyan $\\nabla f$ en dik tırmanış yönünü, uzunluğu $\\|\\nabla f\\|$ ise o yöndeki eğimi verir.',
      };
    },
  },
  {
    id: 'mv-dbl',
    unit: 'cok-degiskenli-kalkulus',
    unitTitle: 'Çok Değişkenli Kalkülüs',
    lessonId: 'cok-degiskenli-kalkulus/03-cift-katli-integral-ve-fubini-teoremi',
    difficulty: 3,
    build: (rng) => {
      const a = rng.pick([2, 3]);
      const b = rng.pick([2, 4]);
      const vol = (a * a * b * b) / 4; // int_0^b int_0^a xy dx dy = (a^2/2)(b^2/2)
      const { choices, answer } = packChoices(
        rng,
        vol,
        [
          { val: a * b, diag: 'Yalnızca taban alanını ($a \\cdot b$) buldun!' },
          { val: (a * a * b * b) / 2, diag: 'İki ayrı $1/2$ çarpanından birini unuttun!' },
          { val: a * a * b * b, diag: '$\\int x\\,dx = x^2/2$ ve $\\int y\\,dy = y^2/2$ paydalarını unuttun!' },
        ],
        'br³',
        0,
      );
      return {
        tag: 'Fubini Çift Katlı İntegral',
        prompt: `$R = [0, ${a}] \\times [0, ${b}]$ dikdörtgeni üzerinde $\\displaystyle\\iint_R x y\\,dA$ çift katlı integralinin değeri kaçtır?`,
        hint: 'Ayrılabilir çarpım: $\\left(\\int_0^a x\\,dx\\right)\\left(\\int_0^b y\\,dy\\right)$.',
        choices,
        answer,
        steps: [`$\\left(\\dfrac{${a}^2}{2}\\right)\\left(\\dfrac{${b}^2}{2}\\right) = \\dfrac{${a * a * b * b}}{4} = ${vol}$.`],
        mistakeNote: 'Dikdörtgen bölgede $f(x,y) = g(x)h(y)$ ayrılabiliyorsa çift katlı integral iki tekli integralin çarpımıdır.',
      };
    },
  },

  // ── 21. DİFERANSİYEL DENKLEMLER (ODE) ───────────────────────────────────
  {
    id: 'ode-laplace',
    unit: 'diferansiyel-denklemler',
    unitTitle: 'Diferansiyel Denklemler (ODE)',
    lessonId: 'diferansiyel-denklemler/03-laplace-donusumu-ve-kararlilik',
    difficulty: 1,
    build: (rng) => {
      const cfg = rng.pick([
        { re: -2, im: 3, ans: 'Kararlı (sönümlü salınım, t → ∞ iken 0’a iner)', w1: 'Kararsız (genlik üstel patlar)', w2: 'Sürekli sabit salınım', w3: 'Tanımsız' },
        { re: 2, im: 3, ans: 'Kararsız (genlik e^(+2t) ile üstel patlar)', w1: 'Kararlı (sönümlü salınım)', w2: 'Sıfıra yakınsar', w3: 'Sabit kalır' },
      ]);
      const { choices, answer } = packTextChoices(rng, cfg.ans, [
        { text: cfg.w1, diag: 'Sol yarı düzlem ($\\text{Re}(s) < 0$) kararlı, sağ yarı düzlem ($\\text{Re}(s) > 0$) kararsızdır!' },
        { text: cfg.w2, diag: 'Sürekli sabit salınım yalnızca $\\text{Re}(s) = 0$ (sanal eksen) üzerinde görülür.' },
        { text: cfg.w3, diag: 'Kutupların gerçel kısmı $e^{at}$ zarfını belirler.' },
      ]);
      return {
        tag: 'Laplace s-Düzlemi Kutup Kararlılığı',
        diagram: { type: 'ode-pole', re: cfg.re, im: cfg.im },
        prompt: `Bir doğrusal sistemin Laplace kutupları $s = ${cfg.re} \\pm ${cfg.im}i$ noktasındadır. Zaman domeninde ($t \\to \\infty$) sistem nasıl davranır?`,
        hint: 'Zarf terimi $e^{\\text{Re}(s)\\cdot t} = e^{${cfg.re}t}$’dir.',
        choices,
        answer,
        steps: [`$\\text{Re}(s) = ${cfg.re} ${cfg.re < 0 ? '< 0$' : '> 0$'} \\Rightarrow$ **${cfg.ans}**.`],
        mistakeNote: 'Kontrol mühendisliğinde kararlılık şartı tüm kutupların sol yarı düzlemde ($\\text{Re}(s) < 0$) olmasıdır.',
      };
    },
  },
  {
    id: 'ode-char',
    unit: 'diferansiyel-denklemler',
    unitTitle: 'Diferansiyel Denklemler (ODE)',
    lessonId: 'diferansiyel-denklemler/02-ikinci-derece-ode-ve-salinimlar',
    difficulty: 2,
    build: (rng) => {
      const cfg = rng.pick([
        { b: -5, c: 6, r1: 2, r2: 3 },
        { b: -7, c: 12, r1: 3, r2: 4 },
        { b: -6, c: 8, r1: 2, r2: 4 },
      ]);
      const sum = cfg.r1 + cfg.r2;
      const { choices, answer } = packChoices(
        rng,
        sum,
        [
          { val: cfg.c, diag: 'Karakteristik kökler toplamı yerine çarpımını ($c$) buldun!' },
          { val: -sum, diag: 'İşaret hatası: $r^2 - (r_1+r_2)r + r_1r_2 = 0$ denkleminde kökler toplamı $-b$’dir!' },
          { val: cfg.r2 - cfg.r1, diag: 'Kökler farkını buldun!' },
        ],
        '',
        0,
      );
      return {
        tag: '2. Derece ODE Karakteristik Denklemi',
        prompt: `$y’’ ${cfg.b}y’ + ${cfg.c}y = 0$ sabit katsayılı homojen diferansiyel denkleminin karakteristik kökleri $r_1$ ve $r_2$’dir. $r_1 + r_2$ toplamı kaçtır?`,
        hint: 'Karakteristik denklem: $r^2 ${cfg.b}r + ${cfg.c} = 0$.',
        choices,
        answer,
        steps: [`$r^2 ${cfg.b}r + ${cfg.c} = (r - ${cfg.r1})(r - ${cfg.r2}) = 0 \\Rightarrow r_1 + r_2 = ${sum}$.`],
        mistakeNote: 'Sabit katsayılı ODE’lerde $y = e^{rt}$ koymak türevleri $r$’nin kuvvetlerine dönüştürür.',
      };
    },
  },
  {
    id: 'ode-logistic',
    unit: 'diferansiyel-denklemler',
    unitTitle: 'Diferansiyel Denklemler (ODE)',
    lessonId: 'diferansiyel-denklemler/01-yon-alanlari-ve-ayrilabilir-ode',
    difficulty: 3,
    build: (rng) => {
      const K = rng.pick([400, 600, 1000, 2000]);
      const half = K / 2;
      const { choices, answer } = packChoices(
        rng,
        half,
        [
          { val: K, diag: '$y = K$ taşıma kapasitesinde büyüme hızı $y’ = 0$ olur (en hızlı değil, durur)!' },
          { val: 0, diag: '$y = 0$’da hiç popülasyon olmadığı için büyüme hızı $0$’dır!' },
          { val: K / 4, diag: '$y(1 - y/K)$ parabolünün tepe noktası $K/4$ değil $K/2$’dedir!' },
        ],
        'birey',
        0,
      );
      return {
        tag: 'Lojistik Büyüme: Maksimum Büyüme Hızı',
        prompt: `Taşıma kapasitesi $K = ${K}$ olan bir popülasyon $y’ = r y(1 - y/${K})$ lojistik denklemine göre büyümektedir. Popülasyonun büyüme hızı ($y’$) hangi birey sayısında **maksimuma** ulaşır?`,
        hint: '$y(1 - y/K)$ parabolünün tepe noktası $y = K/2$’dedir!',
        choices,
        answer,
        steps: [`Maksimum büyüme hızı taşıma kapasitesinin tam yarısında gerçekleşir: $y = K/2 = ${half}$.`],
        mistakeNote: 'Lojistik S-eğrisinin dönüm noktası (en dik yer) daima $y = K/2$ seviyesindedir.',
      };
    },
  },

  // ── 22. İSTATİSTİK VE OLASILIK DAĞILIMLARI ──────────────────────────────
  {
    id: 'stat-zscore',
    unit: 'olasilik-istatistik',
    unitTitle: 'İstatistik ve Olasılık Dağılımları',
    lessonId: 'olasilik-istatistik/02-normal-dagilim-ve-merkezi-limit',
    difficulty: 1,
    build: (rng) => {
      const mu = rng.pick([60, 70, 75]);
      const sig = rng.pick([5, 10]);
      const z = rng.pick([1, 2, -1, 3]);
      const x = mu + z * sig;
      const { choices, answer } = packChoices(
        rng,
        z,
        [
          { val: x - mu, diag: 'Standart sapmaya ($\\sigma$) bölmeyi unuttun!' },
          { val: -z, diag: '$x - \\mu$ sırasını ters alıp $\\mu - x$ yazdın!' },
          { val: z + 1, diag: 'Bölme adımını tekrar kontrol et.' },
        ],
        '',
        0,
      );
      return {
        tag: 'Normal Dağılım z-Skoru Hesabı',
        diagram: { type: 'normal-z', mu, sig, x },
        prompt: `Ortalaması $\\mu = ${mu}$ ve standart sapması $\\sigma = ${sig}$ olan bir sınavda $x = ${x}$ puan alan öğrencinin **$z$-skoru** kaçtır?`,
        hint: '$z = \\dfrac{x - \\mu}{\\sigma}$.',
        choices,
        answer,
        steps: [`$z = \\dfrac{${x} - ${mu}}{${sig}} = ${z}$.`],
        mistakeNote: '$z$-skoru farklı sınavların puanlarını ortak standart sapma ölçeğinde karşılaştırmamızı sağlar.',
      };
    },
  },
  {
    id: 'stat-median',
    unit: 'olasilik-istatistik',
    unitTitle: 'İstatistik ve Olasılık Dağılımları',
    lessonId: 'olasilik-istatistik/01-merkezi-egilim-varyans-ve-sapma',
    difficulty: 2,
    build: (rng) => {
      const cfg = rng.pick([
        { arr: '4, 7, 9, 12, 98', med: 9, mean: 26 },
        { arr: '5, 8, 11, 14, 112', med: 11, mean: 30 },
        { arr: '2, 6, 10, 12, 90', med: 10, mean: 24 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.med,
        [
          { val: cfg.mean, diag: 'Aykırı değerden şişen aritmetik ortalamayı buldun; soru MEDYAN (ortanca) soruyor!' },
          { val: cfg.med + 3, diag: 'Sıralı 5 veride tam ortadaki $3.$ terim medyandır.' },
          { val: cfg.med - 3, diag: 'Sıralı veride $2.$ terimi seçtin.' },
        ],
        '',
        0,
      );
      return {
        tag: 'Medyan & Aykırı Değer Direnci',
        prompt: `Sıralı $\\{${cfg.arr}\\}$ veri setinin **medyanı (ortanca değeri)** kaçtır?`,
        hint: '5 verili sıralı dizide tam ortadaki $3.$ değer medyandır (uçtaki aykırı değer medyanı etkilemez!).',
        choices,
        answer,
        steps: [`Sıralı $5$ verinin $3.$ terimi $= ${cfg.med}$ (ortalama ise aykırı değer yüzünden ${cfg.mean}’a fırlamıştır!).`],
        mistakeNote: 'Gelir dağılımı gibi çarpık verilerde ortalama yerine medyan çok daha sağlıklı bir özet sunar.',
      };
    },
  },
  {
    id: 'stat-r2',
    unit: 'olasilik-istatistik',
    unitTitle: 'İstatistik ve Olasılık Dağılımları',
    lessonId: 'olasilik-istatistik/03-dogrusal-regresyon-ve-hipotez-testi',
    difficulty: 3,
    build: (rng) => {
      const cfg = rng.pick([
        { r: -0.8, r2: 64 },
        { r: 0.9, r2: 81 },
        { r: -0.7, r2: 49 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.r2,
        [
          { val: Math.abs(cfg.r) * 100, diag: '$R^2 = r^2$’dir; korelasyonun karesini almayı unuttun!' },
          { val: 100 - cfg.r2, diag: 'Açıklanan varyans ($R^2$) yerine açıklanamayan artığı ($1 - R^2$) buldun!' },
          { val: -cfg.r2, diag: '$R^2$ bir kare olduğundan asla negatif olamaz!' },
        ],
        '%',
        0,
      );
      return {
        tag: 'Doğrusal Regresyon: Belirleme Katsayısı R²',
        prompt: `İki değişken arasındaki Pearson korelasyon katsayısı $r = ${fmt(cfg.r, 1)}$ olarak hesaplanıyor. Bağımlı değişkendeki varyansın yüzde kaçı ($R^2$) doğrusal modelle açıklanmaktadır?`,
        hint: '$R^2 = r^2$ (negatif $r$’nin karesi de pozitiftir!).',
        choices,
        answer,
        steps: [`$R^2 = (${fmt(cfg.r, 1)})^2 = ${fmt(cfg.r2 / 100, 2)} = \\%${cfg.r2}$.`],
        mistakeNote: 'Korelasyonun işareti eğimin yönünü, $R^2$ ise modelin açıklama gücünü verir.',
      };
    },
  },

  // ── 23. AYRIK MATEMATİK VE GRAF TEORİSİ ─────────────────────────────────
  {
    id: 'graph-hand',
    unit: 'ayrik-matematik-ve-graflar',
    unitTitle: 'Ayrık Matematik ve Graf Teorisi',
    lessonId: 'ayrik-matematik-ve-graflar/01-konigsberg-kopruleri-ve-euler-yollari',
    difficulty: 1,
    build: (rng) => {
      const nodes = rng.pick([5, 6, 7]);
      const edges = rng.pick([7, 9, 11, 12]);
      const sumDeg = 2 * edges;
      const { choices, answer } = packChoices(
        rng,
        sumDeg,
        [
          { val: edges, diag: 'Her kenarın 2 ucu olduğu için toplam derece $|E|$ değil, $2|E|$’dir!' },
          { val: 2 * nodes, diag: 'Düğüm sayısını değil kenar sayısını $2$ ile çarpmalısın!' },
          { val: nodes + edges, diag: 'El Sıkışma Lemması: $\\sum \\deg(v) = 2|E|$.' },
        ],
        '',
        0,
      );
      return {
        tag: 'El Sıkışma Lemması (Σ deg(v) = 2|E|)',
        diagram: { type: 'graph-deg', edges, nodes },
        prompt: `$|V| = ${nodes}$ düğümü ve $|E| = ${edges}$ kenarı bulunan basit bir grafta **tüm düğümlerin dereceleri toplamı** kaçtır?`,
        hint: 'El Sıkışma Lemması: her kenar derece toplamına $2$ katkı yapar ($2|E|$).',
        choices,
        answer,
        steps: [`$\\sum \\deg(v) = 2|E| = 2(${edges}) = ${sumDeg}$.`],
        mistakeNote: 'Dereceler toplamı daima çift olduğundan, herhangi bir grafta tek dereceli düğüm sayısı mutlaka çifttir.',
      };
    },
  },
  {
    id: 'graph-tree',
    unit: 'ayrik-matematik-ve-graflar',
    unitTitle: 'Ayrık Matematik ve Graf Teorisi',
    lessonId: 'ayrik-matematik-ve-graflar/02-agaclar-ve-dijkstra-en-kisa-yol',
    difficulty: 2,
    build: (rng) => {
      const n = rng.pick([12, 18, 25, 40]);
      const e = n - 1;
      const { choices, answer } = packChoices(
        rng,
        e,
        [
          { val: n, diag: '$n$ kenar eklersen mutlaka bir çevrim (cycle) oluşur ve artık ağaç olmaz!' },
          { val: n - 2, diag: '$n - 2$ kenar grafı iki kopuk parçaya böler!' },
          { val: (n * (n - 1)) / 2, diag: 'Bu tam graf ($K_n$) kenar sayısıdır; ağaçta $|E| = n - 1$’dir.' },
        ],
        'kenar',
        0,
      );
      return {
        tag: 'Ağaç (Tree) Kenar Sayısı (n − 1)',
        prompt: `$n = ${n}$ düğümlü bağlı ve çevrimsiz bir graf (**ağaç**) tam olarak kaç kenara sahiptir?`,
        hint: 'Her ağaçta $|E| = |V| - 1$.',
        choices,
        answer,
        steps: [`$|E| = ${n} - 1 = ${e}$ kenar.`],
        mistakeNote: 'Bir ağaca $1$ kenar eklersen çevrim doğar, $1$ kenar silersen ağaç kopar.',
      };
    },
  },
  {
    id: 'graph-euler',
    unit: 'ayrik-matematik-ve-graflar',
    unitTitle: 'Ayrık Matematik ve Graf Teorisi',
    lessonId: 'ayrik-matematik-ve-graflar/01-konigsberg-kopruleri-ve-euler-yollari',
    difficulty: 3,
    build: (rng) => {
      const cfg = rng.pick([
        { degs: '2, 2, 4, 4, 2', ans: 'Euler Döngüsü vardır (0 tek dereceli düğüm)', w1: 'Yalnızca Euler Yolu vardır (döngü yok)', w2: 'Ne Euler yolu ne döngüsü vardır', w3: 'Graf bağlı değildir' },
        { degs: '3, 3, 2, 4, 2', ans: 'Euler Yolu vardır ama Döngü yoktur (tam 2 tek düğüm)', w1: 'Euler Döngüsü vardır', w2: 'Hiçbir Euler yolu yoktur', w3: 'Dört Renk Teoremi ihlal edilir' },
        { degs: '3, 3, 3, 5', ans: 'Ne Euler Yolu ne Döngüsü vardır (4 tek düğüm — Königsberg!)', w1: 'Euler Döngüsü vardır', w2: 'Euler Yolu vardır', w3: 'Ağaçtır' },
      ]);
      const { choices, answer } = packTextChoices(rng, cfg.ans, [
        { text: cfg.w1, diag: 'Tek dereceli düğüm sayısı: $0 \\to$ Euler döngüsü, $2 \\to$ yalnızca Euler yolu, $>2 \\to$ imkânsız!' },
        { text: cfg.w2, diag: 'Listedeki tek sayıların adedini say!' },
        { text: cfg.w3, diag: 'Euler ölçütü yalnızca tek dereceli düğüm adedine bakar.' },
      ]);
      return {
        tag: 'Euler Yolu & Döngüsü Ölçütü',
        prompt: `Düğüm dereceleri $\\{${cfg.degs}\\}$ olan bağlı bir graf için hangisi doğrudur?`,
        hint: 'Tek sayıların adedini say: $0 \\to$ Döngü, $2 \\to$ Yol, $\\ge 4 \\to$ Yok.',
        choices,
        answer,
        steps: [`Derece dizisi: $\\{${cfg.degs}\\} \\Rightarrow$ **${cfg.ans}**.`],
        mistakeNote: 'Euler 1736’da bu basit parite kuralıyla modern graf teorisini başlattı.',
      };
    },
  },

  // ── 24. FOURİER ANALİZİ VE SİNYAL MATEMATİĞİ ────────────────────────────
  {
    id: 'four-nyquist',
    unit: 'fourier-analizi',
    unitTitle: 'Fourier Analizi ve Sinyal Matematiği',
    lessonId: 'fourier-analizi/03-ornekleme-teoremi-ve-sinyal-isleme',
    difficulty: 1,
    build: (rng) => {
      const fmax = rng.pick([4, 8, 12, 20]);
      const fs = 2 * fmax;
      const { choices, answer } = packChoices(
        rng,
        fs,
        [
          { val: fmax, diag: 'Nyquist hızı $f_{\\max}$ değil, $2 f_{\\max}$’tır; aksi hâlde örtüşme (aliasing) olur!' },
          { val: fmax / 2, diag: '$2$ ile çarpmak yerine böldün!' },
          { val: 4 * fmax, diag: 'Minimum Nyquist sınırı $2 f_{\\max}$’tır.' },
        ],
        'kHz',
        0,
      );
      return {
        tag: 'Nyquist–Shannon Örnekleme Hızı (2 f_max)',
        diagram: { type: 'nyquist-f', fmax },
        prompt: `İçerdiği en yüksek frekans bileşeni $f_{\\max} = ${fmax}\\ \\text{kHz}$ olan bir ses sinyalini örtüşme (aliasing) olmadan dijitalleştirmek için gereken **minimum örnekleme frekansı ($f_s$)** kaç kHz’dir?`,
        hint: 'Nyquist Teoremi: $f_s \\ge 2 f_{\\max}$.',
        choices,
        answer,
        steps: [`$f_{s,\\min} = 2 \\times ${fmax} = ${fs}\\ \\text{kHz}$.`],
        mistakeNote: 'Örnekleme hızı $2f_{\\max}$ altına inerse yüksek frekanslar sahte düşük frekanslar gibi görünür.',
      };
    },
  },
  {
    id: 'four-harm',
    unit: 'fourier-analizi',
    unitTitle: 'Fourier Analizi ve Sinyal Matematiği',
    lessonId: 'fourier-analizi/01-fourier-serileri-ve-dalga-sentezi',
    difficulty: 2,
    build: (rng) => {
      const f0 = rng.pick([100, 200, 440]);
      const f3 = 3 * f0;
      const { choices, answer } = packChoices(
        rng,
        f3,
        [
          { val: 2 * f0, diag: 'Kare dalgada çift harmonikler ($2f_0, 4f_0$) yoktur; ilk üst harmonik $3f_0$’dır!' },
          { val: 5 * f0, diag: '$5f_0$ beşinci harmoniktir; ilk üst harmonik $3f_0$’dır.' },
          { val: f0 / 3, diag: 'Harmonik frekansları temel frekansın katlarıdır.' },
        ],
        'Hz',
        0,
      );
      return {
        tag: 'Kare Dalga Tek Harmonikleri',
        prompt: `Temel frekansı $f_0 = ${f0}\\ \\text{Hz}$ olan simetrik bir **kare dalganın** Fourier serisinde $f_0$’dan sonra gelen ilk sıfırdan farklı harmoniğin frekansı kaç Hz’dir?`,
        hint: 'Kare dalga yalnızca tek harmonikleri ($1f_0, 3f_0, 5f_0, \\dots$) içerir!',
        choices,
        answer,
        steps: [`İlk üst tek harmonik: $3 f_0 = 3 \\times ${f0} = ${f3}\\ \\text{Hz}$.`],
        mistakeNote: 'Kare dalgada $3.$ harmoniğin genliği temel harmoniğin $1/3$’ü, $5.$ harmoniğin $1/5$’idir.',
      };
    },
  },
  {
    id: 'four-gibbs',
    unit: 'fourier-analizi',
    unitTitle: 'Fourier Analizi ve Sinyal Matematiği',
    lessonId: 'fourier-analizi/01-fourier-serileri-ve-dalga-sentezi',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Süreksizlik köşesinde yaklaşık %9’luk taşma (Gibbs olayı) yüksekliği sabit kalır, sadece daralır',
        [
          { text: 'Harmonik sayısı arttıkça köşedeki taşma tamamen sıfırlanır', diag: 'Gibbs olayının en şaşırtıcı yanı: $N \\to \\infty$ gitse de ~%9 taşma yüksekliği yok olmaz!' },
          { text: 'Dalga düz bir doğruya dönüşür', diag: 'Sürekli bölgelerde Fourier serisi kare dalgaya kusursuz yakınsar.' },
          { text: 'Frekans spektrumu sıfırlanır', diag: 'Tek harmonikler $1/n$ hızıyla azalarak devam eder.' },
        ],
      );
      return {
        tag: 'Fourier Serisinde Gibbs Olayı',
        prompt: `Bir kare dalganın Fourier serisinde toplanan harmonik sayısı $N$ çok büyütüldüğünde sıçrama (süreksizlik) köşesinde ne gözlenir?`,
        hint: 'Sürekli sinüslerin toplamı keskin bir dikey sıçramayı aşarken küçük bir "kulakçık" bırakır.',
        choices,
        answer,
        steps: ['Süreksizlik noktasında ~$\\%9$’luk **Gibbs aşımı** daralarak köşeye sıkışır ama yüksekliği sabit kalır.'],
        mistakeNote: 'Gibbs olayı sinyal işlemede filtre tasarımında pencereleme (windowing) kullanılmasının temel sebebidir.',
      };
    },
  },

  // ── 25. SOYUT CEBİR, TOPOLOJİ VE KRİPTOGRAFİ ────────────────────────────
  {
    id: 'alg-totient',
    unit: 'soyut-cebir-ve-topoloji',
    unitTitle: 'Soyut Cebir, Topoloji ve Kriptografi',
    lessonId: 'soyut-cebir-ve-topoloji/02-rsa-acik-anahtar-kriptografisi',
    difficulty: 1,
    build: (rng) => {
      const cfg = rng.pick([
        { p: 3, q: 11, phi: 20, n: 33 },
        { p: 5, q: 11, phi: 40, n: 55 },
        { p: 7, q: 11, phi: 60, n: 77 },
        { p: 5, q: 7, phi: 24, n: 35 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.phi,
        [
          { val: cfg.n, diag: '$N = p\\cdot q$ buldun; Euler totient $\\varphi(N) = (p - 1)(q - 1)$’dir!' },
          { val: cfg.n - 1, diag: 'Asal olsaydı $N - 1$ olurdu; $N = p\\cdot q$ için $(p-1)(q-1)$ kullanılır!' },
          { val: cfg.p + cfg.q - 2, diag: '$(p-1)$ ve $(q-1)$ toplanmaz, ÇARPILIR!' },
        ],
        '',
        0,
      );
      return {
        tag: 'RSA & Euler Totient Fonksiyonu φ(N)',
        prompt: `RSA şifrelemesinde $p = ${cfg.p}$ ve $q = ${cfg.q}$ asal sayıları seçilerek $N = ${cfg.n}$ oluşturuluyor. Gizli anahtar için gereken **Euler totient değeri $\\varphi(${cfg.n})$** kaçtır?`,
        hint: 'İki farklı asalın çarpımı için $\\varphi(pq) = (p - 1)(q - 1)$.',
        choices,
        answer,
        steps: [`$\\varphi(${cfg.n}) = (${cfg.p} - 1)(${cfg.q} - 1) = ${cfg.p - 1} \\times ${cfg.q - 1} = ${cfg.phi}$.`],
        mistakeNote: 'RSA güvenliği $N$ bilinse bile $p$ ve $q$’yu bilmeden $\\varphi(N)$’yi hesaplayamamaya dayanır.',
      };
    },
  },
  {
    id: 'alg-genus',
    unit: 'soyut-cebir-ve-topoloji',
    unitTitle: 'Soyut Cebir, Topoloji ve Kriptografi',
    lessonId: 'soyut-cebir-ve-topoloji/03-topoloji-kupa-simit-ve-mobius',
    difficulty: 2,
    build: (rng) => {
      const cfg = rng.pick([
        { g: 0, name: 'Küre', chi: 2 },
        { g: 1, name: 'Simit (Torus / Kahve Kupası)', chi: 0 },
        { g: 2, name: 'İkili Simit (Çift Kulplu Kupa)', chi: -2 },
        { g: 3, name: 'Üç Delikli Yüzey', chi: -4 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.chi,
        [
          { val: 2 - cfg.g, diag: 'Formül $2 - g$ değil, $2 - 2g$’dir!' },
          { val: 2 + 2 * cfg.g, diag: 'Delik sayısı Euler karakteristiğini artırır değil AZALTIR: $\\chi = 2 - 2g$!' },
          { val: cfg.g, diag: 'Delik sayısı (genus) yerine Euler karakteristiğini ($2 - 2g$) bulmalısın.' },
        ],
        '',
        0,
      );
      return {
        tag: 'Topolojik Euler Karakteristiği (χ = 2 − 2g)',
        diagram: { type: 'topo-genus', g: cfg.g, name: cfg.name },
        prompt: `Delik sayısı (genus) $g = ${cfg.g}$ olan **${cfg.name}** yüzeyinin topolojik **Euler karakteristiği ($\\chi$)** kaçtır?`,
        hint: '$\\chi = 2 - 2g$.',
        choices,
        answer,
        steps: [`$\\chi = 2 - 2(${cfg.g}) = ${cfg.chi}$.`],
        mistakeNote: 'Homeomorfik (bükülerek birbirine dönüşen) her iki yüzeyin genus $g$ ve $\\chi$ değeri birebir aynıdır.',
      };
    },
  },
  {
    id: 'alg-group',
    unit: 'soyut-cebir-ve-topoloji',
    unitTitle: 'Soyut Cebir, Topoloji ve Kriptografi',
    lessonId: 'soyut-cebir-ve-topoloji/01-gruplar-ve-simetri-cebiri',
    difficulty: 3,
    build: (rng) => {
      const n = rng.pick([3, 4, 5, 6]);
      const ord = 2 * n;
      const { choices, answer } = packChoices(
        rng,
        ord,
        [
          { val: n, diag: 'Yalnızca $n$ adet döndürmeyi saydın; $n$ adet yansıtma simetrisini de eklemelisin ($2n$)!' },
          { val: n * n, diag: 'Dihedral grubun eleman sayısı $n^2$ değil, $2n$’dir.' },
          { val: n + 1, diag: '$n$ döndürme + $n$ yansıtma $= 2n$.' },
        ],
        'simetri',
        0,
      );
      return {
        tag: 'Dihedral Simetri Grubu D_n Mertebesi',
        prompt: `Düzgün bir **${n}-genin** tüm döndürme ve yansıtma simetrilerini içeren **Dihedral Grubu ($D_{${n}}$)** toplam kaç elemandan oluşur?`,
        hint: '$n$ adet döndürme + $n$ adet yansıtma $= 2n$.',
        choices,
        answer,
        steps: [`$|D_{${n}}| = 2 \\times ${n} = ${ord}$ simetri.`],
        mistakeNote: '$n \\ge 3$ için $D_n$ grupları değişmeli (Abelyen) değildir: $r\\cdot s \\neq s\\cdot r$.',
      };
    },
  },
];

export function updateTheta(theta: number, diff: Difficulty, correct: boolean): number {
  const expected = 1 / (1 + Math.exp(-(theta - diff) * 1.4));
  const next = theta + 0.55 * ((correct ? 1 : 0) - expected);
  return Math.max(0.8, Math.min(3.2, Number(next.toFixed(2))));
}

export function computeSatScore(records: { difficulty: Difficulty; correct: boolean; usedHint: boolean }[]) {
  if (!records.length) return { sat: 200, pct: 0, rank: '📐 Matematik Çırağı' };
  let earned = 0, maxPts = 0;
  for (const r of records) {
    const w = r.difficulty === 1 ? 1.0 : r.difficulty === 2 ? 1.35 : 1.75;
    maxPts += w;
    if (r.correct) earned += r.usedHint ? w * 0.85 : w;
  }
  const sat = Math.round((200 + (earned / maxPts) * 600) / 10) * 10;
  const pct = Math.round((records.filter((r) => r.correct).length / records.length) * 100);
  const rank =
    sat >= 740 ? '🏆 Fields Madalyası Adayı'
      : sat >= 640 ? '🧠 Teorem İspatçısı'
      : sat >= 520 ? '📐 Analiz Uzmanı'
      : sat >= 380 ? '🔢 Problem Çözücü'
      : '📐 Matematik Çırağı';
  return { sat, pct, rank };
}

export function generateNextQuestion(
  rng: Rng,
  allowedUnits: string[],
  theta: number,
  adaptive: boolean,
  usedIds: Set<string>,
): GeneratedQuestion {
  const pool = GENERATORS.filter((g) => allowedUnits.length === 0 || allowedUnits.includes(g.unit));
  const fresh = pool.filter((g) => !usedIds.has(g.id));
  const candidates = fresh.length > 0 ? fresh : pool;
  const targetDiff: Difficulty = adaptive ? (theta < 1.55 ? 1 : theta > 2.35 ? 3 : 2) : (rng.int(1, 3) as Difficulty);
  const exact = candidates.filter((g) => g.difficulty === targetDiff);
  const near = candidates.filter((g) => Math.abs(g.difficulty - targetDiff) <= 1);
  const chosen = exact.length > 0 ? rng.pick(exact) : near.length > 0 ? rng.pick(near) : rng.pick(candidates);
  usedIds.add(chosen.id);
  const body = chosen.build(rng);
  return { id: chosen.id, unit: chosen.unit, unitTitle: chosen.unitTitle, lessonId: chosen.lessonId, difficulty: chosen.difficulty, ...body };
}
