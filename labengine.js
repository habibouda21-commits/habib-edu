'use strict';
/* HABIB EDU – © 2024–2026 Mr. Habib Ouda (أ. حبيب محمد عوده). جميع الحقوق محفوظة.
   يُمنع نسخ هذا الكود أو تعديله أو إعادة نشره أو استخدامه تجاريًا كليًا أو جزئيًا دون إذن كتابي من المالك. انظر LICENSE. */
/* =========================================================
   محرك المحاكاة العلمية – HABIB EDU Virtual Science Labs
   دوال حسابية خالصة ومنفصلة عن الواجهة، قابلة للاختبار.
   الافتراضات: محاليل مثالية (التركيز بدل النشاطية)، 25°C (Kw = 1.0×10⁻¹⁴)،
   أجسام نقطية بلا مقاومة هواء (إلا إذا ذُكر)، عدسات رقيقة، أسلاك ومصادر مثالية.
   ========================================================= */
const LabEngine = (() => {
  const Kw = 1e-14, F = 96485, R = 8.314, G0 = 9.81;
  const round = (x, d = 3) => Number.isFinite(x) ? +(+x).toFixed(d) : x;
  const sig = (x, s = 3) => Number.isFinite(x) && x !== 0 ? +(+x).toPrecision(s) : x;

  /* ---------- الكيمياء: المحاليل ---------- */
  const SOLUTES = {
    NaCl:{name:'كلوريد الصوديوم', formula:'NaCl', M:58.44, hazard:'آمن نسبيًا'},
    NaOH:{name:'هيدروكسيد الصوديوم', formula:'NaOH', M:40.00, hazard:'مادة كاوية – تحرق الجلد والعين'},
    CuSO4:{name:'كبريتات النحاس المائية', formula:'CuSO₄·5H₂O', M:249.69, hazard:'ضارة إذا ابتُلعت – مهيجة'},
    KMnO4:{name:'برمنجنات البوتاسيوم', formula:'KMnO₄', M:158.03, hazard:'مؤكسدة قوية – تلطخ الجلد'},
    C6H12O6:{name:'الجلوكوز', formula:'C₆H₁₂O₆', M:180.16, hazard:'آمن'},
  };
  const moles = (mass_g, Mm) => mass_g / Mm;                       // n = m / M
  const molarity = (n, V_L) => n / V_L;                             // M = n / V
  const massFor = (Mol, V_L, Mm) => Mol * V_L * Mm;                 // m = M × V × Mm
  const dilutionV1 = (M1, M2, V2) => M2 * V2 / M1;                  // M1V1 = M2V2
  const dilutionM2 = (M1, V1, V2) => M1 * V1 / V2;

  /* ---------- الكيمياء: الأحماض والقواعد والمعايرة ----------
     حل دقيق لمعادلة توازن الشحنات: [H⁺] + [Na⁺] = [OH⁻] + Cₐ·α(H⁺)
     حيث α = 1 للحمض القوي، و Ka/(Ka+[H⁺]) للحمض الضعيف أحادي البروتون. */
  const ACIDS = {
    HCl:{name:'حمض الهيدروكلوريك', formula:'HCl', strong:true, Ka:Infinity, anion:'Cl⁻'},
    HNO3:{name:'حمض النيتريك', formula:'HNO₃', strong:true, Ka:Infinity, anion:'NO₃⁻'},
    CH3COOH:{name:'حمض الإيثانويك (الخليك)', formula:'CH₃COOH', strong:false, Ka:1.8e-5, anion:'CH₃COO⁻'},
    HCOOH:{name:'حمض الميثانويك (الفورميك)', formula:'HCOOH', strong:false, Ka:1.8e-4, anion:'HCOO⁻'},
  };
  function solveH(Ca, Ka, Nb) {           // Ca: تركيز الحمض الكلي، Nb: تركيز Na⁺ (M)
    const f = lh => { const h = 10 ** lh; const a = Ka === Infinity ? 1 : Ka / (Ka + h); return h + Nb - Kw / h - Ca * a; };
    let lo = -15, hi = 1;
    for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (f(mid) > 0) hi = mid; else lo = mid; }
    return 10 ** ((lo + hi) / 2);
  }
  const pH = h => -Math.log10(h);
  function titrationPH(acid, Ca, Va_mL, Cb, Vb_mL) {
    const Vt = (Va_mL + Vb_mL) / 1000, A = ACIDS[acid];
    return pH(solveH(Ca * Va_mL / 1000 / Vt, A.Ka, Cb * Vb_mL / 1000 / Vt));
  }
  const equivalenceVolume = (Ca, Va_mL, Cb) => Ca * Va_mL / Cb;     // nₐ = n_b
  function titrationCurve(acid, Ca, Va, Cb, Vmax, step = 0.1) {
    const pts = []; for (let v = 0; v <= Vmax + 1e-9; v += step) pts.push([round(v, 2), titrationPH(acid, Ca, Va, Cb, v)]); return pts;
  }
  const INDICATORS = {
    phenolphthalein:{name:'الفينولفثالين', from:8.2, to:10.0, c1:'rgba(255,255,255,0)', c2:'#e83e8c'},
    methylOrange:{name:'الميثيل البرتقالي', from:3.1, to:4.4, c1:'#e03131', c2:'#f59f00'},
    bromothymolBlue:{name:'أزرق البروموثيمول', from:6.0, to:7.6, c1:'#f2c400', c2:'#1c7ed6'},
  };
  function indicatorMix(ind, p) { const I = INDICATORS[ind]; return Math.max(0, Math.min(1, (p - I.from) / (I.to - I.from))); }

  /* ---------- الكيمياء الكهربائية: الخلية الجلفانية ----------
     معادلة نرنست عند 25°C: E = E° − (0.0592/n)·log Q */
  const ELECTRODES = {
    Mg:{name:'الماغنسيوم', ion:'Mg²⁺', z:2, E0:-2.37},
    Zn:{name:'الخارصين', ion:'Zn²⁺', z:2, E0:-0.76},
    Fe:{name:'الحديد', ion:'Fe²⁺', z:2, E0:-0.44},
    Ni:{name:'النيكل', ion:'Ni²⁺', z:2, E0:-0.25},
    Pb:{name:'الرصاص', ion:'Pb²⁺', z:2, E0:-0.13},
    Cu:{name:'النحاس', ion:'Cu²⁺', z:2, E0:0.34},
    Ag:{name:'الفضة', ion:'Ag⁺', z:1, E0:0.80},
  };
  const gcd = (a, b) => b ? gcd(b, a % b) : a, lcm = (a, b) => a * b / gcd(a, b);
  function galvanic(m1, c1, m2, c2) {
    if (m1 === m2) return null;
    let [an, ca, cAn, cCa] = ELECTRODES[m1].E0 <= ELECTRODES[m2].E0 ? [m1, m2, c1, c2] : [m2, m1, c2, c1];
    const A = ELECTRODES[an], C = ELECTRODES[ca], n = lcm(A.z, C.z), kA = n / A.z, kC = n / C.z;
    const E0 = C.E0 - A.E0, Q = cAn ** kA / cCa ** kC, E = E0 - 0.0592 / n * Math.log10(Q);
    const co = k => k === 1 ? '' : k;
    return {anode:an, cathode:ca, n, E0:round(E0, 3), E:round(E, 3), Q:sig(Q), dG:round(-n * F * E / 1000, 1),
      equation:`${co(kA)}${an}(s) + ${co(kC)}${C.ion}(aq) → ${co(kA)}${A.ion}(aq) + ${co(kC)}${ca}(s)`,
      anodeHalf:`${an} → ${A.ion} + ${A.z}e⁻`, cathodeHalf:`${C.ion} + ${C.z}e⁻ → ${ca}`, spontaneous:E > 0};
  }

  /* ---------- الفيزياء: الدوائر الكهربائية (قانون أوم) ---------- */
  const ohmI = (V, R) => V / R;                                     // I = V / R
  const seriesR = rs => rs.reduce((a, b) => a + b, 0);              // R = R1 + R2 + …
  const parallelR = rs => 1 / rs.reduce((a, b) => a + 1 / b, 0);   // 1/R = Σ 1/Ri
  function circuit(V, rs, mode, rInt = 0) {
    const Req = mode === 'series' ? seriesR(rs) : parallelR(rs), I = V / (Req + rInt), Vt = I * Req;
    const branches = rs.map(r => mode === 'series' ? {R:r, I, V:I * r, P:I * I * r} : {R:r, I:Vt / r, V:Vt, P:Vt * Vt / r});
    return {Req, I, Vt, P:Vt * I, branches};
  }

  /* ---------- الفيزياء: البندول البسيط ----------
     θ'' = −(g/L)·sinθ − b·θ'  (تكامل عددي RK4)، والزمن الدوري النظري للزوايا الصغيرة T₀ = 2π√(L/g) */
  const pendulumT0 = (L, g = G0) => 2 * Math.PI * Math.sqrt(L / g);
  const pendulumTLarge = (L, th0, g = G0) => pendulumT0(L, g) * (1 + th0 ** 2 / 16 + 11 * th0 ** 4 / 3072);
  function pendulumStep(s, dt, L, g = G0, b = 0) {
    const f = (th, w) => [w, -(g / L) * Math.sin(th) - b * w];
    const [a1, b1] = f(s.th, s.w), [a2, b2] = f(s.th + a1 * dt / 2, s.w + b1 * dt / 2), [a3, b3] = f(s.th + a2 * dt / 2, s.w + b2 * dt / 2), [a4, b4] = f(s.th + a3 * dt, s.w + b3 * dt);
    return {th:s.th + dt / 6 * (a1 + 2 * a2 + 2 * a3 + a4), w:s.w + dt / 6 * (b1 + 2 * b2 + 2 * b3 + b4), t:s.t + dt};
  }
  function pendulumMeasureT(L, th0, g = G0) {   // زمن دوري «مقيس» من المحاكاة: الزمن بين عبورين متتاليين لوضع الاتزان في الاتجاه نفسه
    let s = {th:th0, w:0, t:0}, cross = [], dt = 0.0005;
    while (cross.length < 3 && s.t < 60) { const p = s; s = pendulumStep(s, dt, L, g); if (p.th > 0 && s.th <= 0) cross.push(p.t + dt * p.th / (p.th - s.th)); }
    return cross.length >= 2 ? cross[1] - cross[0] : NaN;
  }

  /* ---------- الفيزياء: المقذوفات (بلا مقاومة هواء) ---------- */
  function projectile(v0, angDeg, h0 = 0, g = G0) {
    const a = angDeg * Math.PI / 180, vx = v0 * Math.cos(a), vy = v0 * Math.sin(a);
    const T = (vy + Math.sqrt(vy * vy + 2 * g * h0)) / g, H = h0 + vy * vy / (2 * g), Rg = vx * T;
    return {vx, vy, T, H, R:Rg, at:t => ({x:vx * t, y:h0 + vy * t - g * t * t / 2})};
  }

  /* ---------- الفيزياء: العدسات الرقيقة ----------
     1/f = 1/dₒ + 1/dᵢ (اصطلاح: البعد الحقيقي موجب، f سالب للعدسة المفرقة)، التكبير m = −dᵢ/dₒ */
  function thinLens(f, dO) {
    if (Math.abs(dO - f) < 1e-9) return {di:Infinity, m:Infinity, real:null, upright:null, atInfinity:true};
    const di = 1 / (1 / f - 1 / dO), m = -di / dO;
    return {di, m, real:di > 0, upright:m > 0, enlarged:Math.abs(m) > 1, atInfinity:false};
  }

  /* ---------- نيوتن الثاني والاحتكاك على مستوى مائل ---------- */
  function incline(mass, angDeg, mu, Fapp = 0, g = G0) {
    const a = angDeg * Math.PI / 180, W = mass * g, N = W * Math.cos(a), along = W * Math.sin(a) + Fapp, fsMax = mu * N;
    if (Math.abs(along) <= fsMax) return {N, fr:-along, net:0, acc:0, moves:false};
    const fr = -Math.sign(along) * fsMax, net = along + fr;
    return {N, fr, net, acc:net / mass, moves:true};
  }

  return {Kw, F, R, G0, round, sig, SOLUTES, moles, molarity, massFor, dilutionV1, dilutionM2, ACIDS, solveH, pH, titrationPH, equivalenceVolume, titrationCurve,
    INDICATORS, indicatorMix, ELECTRODES, galvanic, ohmI, seriesR, parallelR, circuit, pendulumT0, pendulumTLarge, pendulumStep, pendulumMeasureT, projectile, thinLens, incline};
})();
if (typeof module !== 'undefined') module.exports = LabEngine;
