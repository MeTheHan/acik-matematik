// Açık Matematik — Ünite rozetleri ve ünite sonu 3 soruluk karma testler
export interface UnitQuestion {
  q: string;
  options: string[];
  answer: number;
  explanation: string;
}

export const unitBadges: Record<string, { title: string; icon: string }> = {
  'mantik-ve-kumeler': { title: 'Mantık Mimarı', icon: '🧠' },
  'sayilar-ve-bolunebilme': { title: 'Sayılar Kâşifi', icon: '🔢' },
  'denklemler-ve-esitsizlikler': { title: 'Cebir Ustası', icon: '⚖️' },
  fonksiyonlar: { title: 'Dönüşüm Stratejisti', icon: '📈' },
  'polinomlar-ve-parabol': { title: 'Parabol Mühendisi', icon: '🎢' },
  'ustel-ve-logaritma': { title: 'Euler’in İzinde', icon: '🪵' },
  trigonometri: { title: 'Birim Çember Ustası', icon: '📐' },
  'diziler-ve-seriler': { title: 'Sonsuz Seri Kâşifi', icon: '🌀' },
  'sayma-ve-olasilik': { title: 'Bayes Stratejisti', icon: '🎲' },
  'karmasik-sayilar': { title: 'Argand Gezgini', icon: '🌌' },
  'ucgenler-ve-cokgenler': { title: 'Öklid Mimarı', icon: '🔺' },
  'cember-ve-daire': { title: 'Arşimet’in Varisi', icon: '⭕' },
  'analitik-geometri': { title: 'Descartes Kâşifi', icon: '🧭' },
  'kati-cisimler': { title: 'Uzay Geometri Ustası', icon: '🧊' },
  vektorler: { title: 'Vektör Stratejisti', icon: '➡️' },
  'limit-ve-sureklilik': { title: 'Limit Kâşifi', icon: '🎯' },
  'turev-ve-uygulamalari': { title: 'Newton’un Analisti', icon: '📉' },
  'integral-ve-alan': { title: 'Riemann Mühendisi', icon: '∫' },
  'lineer-cebir': { title: 'Özdeğer Ustası', icon: '🧮' },
  'cok-degiskenli-kalkulus': { title: 'Gradyan Gezgini', icon: '🏔️' },
  'diferansiyel-denklemler': { title: 'Laplace Mühendisi', icon: '🌊' },
  'olasilik-istatistik': { title: 'Gauss Analisti', icon: '📊' },
  'ayrik-matematik-ve-graflar': { title: 'Graf Stratejisti', icon: '🕸️' },
  'fourier-analizi': { title: 'Harmonik Besteci', icon: '🎵' },
  'soyut-cebir-ve-topoloji': { title: 'Topoloji & Şifre Ustası', icon: '🍩' },
};

