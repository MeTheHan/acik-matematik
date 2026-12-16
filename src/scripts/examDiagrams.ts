// Açık Matematik — Prosedürel Sınav Motoru için Dinamik SVG Diyagram Üreticisi

export type DiagramSpec =
  | { type: 'venn-ab'; a: number; b: number; inter: number }
  | { type: 'mod-clock'; m: number; a: number }
  | { type: 'quad-parab'; a: number; b: number; c: number; disc: number }
  | { type: 'func-comp'; x: number; gExpr: string; fExpr: string }
  | { type: 'poly-rem'; a: number; polyStr: string }
  | { type: 'log-curve'; base: number; x: number }
  | { type: 'unit-circ'; deg: number }
  | { type: 'geo-series'; a: number; rStr: string }
  | { type: 'comb-grid'; n: number; r: number }
  | { type: 'argand-vec'; a: number; b: number }
  | { type: 'tri-euclid'; p: number; k: number }
  | { type: 'circ-chord'; pa: number; pb: number; pc: number }
  | { type: 'line-dist'; x0: number; y0: number; lineStr: string }
  | { type: 'solid-euler'; name: string; V: number; F: number }
  | { type: 'vec-dot'; u1: number; u2: number; v1: number; v2: number }
  | { type: 'limit-hole'; a: number; L: number }
  | { type: 'deriv-tan'; x0: number; m: number }
  | { type: 'int-area'; b: number; fn: string }
  | { type: 'mat-det'; a: number; b: number; c: number; d: number }
  | { type: 'grad-vec'; fx: number; fy: number }
  | { type: 'ode-pole'; re: number; im: number }
  | { type: 'normal-z'; mu: number; sig: number; x: number }
  | { type: 'graph-deg'; edges: number; nodes: number }
  | { type: 'nyquist-f'; fmax: number }
  | { type: 'topo-genus'; g: number; name: string };

const svgWrap = (inner: string, w = 420, h = 185, label = 'Matematik soru diyagramı') =>
  `<svg class="q-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="af-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" />
      </marker>
    </defs>
    ${inner}
  </svg>`;

const f = (n: number) => String(Number(n.toFixed(2))).replace('.', ',');

