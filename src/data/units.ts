// Açık Matematik — Ünite tanımları.
export type Track = 'lise' | 'universite' | 'ortak';

export interface Unit {
  slug: string;
  title: string;
  description: string;
  icon: string;
  level: 'Lise' | 'Üniversite' | 'Lise & Üniversite';
  track: Track;
  curriculumTag: string;
  color: string;
}

export const units: Unit[] = [
  {
    slug: 'mantik-ve-kumeler',
    title: 'Mantık ve Kümeler',
    description:
      'Matematiksel ispat nasıl kurulur? Önermeler, doğruluk tabloları, niceleyiciler, tümevarım ve Venn diyagramları.',
    icon: '🧠',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'TYT / AYT · Temel Matematik',
    color: '#6741d9',
  },
  {
    slug: 'sayilar-ve-bolunebilme',
    title: 'Sayı Sistemleri ve Sayılar Teorisi',
    description:
      '√2 neden kesir olarak yazılamaz? Sayı kümeleri, Eratosthenes asal kalburu, EBOB–EKOK ve modüler saat aritmetiği.',
    icon: '🔢',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'TYT · Sayılar Teorisi',
    color: '#1971c2',
  },
  {
    slug: 'denklemler-ve-esitsizlikler',
    title: 'Denklemler, Eşitsizlikler ve Mutlak Değer',
    description:
      'İki doğru nerede kesişir, diskriminant parabolün kaderini nasıl belirler? 1. ve 2. derece denklemler, işaret tablosu ve mutlak değer.',
    icon: '⚖️',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'TYT / AYT · Cebir',
    color: '#0ca678',
  },
  {
    slug: 'fonksiyonlar',
    title: 'Fonksiyonlar ve Dönüşümler',
    description:
      'f(x − 3) grafiği neden sola değil sağa kayar? Düşey/yatay doğru testleri, bileşke–ters fonksiyon ve grafik dönüşümleri.',
    icon: '📈',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'TYT / AYT · Analiz Temeli',
    color: '#e8590c',
  },
  {
    slug: 'polinomlar-ve-parabol',
    title: 'Polinomlar ve Parabol',
    description:
      'Bölme yapmadan kalanı 1 saniyede nasıl bulursun? Kalan Teoremi, kök katlılığı, parabol tepe noktası ve optimizasyon.',
    icon: '🎢',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · Cebir',
    color: '#ae3ec9',
  },
  {
    slug: 'ustel-ve-logaritma',
    title: 'Üstel ve Logaritmik Fonksiyonlar',
    description:
      'Euler sayısı e = 2,718… neden bileşik faizden çıkar? Üstel büyüme, logaritma özellikleri, taban değişimi ve 72 Kuralı.',
    icon: '🪵',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · Analiz Temeli',
    color: '#0b7285',
  },
  {
    slug: 'trigonometri',
    title: 'Trigonometri ve Birim Çember',
    description:
      'Sinüs ve kosinüs neden bir çemberin gölgeleridir? Birim çember, toplam–fark, yarım açı ve sinüs–kosinüs teoremleri.',
    icon: '📐',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · Trigonometri',
    color: '#d9480f',
  },
  {
    slug: 'diziler-ve-seriler',
    title: 'Diziler, Seriler ve Yakınsaklık',
    description:
      'Sonsuz tane pozitif sayının toplamı nasıl sonlu çıkar? Aritmetik/geometrik diziler, Zeno paradoksu ve Taylor serileri.',
    icon: '🌀',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · Kalkülüs II',
    color: '#5f3dc4',
  },
  {
    slug: 'sayma-ve-olasilik',
    title: 'Permütasyon, Kombinasyon ve Olasılık',
    description:
      '%99 doğru bir tıbbi test neden nadir bir hastalıkta çoğu kez yanılır? Sayma ilkesi, Pascal–Binom ve Bayes Teoremi.',
    icon: '🎲',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'TYT / AYT · Olasılık',
    color: '#2b8a3e',
  },
  {
    slug: 'karmasik-sayilar',
    title: 'Karmaşık Sayılar',
    description:
      '−1’in karekökü neden 90° döndürmedir? Argand düzlemi, Euler’in e^(iπ) + 1 = 0 özdeşliği ve De Moivre birliğin kökleri.',
    icon: '🌌',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · Kompleks Analiz',
    color: '#1864ab',
  },
  {
    slug: 'ucgenler-ve-cokgenler',
    title: 'Üçgenler, Benzerlik ve Çokgenler',
    description:
      'Pisagor kareleri, Öklid yüksekliği, Thales benzerlik k² alan kuralı ve Euler doğrusu üzerinde dizilen G, O, H merkezleri.',
    icon: '🔺',
    level: 'Lise',
    track: 'lise',
    curriculumTag: 'TYT / AYT · Geometri',
    color: '#e67700',
  },
  {
    slug: 'cember-ve-daire',
    title: 'Çember, Daire ve Yaylar',
    description:
      'Arşimet 96-genle π’yi nasıl sıkıştırdı? Çevre–merkez açılar, Thales 90° çap kuralı, kiriş kuvveti ve daire dilimi alanı.',
    icon: '⭕',
    level: 'Lise',
    track: 'lise',
    curriculumTag: 'TYT / AYT · Geometri',
    color: '#c2255c',
  },
  {
    slug: 'analitik-geometri',
    title: 'Analitik Geometri ve Konikler',
    description:
      'Gezegen yörüngeleri ve uydu antenleri neden konik kesitidir? Doğru eğimi, nokta–doğru uzaklığı, elips, parabol ve dışmerkezlik (e).',
    icon: '🧭',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · Analitik Geometri',
    color: '#0c8599',
  },
  {
    slug: 'kati-cisimler',
    title: 'Uzay Geometrisi ve Katı Cisimler',
    description:
      'Arşimet’in mezar taşındaki 1 : 2 : 3 koni–küre–silindir oranı, Cavalieri ilkesi ve 5 Platonik cisimde Euler V − E + F = 2.',
    icon: '🧊',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'TYT / AYT · Uzay Geometrisi',
    color: '#364fc7',
  },
  {
    slug: 'vektorler',
    title: 'Vektörler ve Uzayda Doğru–Düzlem',
    description:
      'İki vektörün dik olduğunu 1 saniyede nasıl anlarsın? 2B/3B toplama, nokta çarpım, izdüşüm, çapraz çarpım ve 3B düzlem denklemi.',
    icon: '➡️',
    level: 'Üniversite',
    track: 'universite',
    curriculumTag: 'Üniversite · Analitik & Lineer',
    color: '#2f9e44',
  },
  {
    slug: 'limit-ve-sureklilik',
    title: 'Limit ve Süreklilik',
    description:
      '0/0 belirsizliği nasıl bir sayıya eşittir? ε–δ kesin limit tanımı, Sıkıştırma Teoremi ve Ara Değer Teoremi.',
    icon: '🎯',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · Kalkülüs I',
    color: '#d9480f',
  },
  {
    slug: 'turev-ve-uygulamalari',
    title: 'Türev ve Uygulamaları',
    description:
      'Anlık hız ve teğet eğimi nasıl doğar? Zincir kuralı, L’Hôpital, ekstremum/optimizasyon ve 2. türev eğrilik analizi.',
    icon: '📉',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · Kalkülüs I',
    color: '#e03131',
  },
  {
    slug: 'integral-ve-alan',
    title: 'İntegral ve Alan–Hacim Hesabı',
    description:
      'Sonsuz ince dikdörtgenlerin toplamı türevin nasıl tam tersi olur? Riemann toplamı, Kalkülüsün Temel Teoremi ve dönel hacim.',
    icon: '∫',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · Kalkülüs I–II',
    color: '#1971c2',
  },
  {
    slug: 'lineer-cebir',
    title: 'Lineer Cebir: Matrisler ve Özdeğerler',
    description:
      'Bir matris uzayı nasıl büker ve hangi yönler asla dönmez? Doğrusal dönüşümler, determinant, Gauss ve özdeğerler (Av = λv).',
    icon: '🧮',
    level: 'Üniversite',
    track: 'universite',
    curriculumTag: 'Üniversite · Lineer Cebir',
    color: '#5f3dc4',
  },
  {
    slug: 'cok-degiskenli-kalkulus',
    title: 'Çok Değişkenli Kalkülüs',
    description:
      'Bir dağın en dik tırmanış yönü nasıl bulunur? Kısmi türevler, teğet düzlem, gradyan vektörü (∇f) ve çift katlı integral.',
    icon: '🏔️',
    level: 'Üniversite',
    track: 'universite',
    curriculumTag: 'Üniversite · Kalkülüs III',
    color: '#087f5b',
  },
  {
    slug: 'diferansiyel-denklemler',
    title: 'Diferansiyel Denklemler (ODE)',
    description:
      'Yaylar nasıl sönümlenir, salgınlar nasıl lojistik eğri çizer? Yön alanları, 2. derece ODE’ler ve Laplace kutup kararlılığı.',
    icon: '🌊',
    level: 'Üniversite',
    track: 'universite',
    curriculumTag: 'Üniversite · Diferansiyel Denklemler',
    color: '#1864ab',
  },
  {
    slug: 'olasilik-istatistik',
    title: 'İstatistik ve Olasılık Dağılımları',
    description:
      'Zarların ortalaması neden her zaman çan eğrisine dönüşür? Aykırı değer, Normal dağılım, Merkezî Limit Teoremi ve doğrusal regresyon.',
    icon: '📊',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'TYT / Üniversite · İstatistik',
    color: '#0b7285',
  },
  {
    slug: 'ayrik-matematik-ve-graflar',
    title: 'Ayrık Matematik ve Graf Teorisi',
    description:
      'Königsberg’in 7 köprüsü neden geçilemez ve navigasyon en kısa yolu nasıl bulur? Euler yolları, Dijkstra ve Dört Renk Teoremi.',
    icon: '🕸️',
    level: 'Üniversite',
    track: 'universite',
    curriculumTag: 'Üniversite · Ayrık Matematik',
    color: '#e67700',
  },
  {
    slug: 'fourier-analizi',
    title: 'Fourier Analizi ve Sinyal Matematiği',
    description:
      'MP3 ve JPEG dosyaları nasıl sıkıştırılır? Kare dalga Fourier sentezi, frekans spektrumu ve Nyquist örnekleme teoremi.',
    icon: '🎵',
    level: 'Üniversite',
    track: 'universite',
    curriculumTag: 'Üniversite · Sinyal & Analiz',
    color: '#9c36b5',
  },
  {
    slug: 'soyut-cebir-ve-topoloji',
    title: 'Soyut Cebir, Topoloji ve Kriptografi',
    description:
      'İnterneti koruyan RSA şifrelemesi nasıl çalışır ve kahve kupası neden simite eşittir? Simetri grupları (D₃), RSA ve Möbius şeridi.',
    icon: '🍩',
    level: 'Üniversite',
    track: 'universite',
    curriculumTag: 'Üniversite · Soyut Cebir & Topoloji',
    color: '#c92a2a',
  },
];

export const getUnit = (slug: string) => units.find((u) => u.slug === slug);