export const unitQuizzes: Record<string, UnitQuestion[]> = {
  'mantik-ve-kumeler': [
    { q: '$p \\Rightarrow q$ koşullu önermesi yalnızca hangi durumda **yanlış ($0$)** olur?', options: ['$p=0, q=0$', '$p=0, q=1$', '$p=1, q=0$', '$p=1, q=1$'], answer: 2, explanation: 'Koşullu önerme ($1 \\Rightarrow 0 \\equiv 0$) yalnızca söz verilip tutulmadığında yanlıştır.' },
    { q: 'De Morgan kuralına göre $(p \\wedge q)’$ önermesi hangisine denktir?', options: ['$p’ \\wedge q’$', '$p’ \\vee q’$', '$p \\vee q$', '$p \\Rightarrow q$'], answer: 1, explanation: 'Değil içeri dağılırken “ve” ($\\wedge$) bağlacı “veya” ($\\vee$) bağlacına döner: $p’ \\vee q’$.' },
    { q: '$s(A) = 12$, $s(B) = 9$ ve $s(A \\cap B) = 4$ ise $s(A \\cup B)$ kaçtır?', options: ['21', '17', '25', '13'], answer: 1, explanation: 'İçerme–dışlama: $s(A \\cup B) = 12 + 9 - 4 = 17$.' },
  ],
  'sayilar-ve-bolunebilme': [
    { q: 'Aşağıdaki sayılardan hangisi **irrasyonel** bir sayıdır?', options: ['$0{,}\\overline{3}$', '$\\sqrt{16}$', '$\\sqrt{2}$', '$-7/5$'], answer: 2, explanation: '$\\sqrt{2}$ iki tam sayının oranı ($a/b$) şeklinde yazılamaz; ondalık açılımı devretmeden sonsuza gider.' },
    { q: 'En küçük ve tek çift asal sayı hangisidir?', options: ['1', '2', '3', '0'], answer: 1, explanation: '$1$ asal değildir; $2$ hem en küçük asal hem de tek çift asal sayıdır.' },
    { q: 'Bugün Salı ise $100$ gün sonra hangi gün olur? ($100 \\equiv ? \\pmod 7$)', options: ['Salı', 'Çarşamba', 'Perşembe', 'Cuma'], answer: 2, explanation: '$100 = 14 \\times 7 + 2 \\Rightarrow 100 \\equiv 2 \\pmod 7$; Salı + 2 gün = Perşembe.' },
  ],
  'denklemler-ve-esitsizlikler': [
    { q: '$ax^2 + bx + c = 0$ denkleminin birbirinden farklı iki reel kökü olması için diskriminant ($\\Delta$) ne olmalıdır?', options: ['$\\Delta < 0$', '$\\Delta = 0$', '$\\Delta > 0$', '$\\Delta = 1$'], answer: 2, explanation: '$\\Delta = b^2 - 4ac > 0$ olduğunda karekök reel ve sıfırdan farklıdır, dolayısıyla iki farklı reel kök vardır.' },
    { q: '$x^2 - 7x + 10 = 0$ denkleminin kökler toplamı ($x_1 + x_2$) ve kökler çarpımı ($x_1 x_2$) sırasıyla kaçtır?', options: ['$-7$ ve $10$', '$7$ ve $10$', '$7$ ve $-10$', '$10$ ve $7$'], answer: 1, explanation: 'Vieta formülleri: $x_1 + x_2 = -b/a = 7$ ve $x_1 x_2 = c/a = 10$.' },
    { q: '$|x - 3| < 5$ eşitsizliğinin çözüm aralığı hangisidir?', options: ['$(-2, 8)$', '$(-5, 5)$', '$(-8, 2)$', '$(3, 8)$'], answer: 0, explanation: '$-5 < x - 3 < 5 \\Rightarrow -2 < x < 8$, yani $3$ merkezli $5$ yarıçaplı açık aralık.' },
  ],
  fonksiyonlar: [
    { q: 'Bir grafiğin fonksiyon olup olmadığını anlamak için hangi geometrik test uygulanır?', options: ['Yatay doğru testi', 'Düşey doğru testi', 'Eğim testi', 'Alan testi'], answer: 1, explanation: 'Düşey doğru grafiği her $x$ için en fazla $1$ noktada kesiyorsa o bağıntı bir fonksiyondur.' },
    { q: '$f(x) = 3x - 5$ fonksiyonunun tersi $f^{-1}(x)$ hangisidir?', options: ['$(x + 5)/3$', '$(x - 5)/3$', '$3x + 5$', '$1/(3x - 5)$'], answer: 0, explanation: '$y = 3x - 5 \\Rightarrow x = (y + 5)/3 \\Rightarrow f^{-1}(x) = (x + 5)/3$.' },
    { q: '$y = f(x)$ grafiğinden $y = f(x - 4)$ grafiğini elde etmek için eğri hangi yöne ötelenir?', options: ['4 birim sola', '4 birim sağa', '4 birim yukarı', '4 birim aşağı'], answer: 1, explanation: 'Aynı çıktıyı almak için $x$’in $4$ büyük olması gerekir; bu nedenle $f(x - 4)$ grafiği $4$ birim **sağa** öteler!' },
  ],
  'polinomlar-ve-parabol': [
    { q: '$P(x) = x^3 - 2x + 5$ polinomunun $(x - 2)$ ile bölümünden kalan kaçtır?', options: ['5', '9', '11', '17'], answer: 1, explanation: 'Kalan Teoremi gereği kalan $= P(2) = 2^3 - 2(2) + 5 = 8 - 4 + 5 = 9$.' },
    { q: 'Bir polinomda çift katlı kök (ör. $(x - 3)^2$) $x$-ekseninde grafikte nasıl görünür?', options: ['Ekseni dik keser', 'Eksene teğet olup geri döner', 'Asimptot oluşturur', 'Ekseni kesmez'], answer: 1, explanation: 'Çift kuvvet işaret değiştirmediği için grafik $x$-eksenine dokunup (teğet olup) geldiği tarafa döner.' },
    { q: '$y = x^2 - 6x + 11$ parabolünün tepe noktası $T(r, k)$ hangisidir?', options: ['$(3, 2)$', '$(-3, 2)$', '$(3, 11)$', '$(6, 11)$'], answer: 0, explanation: '$r = -b/(2a) = 6/2 = 3$, $k = f(3) = 9 - 18 + 11 = 2 \\Rightarrow T(3, 2)$.' },
  ],
  'ustel-ve-logaritma': [
    { q: '$\\log_2(32) + \\log_3(27)$ toplamı kaçtır?', options: ['6', '8', '10', '15'], answer: 1, explanation: '$2^5 = 32 \\Rightarrow \\log_2(32) = 5$ ve $3^3 = 27 \\Rightarrow \\log_3(27) = 3$; toplam $= 8$.' },
    { q: 'Logaritma özelliklerine göre $\\log_a(x \\cdot y)$ hangisine eşittir?', options: ['$\\log_a x \\cdot \\log_a y$', '$\\log_a x + \\log_a y$', '$\\log_a x - \\log_a y$', '$(\\log_a x)^y$'], answer: 1, explanation: 'Logaritma çarpımı toplama dönüştürür: $\\log_a(xy) = \\log_a x + \\log_a y$.' },
    { q: 'Bileşik faiz sıklığı $n \\to \\infty$ giderken $(1 + 1/n)^n$ ifadesi hangi ünlü sabite yakınsar?', options: ['$\\pi \\approx 3{,}14$', '$e \\approx 2{,}718$', '$\\varphi \\approx 1{,}618$', '$2$'], answer: 1, explanation: 'Sürekli bileşik büyümenin limiti Euler sayısı $e = 2{,}71828\\dots$’dir.' },
  ],
  trigonometri: [
    { q: 'Birim çemberde $\\sin^2\\theta + \\cos^2\\theta$ toplamı her açı için neye eşittir?', options: ['0', '1', '2', '$\\tan\\theta$'], answer: 1, explanation: 'Birim çember denklemi $x^2 + y^2 = 1$ doğrudan Pisagor özdeşliğini verir: $\\cos^2\\theta + \\sin^2\\theta = 1$.' },
    { q: '$\\sin(2\\alpha)$ yarım açı özdeşliği hangisidir?', options: ['$2\\sin\\alpha$', '$2\\sin\\alpha\\cos\\alpha$', '$\\cos^2\\alpha - \\sin^2\\alpha$', '$\\sin^2\\alpha$'], answer: 1, explanation: 'Toplam formülünde $\\beta = \\alpha$ yazıldığında $\\sin(2\\alpha) = 2\\sin\\alpha\\cos\\alpha$ elde edilir.' },
    { q: 'Kosinüs teoreminde ($c^2 = a^2 + b^2 - 2ab\\cos C$) $C = 90^\\circ$ olduğunda teorem neye dönüşür?', options: ['Sinüs teoremine', 'Pisagor teoremine ($c^2 = a^2 + b^2$)', 'Thales teoremine', 'Euler özdeşliğine'], answer: 1, explanation: '$\\cos 90^\\circ = 0$ olduğundan $-2ab\\cos C$ terimi sıfırlanır ve $c^2 = a^2 + b^2$ kalır.' },
  ],
  'diziler-ve-seriler': [
    { q: 'İlk terimi $a_1 = 3$ ve ortak farkı $d = 4$ olan aritmetik dizinin $10.$ terimi ($a_{10}$) kaçtır?', options: ['36', '39', '40', '43'], answer: 1, explanation: '$a_{10} = a_1 + 9d = 3 + 9(4) = 39$.' },
    { q: 'Sonsuz geometrik seri $\\sum_{n=0}^{\\infty} a r^n$ hangi şart altında sonlu bir toplama yakınsar?', options: ['$|r| > 1$', '$|r| < 1$', '$r = 1$', 'Her $r$ için'], answer: 1, explanation: 'Yalnızca $|r| < 1$ iken terimler yeterince hızlı küçülür ve $S_\\infty = a / (1 - r)$ yakınsar.' },
    { q: 'Harmonik seri $1 + 1/2 + 1/3 + 1/4 + \\dots$ için aşağıdakilerden hangisi doğrudur?', options: ['$2$’ye yakınsar', '$\\pi$’ye yakınsar', 'Terimleri $0$’a gitse de sonsuza ıraksar', 'Salınım yapar'], answer: 2, explanation: 'Oresme ispatıyla $1/3+1/4 > 1/2$, $1/5+\\dots+1/8 > 1/2$ olduğundan harmonik seri sonsuza ıraksar!' },
  ],
  'sayma-ve-olasilik': [
    { q: '$6$ kişilik bir ekipten $2$ kişilik bir komite (sıra önemsiz) kaç farklı şekilde seçilebilir?', options: ['12', '15', '30', '36'], answer: 1, explanation: 'Sıra önemsiz olduğu için kombinasyon: $C(6, 2) = (6 \\times 5)/2 = 15$.' },
    { q: 'Pascal üçgeninin $n.$ satırındaki tüm binom katsayılarının toplamı $\\sum_{r=0}^n \\binom{n}{r}$ neye eşittir?', options: ['$n^2$', '$2^n$', '$n!$', '$2n$'], answer: 1, explanation: '$(1 + 1)^n = 2^n$ (aynı zamanda $n$ elemanlı kümenin alt küme sayısıdır).' },
    { q: 'Bayes Teoremi neyi hesaplamamızı sağlar?', options: ['Yeni bir kanıt ($B$) gözlendiğinde bir hipotezin ($A$) güncellenmiş koşullu olasılığını $P(A|B)$', 'İki olayın farkını', 'Sadece zar olasılığını', 'Ortalama değeri'], answer: 0, explanation: '$P(A|B) = P(B|A)P(A)/P(B)$ ile ters koşullu olasılık hesaplanır.' },
  ],
  'karmasik-sayilar': [
    { q: 'Sanal birim $i = \\sqrt{-1}$ için $i^{43}$ kuvveti hangisine eşittir?', options: ['$1$', '$-1$', '$i$', '$-i$'], answer: 3, explanation: '$43 = 4 \\times 10 + 3 \\Rightarrow i^{43} = i^3 = -i$.' },
    { q: 'Argand düzleminde bir $z$ karmaşık sayısını $i$ ile çarpmak geometrik olarak ne yapar?', options: ['Uzunluğunu 2 katına çıkarır', 'Orijin etrafında saat yönünün tersine $90^\\circ$ döndürür', '$x$-eksenine göre simetrisini alır', 'Sıfırlar'], answer: 1, explanation: '$i = e^{i\\pi/2}$ olduğundan $z \\cdot i$ modülü değiştirmez, açıyı $+90^\\circ$ artırır.' },
    { q: 'Euler’in ünlü özdeşliği $e^{i\\pi} + 1$ neye eşittir?', options: ['$i$', '$0$', '$2$', '$-1$'], answer: 1, explanation: '$e^{i\\pi} = \\cos\\pi + i\\sin\\pi = -1 + 0i = -1 \\Rightarrow e^{i\\pi} + 1 = 0$.' },
  ],
  'ucgenler-ve-cokgenler': [
    { q: 'İki benzer üçgenin kenar uzunlukları oranı $k = 3$ ise alanları oranı kaçtır?', options: ['3', '6', '9', '27'], answer: 2, explanation: 'Benzer şekillerde alanlar oranı benzerlik oranının karesine ($k^2 = 3^2 = 9$) eşittir.' },
    { q: 'Öklid yükseklik bağıntısına göre dik köşeden inen yükseklik $h$ hipotenüsü $p = 4$ ve $k = 9$ bölerse $h$ kaçtır?', options: ['5', '6', '6,5', '13'], answer: 1, explanation: '$h^2 = p \\cdot k = 4 \\times 9 = 36 \\Rightarrow h = 6$.' },
    { q: 'Bir üçgenin kenarortaylarının kesiştiği ağırlık merkezi ($G$), her kenarortayı hangi oranda böler?', options: ['1 : 1', '2 : 1 (köşeye 2, kenara 1)', '3 : 1', '3 : 2'], answer: 1, explanation: 'Ağırlık merkezi köşeye $2$ birim, karşı kenara $1$ birim uzaklıktadır.' },
  ],
  'cember-ve-daire': [
    { q: 'Bir çemberde çapı gören çevre açının ölçüsü her zaman kaç derecedir?', options: ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$180^\\circ$'], answer: 2, explanation: 'Thales Teoremi: çap $180^\\circ$’lik yayı gördüğü için çevre açı $180^\\circ/2 = 90^\\circ$’dir.' },
    { q: 'Çember içinde kesişen iki kirişte $PA = 4$, $PB = 6$ ve $PC = 3$ ise $PD$ kaçtır?', options: ['6', '8', '9', '12'], answer: 1, explanation: 'İç kuvvet teoremi: $PA \\cdot PB = PC \\cdot PD \\Rightarrow 4 \\times 6 = 3 \\times PD \\Rightarrow PD = 8$.' },
    { q: 'Yarıçapı $r = 6$ olan dairede merkez açısı $60^\\circ$ olan dilimin alanı kaç $\\pi$’dir?', options: ['$3\\pi$', '$6\\pi$', '$12\\pi$', '$36\\pi$'], answer: 1, explanation: '$A = \\frac{60}{360}\\pi(6^2) = \\frac{1}{6}\\cdot 36\\pi = 6\\pi$.' },
  ],
  'analitik-geometri': [
    { q: 'Eğimi $m_1 = 2/3$ olan bir doğruya **dik** olan doğrunun eğimi ($m_2$) kaçtır?', options: ['$2/3$', '$-2/3$', '$3/2$', '$-3/2$'], answer: 3, explanation: 'Dik doğruların eğimleri çarpımı $-1$’dir ($m_1 m_2 = -1 \\Rightarrow m_2 = -3/2$).' },
    { q: 'Konik kesitlerinde dışmerkezlik $e = 1$ olduğunda hangi eğri elde edilir?', options: ['Çember', 'Elips', 'Parabol', 'Hiperbol'], answer: 2, explanation: '$e = 0$ çember, $0 < e < 1$ elips, $e = 1$ parabol, $e > 1$ hiperboldür.' },
    { q: 'Bir elipste ($x^2/25 + y^2/9 = 1$) odakların merkeze uzaklığı ($c$) kaçtır?', options: ['3', '4', '5', '16'], answer: 1, explanation: '$c^2 = a^2 - b^2 = 25 - 9 = 16 \\Rightarrow c = 4$.' },
  ],
  'kati-cisimler': [
    { q: 'Aynı taban alanına ve aynı yüksekliğe sahip bir piramidin hacmi, prizmanın hacminin kaçta kaçıdır?', options: ['$1/2$', '$1/3$', '$1/4$', '$2/3$'], answer: 1, explanation: '$V_{\\text{piramit}} = \\frac{1}{3} A_{\\text{taban}} \\cdot h$.' },
    { q: 'Yarıçapı $r$ olan bir küre, aynı yarıçaplı ve $h = 2r$ yüksekliğindeki silindirin hacminin kaçta kaçını doldurur?', options: ['$1/3$', '$1/2$', '$2/3$', '$3/4$'], answer: 2, explanation: 'Arşimet’in $1:2:3$ oranı: $V_{\\text{küre}} = \\frac{4}{3}\\pi r^3 = \\frac{2}{3}(2\\pi r^3) = \\frac{2}{3}V_{\\text{silindir}}$.' },
    { q: 'Euler çokyüzlü formülüne göre tüm dışbükey çokyüzlülerde $V - E + F$ değeri kaçtır?', options: ['0', '1', '2', '4'], answer: 2, explanation: 'Örneğin küpte $V=8, E=12, F=6 \\Rightarrow 8 - 12 + 6 = 2$.' },
  ],
  vektorler: [
    { q: 'Sıfırdan farklı iki vektörün birbirine **dik** olması için nokta çarpımları ($\\vec{u} \\cdot \\vec{v}$) kaç olmalıdır?', options: ['$-1$', '$0$', '$1$', '$\\|\\vec{u}\\|\\|\\vec{v}\\|$'], answer: 1, explanation: '$\\cos 90^\\circ = 0$ olduğundan $\\vec{u} \\perp \\vec{v} \\iff \\vec{u} \\cdot \\vec{v} = 0$.' },
    { q: '3B uzayda $\\vec{u} \\times \\vec{v}$ çapraz çarpım vektörünün yönü nasıldır?', options: ['$\\vec{u}$ ile aynı', 'Hem $\\vec{u}$’ya hem $\\vec{v}$’ye dik (sağ el kuralı)', '$\\vec{v}$ ile aynı', 'Skaler bir sayıdır'], answer: 1, explanation: 'Çapraz çarpım, iki vektörün oluşturduğu düzleme dik yeni bir vektör üretir.' },
    { q: 'Çapraz çarpımın büyüklüğü $\\|\\vec{u} \\times \\vec{v}\\|$ geometrik olarak neye eşittir?', options: ['İki vektörün toplam uzunluğuna', 'Vektörlerin oluşturduğu paralelkenarın alanına', 'Üçgenin çevresine', 'İki vektör arasındaki açıya'], answer: 1, explanation: '$\\|\\vec{u} \\times \\vec{v}\\| = \\|\\vec{u}\\|\\|\\vec{v}\\|\\sin\\theta = \\text{Paralelkenar Alanı}$.' },
  ],
  'limit-ve-sureklilik': [
    { q: '$\\lim_{x \\to 0} \\dfrac{\\sin x}{x}$ temel trigonometrik limiti ($x$ radyan cinsinden) kaçtır?', options: ['0', '1', '$\\pi$', 'Tanımsız'], answer: 1, explanation: 'Sıkıştırma teoremiyle kanıtlanan ünlü limit: $\\lim_{x\\to 0}(\\sin x)/x = 1$.' },
    { q: 'Bir fonksiyonun $x = a$ noktasında **sürekli** olması için hangi eşitlik sağlanmalıdır?', options: ['$\\lim_{x\\to a} f(x) = 0$', '$\\lim_{x\\to a} f(x) = f(a)$', '$f’(a) = 0$', '$f(a) > 0$'], answer: 1, explanation: 'Sağ ve sol limitler birbirine eşit ve o noktadaki tanımlı $f(a)$ değerine eşit olmalıdır.' },
    { q: 'Ara Değer Teoremi (IVT), $[a, b]$ aralığında sürekli bir $f$ için $f(a) < 0$ ve $f(b) > 0$ ise neyi garanti eder?', options: ['Aralıkta en az bir $c$ kökü ($f(c) = 0$) vardır', 'Fonksiyon doğrusaldır', 'Türevi sıfırdır', 'Kök yoktur'], answer: 0, explanation: 'Sürekli bir eğri kalemi kaldırmadan eksiden artıya geçerken $x$-eksenini en az bir kez kesmek zorundadır.' },
  ],
  'turev-ve-uygulamalari': [
    { q: 'Zincir kuralına göre $f(x) = \\sin(3x)$ fonksiyonunun türevi $f’(x)$ hangisidir?', options: ['$\\cos(3x)$', '$3\\cos(3x)$', '$-3\\cos(3x)$', '$3\\sin(3x)$'], answer: 1, explanation: 'Dış türev ($\\cos(3x)$) $\\times$ iç türev ($3$) $= 3\\cos(3x)$.' },
    { q: 'Bir kritik noktada $f’(c) = 0$ ve $f’’(c) < 0$ ise $x = c$ noktası nasıl bir noktadır?', options: ['Yerel minimum', 'Yerel maksimum', 'Dönüm noktası', 'Asimptot'], answer: 1, explanation: '$f’’(c) < 0$ eğrinin aşağı bükey (tepe şeklinde) olduğunu gösterir → yerel maksimum!' },
    { q: 'L’Hôpital kuralı hangi tür limit belirsizliklerinde doğrudan uygulanır?', options: ['$0/0$ ve $\\infty/\\infty$', '$1/0$', '$0 + 0$', 'Her limitte'], answer: 0, explanation: 'L’Hôpital kuralı yalnızca $0/0$ veya $\\infty/\\infty$ belirsizliklerinde $\\lim f/g = \\lim f’/g’$ verir.' },
  ],
  'integral-ve-alan': [
    { q: '$\\int_0^3 x^2\\,dx$ belirli integralinin sayısal değeri kaçtır?', options: ['3', '6', '9', '27'], answer: 2, explanation: '$\\left[x^3/3\\right]_0^3 = 27/3 - 0 = 9$.' },
    { q: 'Kalkülüsün Temel Teoremi neyi birleştirir?', options: ['Türev (anlık değişim) ile integralin (toplam alan) birbirinin ters işlemleri olduğunu', 'Sadece polinomları', 'Üçgenlerle çemberleri', 'Asal sayıları'], answer: 0, explanation: '$A(x) = \\int_a^x f(t)\\,dt \\implies A’(x) = f(x)$ ve $\\int_a^b f(x)\\,dx = F(b) - F(a)$.' },
    { q: '$y = f(x)$ eğrisinin $[a, b]$ aralığında $x$-ekseni etrafında döndürülmesiyle oluşan dönel cismin hacmi (Disk Yöntemi) hangisidir?', options: ['$\\int_a^b f(x)\\,dx$', '$\\pi \\int_a^b [f(x)]^2\\,dx$', '$2\\pi \\int_a^b f(x)\\,dx$', '$\\pi [f(b) - f(a)]$'], answer: 1, explanation: 'Her ince diskin alanı $\\pi r^2 = \\pi [f(x)]^2$, kalınlığı $dx$ olduğundan $V = \\pi \\int_a^b [f(x)]^2\\,dx$.' },
  ],
  'lineer-cebir': [
    { q: '2×2 bir $A$ matrisinin determinantı $\\det(A) = 0$ ise bu doğrusal dönüşüm 2B düzleme ne yapar?', options: ['Alanı 2 katına çıkarır', 'Düzlemi bir doğruya veya noktaya ezer (matrisin tersi yoktur!)', 'Sadece 90° döndürür', 'Hiç değiştirmez'], answer: 1, explanation: '$|\\det A|$ alan çarpanıdır; $\\det A = 0$ alanı sıfırlar ve bilgi kaybolduğu için ters matris $A^{-1}$ mevcut değildir.' },
    { q: 'Bir $A$ matrisi için sıfırdan farklı $\\vec{v}$ vektörü $A\\vec{v} = \\lambda\\vec{v}$ denklemini sağlıyorsa $\\vec{v}$’ye ne ad verilir?', options: ['Birim vektör', 'Özvektör (eigenvector)', 'Normal vektör', 'Sıfır vektör'], answer: 1, explanation: 'Özvektör dönüşüm altında yönünü korur, yalnızca $\\lambda$ (özdeğer) kadar uzar/kısalır.' },
    { q: 'Bir matrisin özdeğerlerini ($\\lambda$) bulmak için hangi karakteristik denklem çözülür?', options: ['$\\det(A) = 0$', '$\\det(A - \\lambda I) = 0$', '$A + \\lambda I = 0$', '$\\text{tr}(A) = 0$'], answer: 1, explanation: '$(A - \\lambda I)\\vec{v} = \\vec{0}$ sisteminin sıfırdan farklı çözümü için $\\det(A - \\lambda I) = 0$ olmalıdır.' },
  ],
  'cok-degiskenli-kalkulus': [
    { q: '$f(x, y) = x^3 y + 2y^2$ fonksiyonunun $x$’e göre kısmi türevi $\\partial f / \\partial x$ hangisidir?', options: ['$3x^2 y + 4y$', '$3x^2 y$', '$x^3 + 4y$', '$3x^2$'], answer: 1, explanation: '$x$’e göre türev alırken $y$ sabit kabul edilir: $\\partial f/\\partial x = 3x^2 y + 0 = 3x^2 y$.' },
    { q: 'Gradyan vektörü $\\nabla f = (f_x, f_y)$ bir eşyükselti (kontur) eğrisine göre hangi yöndedir?', options: ['Eğriye teğet', 'Eğriye $90^\\circ$ dik ve en hızlı artış yönünde', 'En hızlı azalış yönünde', 'Daima yatay'], answer: 1, explanation: 'Eşyükselti boyunca $f$ değişmediği için $\\nabla f$ eğriye diktir ve en dik yokuş yukarı yönü gösterir.' },
    { q: 'Fubini Teoremi sürekli bir $f(x, y)$ için dikdörtgen bölgede çift katlı integral hakkında ne söyler?', options: ['İntegral sırası değiştirilebilir: $\\iint f\\,dx\\,dy = \\iint f\\,dy\\,dx$', 'Sonuç daima sıfırdır', 'Yalnızca tek değişkene bağlıdır', 'Sıra asla değişmez'], answer: 0, explanation: 'Dikdörtgen bölgede sürekli fonksiyonlar için önce $x$ sonra $y$ ya da önce $y$ sonra $x$ aynı hacmi verir.' },
  ],
  'diferansiyel-denklemler': [
    { q: '$y’ = k y$ ($y(0) = y_0$) diferansiyel denkleminin genel çözümü hangisidir?', options: ['$y(t) = y_0 + kt$', '$y(t) = y_0 e^{kt}$', '$y(t) = y_0 \\sin(kt)$', '$y(t) = k t^2$'], answer: 1, explanation: 'Değişim hızı mevcut miktarla doğru orantılı olan sistemlerin çözümü üsteldir: $y(t) = y_0 e^{kt}$.' },
    { q: 'Sönümlü salınımda ($y’’ + 2\\zeta\\omega_0 y’ + \\omega_0^2 y = 0$) sistemin salınım yapmadan dengeye **en hızlı** döndüğü durum hangisidir?', options: ['$\\zeta = 0$ (sönümsüz)', '$0 < \\zeta < 1$ (zayıf sönüm)', '$\\zeta = 1$ (kritik sönüm)', '$\\zeta > 1$ (aşırı sönüm)'], answer: 2, explanation: 'Kritik sönüm ($\\zeta = 1$) aşım (overshoot) olmadan en hızlı sönümlenmeyi verir (otomobil amortisörleri!).' },
    { q: 'Laplace $s$-düzleminde bir sistemin kararlı olması için tüm kutupların gerçel kısmı $\\text{Re}(s)$ ne olmalıdır?', options: ['$\\text{Re}(s) > 0$ (sağ yarı düzlem)', '$\\text{Re}(s) < 0$ (sol yarı düzlem)', '$\\text{Re}(s) = 1$', 'Önemsizdir'], answer: 1, explanation: '$e^{at}$ teriminin zamanla sıfıra sönümlenmesi için $a = \\text{Re}(s) < 0$ olmalıdır.' },
  ],
  'olasilik-istatistik': [
    { q: 'Bir veri setinde çok büyük tek bir **aykırı değer** (outlier) eklendiğinde hangi ölçü en az etkilenir?', options: ['Aritmetik ortalama', 'Medyan (ortanca)', 'Açıklık (range)', 'Varyans'], answer: 1, explanation: 'Medyan yalnızca ortadaki konuma baktığı için aşırı uç değerlere karşı dirençlidir.' },
    { q: 'Normal dağılımda verilerin yaklaşık $\\%95$’i ortalamadan kaç standart sapma ($\\sigma$) uzaklık içinde yer alır?', options: ['$\\pm 1\\sigma$', '$\\pm 2\\sigma$', '$\\pm 3\\sigma$', '$\\pm 0{,}5\\sigma$'], answer: 1, explanation: '68–95–99,7 kuralı: $\\mu \\pm 1\\sigma$ (%68), $\\mu \\pm 2\\sigma$ (%95), $\\mu \\pm 3\\sigma$ (%99,7).' },
    { q: 'Merkezî Limit Teoremi (CLT) büyük $N$ örneklem ortalamalarının dağılımı hakkında ne söyler?', options: ['Ana dağılım ne olursa olsun Normal (çan) dağılımına yakınsar', 'Daima tekdüze (düz) kalır', 'Sıfıra iner', 'Yalnızca zarlar için geçerlidir'], answer: 0, explanation: 'Bağımsız özdeş değişkenlerin ortalaması $N$ büyüdükçe Gauss çan eğrisine yakınsar.' },
  ],
  'ayrik-matematik-ve-graflar': [
    { q: 'Bağlı bir grafta tüm kenarlardan tam bir kez geçen bir **Euler yolu** olması için tek dereceli düğüm sayısı kaç olmalıdır?', options: ['0 veya 2', 'En az 4', 'Yalnızca 3', 'Herhangi bir sayı'], answer: 0, explanation: 'Königsberg’de 4 tek dereceli düğüm olduğu için Euler yolu imkânsızdı (0 → döngü, 2 → yol).' },
    { q: '$n$ düğümlü bağlı bir **ağaç** (çevrimsiz graf) her zaman tam olarak kaç kenara sahiptir?', options: ['$n$', '$n - 1$', '$n + 1$', '$n(n-1)/2$'], answer: 1, explanation: 'Ağaç en az kenarla bağlantıyı sağlar: $E = n - 1$.' },
    { q: 'Dört Renk Teoremi’ne göre herhangi bir düzlemsel haritayı komşu ülkeler farklı renk olacak şekilde boyamak için en fazla kaç renk yeterlidir?', options: ['2', '3', '4', '5'], answer: 2, explanation: 'Her düzlemsel grafın kromatik sayısı $\\chi(G) \\le 4$’tür.' },
  ],
  'fourier-analizi': [
    { q: 'Fourier Serisi teoremine göre periyodik bir kare dalga neyin toplamı olarak yazılabilir?', options: ['Yalnızca tek frekanslı ($1f, 3f, 5f, \\dots$) sinüs dalgalarının sonsuz toplamı', 'İki doğrunun toplamı', 'Logaritmaların çarpımı', 'Sadece tek bir kosinüs'], answer: 0, explanation: 'Kare dalga tek simetrik olduğundan yalnızca tek harmonik sinüslerin toplamıyla sentezlenir.' },
    { q: 'Nyquist–Shannon örnekleme teoremine göre maksimum frekansı $f_{\\max}$ olan bir sinyali kayıpsız yakalamak için örnekleme hızı $f_s$ ne olmalıdır?', options: ['$f_s \\ge f_{\\max}/2$', '$f_s \\ge f_{\\max}$', '$f_s \\ge 2 f_{\\max}$', '$f_s \\ge 10 f_{\\max}$'], answer: 2, explanation: 'CD ses standardı bu yüzden insan kulağı sınırı $20\\ \\text{kHz}$’in iki katından büyük ($44{,}1\\ \\text{kHz}$) seçilmiştir!' },
    { q: 'Kare dalganın sıçrama köşelerinde sonlu Fourier toplamının %9 civarında taşma yapması olayına ne ad verilir?', options: ['Doppler etkisi', 'Gibbs olayı (Gibbs phenomenon)', 'Tyndall etkisi', 'Bayes yanılgısı'], answer: 1, explanation: 'Süreksizlik noktalarında harmonik sayısı $N \\to \\infty$ gitse de yaklaşık %9’luk Gibbs aşımı kalır.' },
  ],
  'soyut-cebir-ve-topoloji': [
    { q: 'Eşkenar üçgenin simetri grubu $D_3$ kaç elemandan oluşur ve değişmeli (Abelyen) midir?', options: ['3 elemanlı, değişmeli', '6 elemanlı, değişmeli DEĞİL ($r\\cdot s \\neq s\\cdot r$)', '8 elemanlı, değişmeli', '4 elemanlı, değişmeli'], answer: 1, explanation: '$D_3$’te 3 döndürme + 3 yansıtma = 6 simetri vardır ve önce döndürüp yansıtmakla tersi farklıdır!' },
    { q: 'RSA açık anahtar şifrelemesinin güvenliği hangi matematiksel problemin zorluğuna dayanır?', options: ['İki büyük asal sayıyı toplamak', 'Çok büyük bir $N = p \\cdot q$ sayısını asal çarpanlarına ayırmak', 'Karekök almak', 'Graf boyamak'], answer: 1, explanation: 'İki büyük asalı çarpmak milisaniyeler sürer, ama $N$’den $p$ ve $q$’yu geri bulmak klasik bilgisayarlarda çağlar sürer!' },
    { q: 'Topolojide tek kulplu bir kahve kupası neden bir simit (torus) ile homeomorfik (eşdeğer) sayılır?', options: ['Aynı renkte oldukları için', 'İkisinin de delik sayısı (genus) $g = 1$ ve Euler karakteristiği $\\chi = 0$ olduğu için', 'İkisinin de hacmi eşit olduğu için', 'İkisi de küre olduğu için'], answer: 1, explanation: 'Yırtmadan ve yapıştırmadan sürekli bükümle kupa simite dönüşür ($g = 1, \\chi = 2 - 2g = 0$).' },
  ],
};