export function renderDiagram(spec?: DiagramSpec): string {
  if (!spec) return '';

  switch (spec.type) {
    case 'venn-ab': {
      const { a, b, inter } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <circle cx="164" cy="88" r="56" fill="#6741d9" opacity="0.22" stroke="#6741d9" stroke-width="2.5" />
        <circle cx="256" cy="88" r="56" fill="#f59f00" opacity="0.22" stroke="#f59f00" stroke-width="2.5" />
        <g font-size="14" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="140" y="54" fill="#6741d9">A</text>
          <text x="280" y="54" fill="#e67700">B</text>
          <text x="142" y="94" fill="var(--text)">${a - inter}</text>
          <text x="210" y="94" fill="var(--primary)">${inter}</text>
          <text x="278" y="94" fill="var(--text)">${b - inter}</text>
          <text x="210" y="168" font-size="12" fill="var(--text-muted)">s(A) = ${a} · s(B) = ${b} · s(A ∩ B) = ${inter} · s(A ∪ B) = ?</text>
        </g>
      `, 420, 185, 'Venn küme diyagramı');
    }

    case 'mod-clock': {
      const { m, a } = spec;
      const dots = Array.from({ length: m }, (_, i) => {
        const ang = (i / m) * Math.PI * 2 - Math.PI / 2;
        const x = 210 + Math.cos(ang) * 52;
        const y = 84 + Math.sin(ang) * 52;
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="10" fill="var(--surface)" stroke="var(--primary)" stroke-width="1.8" /><text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="800" font-family="system-ui" fill="var(--text)">${i}</text>`;
      }).join('');
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <circle cx="210" cy="84" r="52" fill="none" stroke="var(--border)" stroke-width="2" />
        ${dots}
        <text x="210" y="89" text-anchor="middle" font-size="13" font-weight="800" font-family="system-ui" fill="var(--primary)">mod ${m}</text>
        <text x="210" y="166" text-anchor="middle" font-size="12.5" font-weight="800" font-family="system-ui" fill="var(--text-muted)">${a} ≡ ? (mod ${m})</text>
      `, 420, 185, 'Modüler aritmetik saat diyagramı');
    }

    case 'quad-parab': {
      const { a, b, c, disc } = spec;
      const yShift = disc > 0 ? 124 : disc === 0 ? 96 : 66;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <line x1="60" y1="96" x2="360" y2="96" stroke="var(--text-muted)" stroke-width="1.8" />
        <line x1="210" y1="22" x2="210" y2="146" stroke="var(--text-muted)" stroke-width="1.8" />
        <path d="M 120 34 Q 210 ${yShift + 44}, 300 34" fill="none" stroke="var(--primary)" stroke-width="3.2" />
        <text x="210" y="168" text-anchor="middle" font-size="12.5" font-weight="800" font-family="system-ui" fill="var(--text-muted)">${a}x² ${b >= 0 ? '+' : '−'} ${Math.abs(b)}x ${c >= 0 ? '+' : '−'} ${Math.abs(c)} = 0 · Δ = b² − 4ac = ?</text>
      `, 420, 185, 'İkinci derece parabol ve diskriminant diyagramı');
    }

    case 'func-comp': {
      const { x, gExpr, fExpr } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <rect x="30" y="56" width="66" height="54" rx="10" fill="var(--surface)" stroke="var(--border)" stroke-width="2" />
        <rect x="134" y="50" width="96" height="66" rx="12" fill="#6741d9" opacity="0.18" stroke="#6741d9" stroke-width="2.4" />
        <rect x="268" y="50" width="96" height="66" rx="12" fill="#f59f00" opacity="0.18" stroke="#f59f00" stroke-width="2.4" />
        <g color="var(--text)" stroke="currentColor" stroke-width="2.2">
          <line x1="96" y1="83" x2="128" y2="83" marker-end="url(#af-arr)" />
          <line x1="230" y1="83" x2="262" y2="83" marker-end="url(#af-arr)" />
        </g>
        <g font-size="13" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="63" y="88" fill="var(--text)">x = ${x}</text>
          <text x="182" y="78" fill="#6741d9">g(x)</text>
          <text x="182" y="98" font-size="11.5" fill="var(--text-muted)">${gExpr}</text>
          <text x="316" y="78" fill="#e67700">f(u)</text>
          <text x="316" y="98" font-size="11.5" fill="var(--text-muted)">${fExpr}</text>
          <text x="210" y="156" font-size="12.5" fill="var(--primary)">Bileşke Makinesi: (f ∘ g)(${x}) = f(g(${x})) = ?</text>
        </g>
      `, 420, 185, 'Bileşke fonksiyon makinesi diyagramı');
    }

    case 'poly-rem': {
      const { a, polyStr } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <rect x="44" y="42" width="332" height="72" rx="12" fill="var(--surface)" stroke="var(--primary)" stroke-width="2.4" />
        <g font-size="14" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="210" y="74" fill="var(--text)">P(x) = ${polyStr}</text>
          <text x="210" y="98" font-size="12.5" fill="var(--primary)">Bölen: (x ${a >= 0 ? '−' : '+'} ${Math.abs(a)})</text>
          <text x="210" y="152" font-size="12.5" fill="var(--text-muted)">Kalan Teoremi: Kalan = P(${a}) = ?</text>
        </g>
      `, 420, 185, 'Polinom kalan teoremi diyagramı');
    }

    case 'log-curve': {
      const { base, x } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <line x1="60" y1="126" x2="360" y2="126" stroke="var(--text-muted)" stroke-width="1.8" />
        <line x1="120" y1="22" x2="120" y2="150" stroke="var(--text-muted)" stroke-width="1.8" />
        <path d="M 136 146 Q 152 104, 340 42" fill="none" stroke="var(--primary)" stroke-width="3" />
        <circle cx="152" cy="126" r="5" fill="#f59f00" />
        <g font-size="12" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="152" y="142" fill="#e67700">(1, 0)</text>
          <text x="250" y="42" fill="var(--primary)">y = log_${base}(x)</text>
          <text x="210" y="170" fill="var(--text-muted)">x = ${x} için y = log_${base}(${x}) = ?</text>
        </g>
      `, 420, 185, 'Logaritma eğrisi diyagramı');
    }

    case 'unit-circ': {
      const { deg } = spec;
      const rad = (deg * Math.PI) / 180;
      const px = 210 + Math.cos(rad) * 56;
      const py = 88 - Math.sin(rad) * 56;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <line x1="126" y1="88" x2="294" y2="88" stroke="var(--border)" stroke-width="1.8" />
        <line x1="210" y1="20" x2="210" y2="152" stroke="var(--border)" stroke-width="1.8" />
        <circle cx="210" cy="88" r="56" fill="none" stroke="var(--primary)" stroke-width="2.4" />
        <line x1="210" y1="88" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#e8590c" stroke-width="2.6" />
        <line x1="${px.toFixed(1)}" y1="88" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#0ca678" stroke-width="2.2" stroke-dasharray="3 2" />
        <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="5.5" fill="#e8590c" />
        <text x="210" y="170" text-anchor="middle" font-size="12" font-weight="800" font-family="system-ui" fill="var(--text-muted)">Birim Çember (r = 1) · θ = ${deg}° · (cos θ, sin θ)</text>
      `, 420, 185, 'Birim çember trigonometri diyagramı');
    }

    case 'geo-series': {
      const { a, rStr } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <rect x="70" y="42" width="120" height="80" fill="#6741d9" opacity="0.22" stroke="#6741d9" stroke-width="2" />
        <rect x="190" y="42" width="60" height="80" fill="#f59f00" opacity="0.25" stroke="#f59f00" stroke-width="2" />
        <rect x="250" y="42" width="30" height="80" fill="#0ca678" opacity="0.25" stroke="#0ca678" stroke-width="2" />
        <rect x="280" y="42" width="15" height="80" fill="#1971c2" opacity="0.25" stroke="#1971c2" stroke-width="2" />
        <g font-size="12" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="130" y="86" fill="#6741d9">a₁ = ${a}</text>
          <text x="220" y="86" fill="#e67700">a₁r</text>
          <text x="322" y="86" fill="var(--text-muted)">+ …</text>
          <text x="210" y="158" fill="var(--text-muted)">Sonsuz Geometrik Seri · r = ${rStr} · S_∞ = a₁ / (1 − r) = ?</text>
        </g>
      `, 420, 185, 'Sonsuz geometrik seri Zeno diyagramı');
    }

    case 'comb-grid': {
      const { n, r } = spec;
      const dots = Array.from({ length: Math.min(n, 8) }, (_, i) => {
        const x = 110 + i * 30;
        const sel = i < r;
        return `<circle cx="${x}" cy="84" r="10" fill="${sel ? 'var(--primary)' : 'var(--surface)'}" stroke="var(--primary)" stroke-width="2" />`;
      }).join('');
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        ${dots}
        <text x="210" y="148" text-anchor="middle" font-size="12.5" font-weight="800" font-family="system-ui" fill="var(--text-muted)">Toplam n = ${n} eleman içinden r = ${r} seçim · C(${n}, ${r}) = ?</text>
      `, 420, 185, 'Kombinasyon seçim diyagramı');
    }

    case 'argand-vec': {
      const { a, b } = spec;
      const px = 210 + a * 18;
      const py = 110 - b * 18;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <line x1="70" y1="110" x2="350" y2="110" stroke="var(--text-muted)" stroke-width="1.8" />
        <line x1="210" y1="22" x2="210" y2="146" stroke="var(--text-muted)" stroke-width="1.8" />
        <g color="var(--primary)" stroke="currentColor" stroke-width="3">
          <line x1="210" y1="110" x2="${px}" y2="${py}" marker-end="url(#af-arr)" />
        </g>
        <g font-size="12" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="346" y="102" fill="var(--text-muted)">Re</text>
          <text x="224" y="34" fill="var(--text-muted)">Im</text>
          <text x="210" y="168" fill="var(--primary)">z = ${a} ${b >= 0 ? '+' : '−'} ${Math.abs(b)}i · Modül |z| = √(a² + b²) = ?</text>
        </g>
      `, 420, 185, 'Argand karmaşık düzlem vektör diyagramı');
    }

    case 'tri-euclid': {
      const { p, k } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <polygon points="80,132 340,132 175,46" fill="var(--primary)" opacity="0.12" stroke="var(--primary)" stroke-width="2.6" />
        <line x1="175" y1="46" x2="175" y2="132" stroke="#e8590c" stroke-width="2.4" stroke-dasharray="4 3" />
        <rect x="175" y="120" width="12" height="12" fill="none" stroke="#e8590c" stroke-width="1.8" />
        <g font-size="12.5" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="160" y="96" fill="#e8590c">h = ?</text>
          <text x="128" y="150" fill="var(--text)">p = ${p}</text>
          <text x="258" y="150" fill="var(--text)">k = ${k}</text>
          <text x="210" y="172" fill="var(--text-muted)">Öklid Yükseklik Bağıntısı: h² = p · k</text>
        </g>
      `, 420, 185, 'Öklid dik üçgen yükseklik diyagramı');
    }

    case 'circ-chord': {
      const { pa, pb, pc } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <circle cx="210" cy="88" r="60" fill="none" stroke="var(--primary)" stroke-width="2.6" />
        <line x1="156" y1="62" x2="262" y2="116" stroke="#1971c2" stroke-width="2.5" />
        <line x1="168" y1="126" x2="246" y2="44" stroke="#e8590c" stroke-width="2.5" />
        <circle cx="204" cy="86" r="4.5" fill="var(--text)" />
        <g font-size="12" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="174" y="64" fill="#1971c2">${pa}</text>
          <text x="242" y="120" fill="#1971c2">${pb}</text>
          <text x="180" y="122" fill="#e8590c">${pc}</text>
          <text x="234" y="66" fill="#e8590c">x = ?</text>
          <text x="210" y="170" fill="var(--text-muted)">İç Kuvvet Teoremi: PA · PB = PC · PD</text>
        </g>
      `, 420, 185, 'Çemberde iç kiriş kuvvet teoremi diyagramı');
    }

    case 'line-dist': {
      const { x0, y0, lineStr } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <line x1="70" y1="138" x2="350" y2="54" stroke="var(--primary)" stroke-width="2.8" />
        <line x1="196" y1="42" x2="218" y2="94" stroke="#e8590c" stroke-width="2.4" stroke-dasharray="4 3" />
        <circle cx="196" cy="42" r="5.5" fill="#e8590c" />
        <g font-size="12" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="196" y="30" fill="#e8590c">P(${x0}, ${y0})</text>
          <text x="234" y="72" fill="#e8590c">d = ?</text>
          <text x="308" y="88" fill="var(--primary)">${lineStr}</text>
          <text x="210" y="166" fill="var(--text-muted)">Nokta–Doğru Uzaklığı: d = |Ax₀ + By₀ + C| / √(A² + B²)</text>
        </g>
      `, 420, 185, 'Nokta doğru uzaklığı diyagramı');
    }

    case 'solid-euler': {
      const { name, V, F } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <rect x="148" y="42" width="84" height="84" fill="var(--primary)" opacity="0.14" stroke="var(--primary)" stroke-width="2.4" />
        <rect x="180" y="24" width="84" height="84" fill="none" stroke="var(--primary)" stroke-width="2.2" />
        <line x1="148" y1="42" x2="180" y2="24" stroke="var(--primary)" stroke-width="1.8" />
        <line x1="232" y1="42" x2="264" y2="24" stroke="var(--primary)" stroke-width="1.8" />
        <line x1="148" y1="126" x2="180" y2="108" stroke="var(--primary)" stroke-width="1.8" />
        <line x1="232" y1="126" x2="264" y2="108" stroke="var(--primary)" stroke-width="1.8" />
        <text x="210" y="162" text-anchor="middle" font-size="12.5" font-weight="800" font-family="system-ui" fill="var(--text-muted)">${name} · Köşe V = ${V}, Yüz F = ${F} · Ayrıt E = ?</text>
      `, 420, 185, 'Euler çokyüzlü formülü diyagramı');
    }

    case 'vec-dot': {
      const { u1, u2, v1, v2 } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <g color="#6741d9" stroke="currentColor" stroke-width="3">
          <line x1="130" y1="126" x2="270" y2="126" marker-end="url(#af-arr)" />
        </g>
        <g color="#e8590c" stroke="currentColor" stroke-width="3">
          <line x1="130" y1="126" x2="225" y2="48" marker-end="url(#af-arr)" />
        </g>
        <g font-size="12.5" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="240" y="146" fill="#6741d9">u = (${u1}, ${u2})</text>
          <text x="176" y="54" fill="#e8590c">v = (${v1}, ${v2})</text>
          <text x="210" y="170" fill="var(--text-muted)">Nokta Çarpım: u · v = u₁v₁ + u₂v₂ = ?</text>
        </g>
      `, 420, 185, 'Vektör nokta çarpım diyagramı');
    }

    case 'limit-hole': {
      const { a, L } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <line x1="60" y1="138" x2="360" y2="138" stroke="var(--text-muted)" stroke-width="1.8" />
        <line x1="110" y1="22" x2="110" y2="152" stroke="var(--text-muted)" stroke-width="1.8" />
        <line x1="90" y1="130" x2="330" y2="34" stroke="var(--primary)" stroke-width="3" />
        <circle cx="210" cy="82" r="7" fill="var(--bg)" stroke="#e03131" stroke-width="2.6" />
        <line x1="210" y1="89" x2="210" y2="138" stroke="var(--text-muted)" stroke-width="1.5" stroke-dasharray="4 3" />
        <line x1="110" y1="82" x2="203" y2="82" stroke="var(--text-muted)" stroke-width="1.5" stroke-dasharray="4 3" />
        <g font-size="12" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="210" y="154" fill="var(--text)">x = ${a}</text>
          <text x="94" y="86" text-anchor="end" fill="#e03131">L = ?</text>
          <text x="210" y="172" fill="var(--text-muted)">Kaldırılabilir Belirsizlik (0/0) · lim (x → ${a}) f(x) = ?</text>
        </g>
      `, 420, 185, 'Limit ve kaldırılabilir delik diyagramı');
    }

    case 'deriv-tan': {
      const { x0, m } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <line x1="60" y1="138" x2="360" y2="138" stroke="var(--text-muted)" stroke-width="1.8" />
        <line x1="140" y1="22" x2="140" y2="152" stroke="var(--text-muted)" stroke-width="1.8" />
        <path d="M 90 120 Q 190 138, 320 34" fill="none" stroke="var(--primary)" stroke-width="3" />
        <line x1="148" y1="136" x2="310" y2="48" stroke="#e8590c" stroke-width="2.4" stroke-dasharray="5 3" />
        <circle cx="229" cy="92" r="5.5" fill="#e8590c" />
        <text x="210" y="168" text-anchor="middle" font-size="12" font-weight="800" font-family="system-ui" fill="var(--text-muted)">x₀ = ${x0} noktasındaki teğet eğimi f′(${x0}) = ?</text>
      `, 420, 185, 'Türev ve teğet doğrusu diyagramı');
    }

    case 'int-area': {
      const { b, fn } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <path d="M 100 136 Q 210 128, 300 38 L 300 136 Z" fill="var(--primary)" opacity="0.24" />
        <line x1="60" y1="136" x2="360" y2="136" stroke="var(--text-muted)" stroke-width="1.8" />
        <line x1="100" y1="22" x2="100" y2="150" stroke="var(--text-muted)" stroke-width="1.8" />
        <path d="M 100 136 Q 210 128, 300 38" fill="none" stroke="var(--primary)" stroke-width="3" />
        <g font-size="12" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="100" y="152" fill="var(--text)">0</text>
          <text x="300" y="152" fill="var(--text)">${b}</text>
          <text x="236" y="112" fill="var(--primary)">Alan = ?</text>
          <text x="210" y="172" fill="var(--text-muted)">Belirli İntegral: ∫₀^${b} (${fn}) dx</text>
        </g>
      `, 420, 185, 'Belirli integral eğri altı alan diyagramı');
    }

    case 'mat-det': {
      const { a, b, c, d } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <path d="M 152 38 L 138 38 L 138 128 L 152 128" fill="none" stroke="var(--primary)" stroke-width="3" />
        <path d="M 268 38 L 282 38 L 282 128 L 268 128" fill="none" stroke="var(--primary)" stroke-width="3" />
        <g font-size="24" font-weight="800" font-family="system-ui" text-anchor="middle" fill="var(--text)">
          <text x="178" y="72">${a}</text>
          <text x="242" y="72">${b}</text>
          <text x="178" y="114">${c}</text>
          <text x="242" y="114">${d}</text>
        </g>
        <text x="210" y="162" text-anchor="middle" font-size="12.5" font-weight="800" font-family="system-ui" fill="var(--text-muted)">2×2 Matris Determinantı: det(A) = ad − bc = ?</text>
      `, 420, 185, '2x2 matris determinant diyagramı');
    }

    case 'grad-vec': {
      const { fx, fy } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <ellipse cx="210" cy="88" rx="110" ry="52" fill="none" stroke="var(--border)" stroke-width="1.8" />
        <ellipse cx="210" cy="88" rx="72" ry="34" fill="none" stroke="var(--primary)" stroke-width="2" opacity="0.6" />
        <ellipse cx="210" cy="88" rx="36" ry="17" fill="var(--primary)" opacity="0.16" stroke="var(--primary)" stroke-width="2" />
        <g color="#e8590c" stroke="currentColor" stroke-width="3">
          <line x1="146" y1="106" x2="188" y2="94" marker-end="url(#af-arr)" />
        </g>
        <text x="210" y="166" text-anchor="middle" font-size="12" font-weight="800" font-family="system-ui" fill="var(--text-muted)">Gradyan ∇f = (${fx}, ${fy}) · Maksimum Artış Hızı ||∇f|| = ?</text>
      `, 420, 185, 'Eşyükselti haritası ve gradyan vektörü diyagramı');
    }

    case 'ode-pole': {
      const { re, im } = spec;
      const px = 210 + re * 26;
      const py = 86 - im * 16;
      const col = re < 0 ? '#0ca678' : '#e03131';
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <rect x="40" y="20" width="170" height="126" fill="#0ca678" opacity="0.08" />
        <rect x="210" y="20" width="170" height="126" fill="#e03131" opacity="0.08" />
        <line x1="40" y1="86" x2="380" y2="86" stroke="var(--text-muted)" stroke-width="1.6" />
        <line x1="210" y1="20" x2="210" y2="146" stroke="var(--text)" stroke-width="2" />
        <text x="${px}" y="${py + 5}" text-anchor="middle" font-size="18" font-weight="900" font-family="system-ui" fill="${col}">×</text>
        <g font-size="11.5" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="125" y="38" fill="#0ca678">Sol Yarı (Re &lt; 0: Kararlı)</text>
          <text x="295" y="38" fill="#e03131">Sağ Yarı (Re &gt; 0: Kararsız)</text>
          <text x="210" y="168" fill="var(--text-muted)">Laplace Kutbu s = ${re} ${im !== 0 ? `± ${im}i` : ''} · Sistem Kararlılığı?</text>
        </g>
      `, 420, 185, 'Laplace s-düzlemi kutup kararlılığı diyagramı');
    }

    case 'normal-z': {
      const { mu, sig, x } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <line x1="50" y1="136" x2="370" y2="136" stroke="var(--text-muted)" stroke-width="1.8" />
        <path d="M 60 135 C 120 135, 160 32, 210 32 C 260 32, 300 135, 360 135" fill="var(--primary)" opacity="0.18" stroke="var(--primary)" stroke-width="2.8" />
        <line x1="210" y1="32" x2="210" y2="136" stroke="var(--text-muted)" stroke-width="1.6" stroke-dasharray="4 3" />
        <g font-size="12" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="210" y="152" fill="var(--text)">μ = ${mu}</text>
          <text x="210" y="172" fill="var(--primary)">σ = ${sig} · x = ${x} için z-skoru = (x − μ) / σ = ?</text>
        </g>
      `, 420, 185, 'Normal dağılım çan eğrisi ve z-skoru diyagramı');
    }

    case 'graph-deg': {
      const { edges, nodes } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <line x1="130" y1="54" x2="290" y2="54" stroke="var(--primary)" stroke-width="2.4" />
        <line x1="130" y1="54" x2="210" y2="122" stroke="var(--primary)" stroke-width="2.4" />
        <line x1="290" y1="54" x2="210" y2="122" stroke="var(--primary)" stroke-width="2.4" />
        <line x1="130" y1="54" x2="130" y2="122" stroke="#f59f00" stroke-width="2.4" />
        <circle cx="130" cy="54" r="12" fill="var(--primary)" />
        <circle cx="290" cy="54" r="12" fill="var(--primary)" />
        <circle cx="210" cy="122" r="12" fill="var(--primary)" />
        <circle cx="130" cy="122" r="12" fill="#f59f00" />
        <text x="210" y="164" text-anchor="middle" font-size="12.5" font-weight="800" font-family="system-ui" fill="var(--text-muted)">Graf: |V| = ${nodes} düğüm · |E| = ${edges} kenar · Σ deg(v) = 2|E| = ?</text>
      `, 420, 185, 'Graf düğüm dereceleri diyagramı');
    }

    case 'nyquist-f': {
      const { fmax } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <line x1="50" y1="90" x2="370" y2="90" stroke="var(--text-muted)" stroke-width="1.6" />
        <path d="M 60 90 Q 95 32, 130 90 T 200 90 T 270 90 T 340 90" fill="none" stroke="var(--primary)" stroke-width="2.8" />
        ${[60, 95, 130, 165, 200, 235, 270, 305, 340].map((x, i) => `<circle cx="${x}" cy="${i % 2 === 0 ? 90 : i % 4 === 1 ? 61 : 119}" r="4.5" fill="#e8590c" />`).join('')}
        <text x="210" y="164" text-anchor="middle" font-size="12.5" font-weight="800" font-family="system-ui" fill="var(--text-muted)">Sinyal f_max = ${fmax} kHz · Minimum Nyquist Örnekleme Hızı f_s = ?</text>
      `, 420, 185, 'Nyquist örnekleme teoremi diyagramı');
    }

    case 'topo-genus': {
      const { g, name } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <ellipse cx="210" cy="86" rx="92" ry="48" fill="var(--primary)" opacity="0.2" stroke="var(--primary)" stroke-width="3" />
        ${g >= 1 ? '<ellipse cx="210" cy="86" rx="32" ry="15" fill="var(--bg)" stroke="var(--primary)" stroke-width="2.6" />' : ''}
        <text x="210" y="164" text-anchor="middle" font-size="12.5" font-weight="800" font-family="system-ui" fill="var(--text-muted)">${name} · Delik Sayısı (Genus) g = ${g} · χ = 2 − 2g = ?</text>
      `, 420, 185, 'Topolojik yüzey genus ve Euler karakteristiği diyagramı');
    }
  }
}
