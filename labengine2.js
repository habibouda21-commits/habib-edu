'use strict';
/* HABIB EDU – © 2024–2026 Mr. Habib Ouda (أ. حبيب محمد عوده). جميع الحقوق محفوظة.
   يُمنع نسخ هذا الكود أو تعديله أو إعادة نشره أو استخدامه تجاريًا كليًا أو جزئيًا دون إذن كتابي من المالك. انظر LICENSE. */
/* =========================================================
   محرك المحاكاة العلمية – الدفعة الثانية (دوال خالصة قابلة للاختبار)
   الافتراضات: محاليل مثالية مخففة، غازات مثالية، P = 1 atm ما لم يُذكر.
   ========================================================= */
(function (root) {
  const LE0 = typeof LabEngine !== 'undefined' ? LabEngine : (typeof require !== 'undefined' ? require('./labengine.js') : null);
  const Kw = 1e-14, F = 96485, R = 8.314, G0 = 9.81;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const bisect = (f, lo, hi, n = 200) => { for (let i = 0; i < n; i++) { const m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; };

  /* ---------- الرقم الهيدروجيني لمحلول منفرد ----------
     حمض: [H⁺] = Cα + Kw/[H⁺] (حل عددي دقيق) · قاعدة: الحل نفسه لـ [OH⁻] ثم pH = 14 − pOH */
  const PH_SUBST = {
    HCl:{name:'حمض الهيدروكلوريك', formula:'HCl', kind:'acid', K:Infinity},
    CH3COOH:{name:'حمض الإيثانويك', formula:'CH₃COOH', kind:'acid', K:1.8e-5},
    HF:{name:'حمض الهيدروفلوريك', formula:'HF', kind:'acid', K:6.8e-4},
    NaOH:{name:'هيدروكسيد الصوديوم', formula:'NaOH', kind:'base', K:Infinity},
    NH3:{name:'الأمونيا', formula:'NH₃', kind:'base', K:1.8e-5},
    NaCl:{name:'كلوريد الصوديوم (ملح متعادل)', formula:'NaCl', kind:'neutral', K:0},
  };
  function ionConc(C, K) {   // يعيد تركيز الأيون الناتج (H⁺ للحمض أو OH⁻ للقاعدة) بحل توازن الشحنات
    const f = lx => { const x = 10 ** lx; const a = K === Infinity ? 1 : K / (K + x); return x - Kw / x - C * a; };
    return 10 ** bisect(f, -15, 1.5);
  }
  function solutionPH(id, C) {
    const S = PH_SUBST[id]; if (!S || S.kind === 'neutral' || C <= 0) return {pH:7, H:1e-7, OH:1e-7, alpha:0};
    const x = ionConc(C, S.K), other = Kw / x, alpha = S.K === Infinity ? 1 : S.K / (S.K + x);
    return S.kind === 'acid' ? {pH:-Math.log10(x), H:x, OH:other, alpha} : {pH:14 + Math.log10(x), H:other, OH:x, alpha};
  }
  // ألوان الكاشف العام (تقريبية) حسب pH
  const UNIVERSAL = ['#d0021b', '#e8451f', '#f26b1d', '#f8941d', '#fbb917', '#f5d90a', '#c8d82a', '#7cc242', '#2ea84a', '#1a9c8c', '#1b7fc4', '#2a5db0', '#3c3d98', '#5b2c8e', '#6b1f7a'];
  const universalColor = p => UNIVERSAL[clamp(Math.round(p), 0, 14)];

  /* ---------- سرعة التفاعل: تفكك فوق أكسيد الهيدروجين 2H₂O₂ → 2H₂O + O₂ ----------
     رتبة أولى: [H₂O₂] = C₀e^(−kt) · k = A·e^(−Ea/RT)·(عامل المساحة السطحية للحفاز) */
  const CATALYSTS = {
    none:{name:'بدون حفاز', Ea:75000, s:1},
    lumps:{name:'MnO₂ قطع كبيرة', Ea:58000, s:0.15},
    powder:{name:'MnO₂ مسحوق ناعم', Ea:58000, s:1},
  };
  const RATE_A = 2.9e8;
  const rateK = (TC, cat) => { const c = CATALYSTS[cat]; return RATE_A * c.s * Math.exp(-c.Ea / (R * (TC + 273.15))); };
  const molarGasVolume = (TC, P_atm = 1) => 0.082057 * (TC + 273.15) / P_atm * 1000;   // mL/mol
  function o2Volume(C0, V_mL, TC, cat, t) {       // حجم O₂ (mL) المتجمع بعد زمن t (s)
    const n0 = C0 * V_mL / 1000, k = rateK(TC, cat);
    return n0 / 2 * (1 - Math.exp(-k * t)) * molarGasVolume(TC);
  }
  const initialRate = (C0, V_mL, TC, cat) => C0 * V_mL / 1000 / 2 * rateK(TC, cat) * molarGasVolume(TC);   // mL/s عند t = 0
  const halfLife = (TC, cat) => Math.LN2 / rateK(TC, cat);

  /* ---------- الاتزان: N₂O₄(g) ⇌ 2NO₂(g)  ΔH° = +57.2 kJ ----------
     Kc(298) = 4.6×10⁻³ · فانت هوف: ln(K₂/K₁) = −ΔH/R (1/T₂ − 1/T₁) */
  const EQ_DH = 57200, EQ_K298 = 4.6e-3;
  const eqK = TC => EQ_K298 * Math.exp(-EQ_DH / R * (1 / (TC + 273.15) - 1 / 298.15));
  function eqSolve(N, V_L, TC) {   // N: مولات «مكافئ N₂O₄» الكلية = n(N₂O₄) + n(NO₂)/2
    const K = eqK(TC), b = K * V_L / 2, x = (-b + Math.sqrt(b * b + 4 * K * V_L * N)) / 2;   // x = n(NO₂)
    const nA = N - x / 2, P = (nA + x) * 0.082057 * (TC + 273.15) / V_L;
    return {K, nNO2:x, nN2O4:nA, cNO2:x / V_L, cN2O4:nA / V_L, P};
  }
  const eqQ = (nNO2, nN2O4, V_L) => (nNO2 / V_L) ** 2 / (nN2O4 / V_L);

  /* ---------- الكالوريمتري وقانون هس ----------
     q = m·c·ΔT (c = 4.18 J/g·°C، كثافة المحلول ≈ 1 g/mL) · ΔH = −q / n */
  const C_WATER = 4.18;
  const THERMO = {
    naoh_s:{name:'إذابة NaOH الصلب في الماء', eq:'NaOH(s) → Na⁺(aq) + OH⁻(aq)', dH:-44.5, solid:'NaOH', Ms:40.00},
    nh4no3:{name:'إذابة نترات الأمونيوم', eq:'NH₄NO₃(s) → NH₄⁺(aq) + NO₃⁻(aq)', dH:25.7, solid:'NH4NO3', Ms:80.04},
    neut:{name:'تعادل HCl مع NaOH (محلولان)', eq:'HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)', dH:-57.1},
    naoh_hcl:{name:'NaOH الصلب مع محلول HCl', eq:'NaOH(s) + HCl(aq) → NaCl(aq) + H₂O(l)', dH:-101.6, solid:'NaOH', Ms:40.00},
    cacl2:{name:'إذابة كلوريد الكالسيوم', eq:'CaCl₂(s) → Ca²⁺(aq) + 2Cl⁻(aq)', dH:-82.8, solid:'CaCl2', Ms:110.98},
  };
  // n: مولات المادة المحددة، m: كتلة المحلول (g)، Ccal: السعة الحرارية للمسعر (J/°C)
  const calorimeterDT = (dH_kJ, n, m_g, Ccal = 0) => -dH_kJ * 1000 * n / (m_g * C_WATER + Ccal);
  const enthalpyFromDT = (dT, n, m_g, Ccal = 0) => -(m_g * C_WATER + Ccal) * dT / n / 1000;   // kJ/mol
  // منحنى الحرارة مع الزمن: ارتفاع أُسّي ثم فقد بطيء لحرارة الوسط (قانون نيوتن للتبريد)
  function tempAt(t, Ti, dT, tau = 8, loss = 0.004, Troom = Ti) { if (t <= 0) return Ti; const rise = dT * (1 - Math.exp(-t / tau)); return Troom + (Ti - Troom) + rise * Math.exp(-loss * Math.max(0, t - tau * 3)); }

  /* ---------- التحليل الكهربائي (فاراداي) ----------  m = I·t·M ÷ (n·F) */
  const ELYSIS = {
    cu_plate:{name:'CuSO₄(aq) بأقطاب نحاس (طلاء)', cat:'Cu²⁺ + 2e⁻ → Cu(s)', an:'Cu(s) → Cu²⁺ + 2e⁻', prodC:{f:'Cu', M:63.55, z:2, gas:false}, prodA:{f:'Cu', M:63.55, z:2, gas:false, loss:true}, col:'#3d8bfd', temp:25},
    cu_inert:{name:'CuSO₄(aq) بأقطاب خاملة (جرافيت)', cat:'Cu²⁺ + 2e⁻ → Cu(s)', an:'2H₂O → O₂(g) + 4H⁺ + 4e⁻', prodC:{f:'Cu', M:63.55, z:2, gas:false}, prodA:{f:'O₂', z:4, gas:true}, col:'#3d8bfd', temp:25},
    nacl_aq:{name:'محلول NaCl المركز (محلول ملحي)', cat:'2H₂O + 2e⁻ → H₂(g) + 2OH⁻', an:'2Cl⁻ → Cl₂(g) + 2e⁻', prodC:{f:'H₂', z:2, gas:true}, prodA:{f:'Cl₂', z:2, gas:true}, col:'#e9f2fb', temp:25},
    downs:{name:'خلية داون: NaCl مصهور (+CaCl₂) عند 600°C', cat:'Na⁺ + e⁻ → Na(l)', an:'2Cl⁻ → Cl₂(g) + 2e⁻', prodC:{f:'Na', M:22.99, z:1, gas:false}, prodA:{f:'Cl₂', z:2, gas:true}, col:'#f7d9a8', temp:600},
  };
  const faradayMoles = (I, t, z) => I * t / (z * F);
  const faradayMass = (I, t, M, z) => faradayMoles(I, t, z) * M;
  const gasVolume = (I, t, z, TC = 25) => faradayMoles(I, t, z) * molarGasVolume(TC);   // mL

  /* ---------- الخواص الجامعة ----------  ΔTb = i·Kb·m · ΔTf = i·Kf·m · P = χ(مذيب)·P° */
  const COLL_SOLUTES = {
    glucose:{name:'الجلوكوز', formula:'C₆H₁₂O₆', M:180.16, i:1},
    urea:{name:'اليوريا', formula:'CO(NH₂)₂', M:60.06, i:1},
    NaCl:{name:'كلوريد الصوديوم', formula:'NaCl', M:58.44, i:2},
    CaCl2:{name:'كلوريد الكالسيوم', formula:'CaCl₂', M:110.98, i:3},
  };
  const WATER = {Kb:0.512, Kf:1.86, Tb:100, Tf:0, M:18.015, P0_25:23.76};
  function colligative(sol, mass_g, water_g) {
    const S = COLL_SOLUTES[sol], n = mass_g / S.M, m = n / (water_g / 1000), nw = water_g / WATER.M, ni = S.i * n;
    const dTb = S.i * WATER.Kb * m, dTf = S.i * WATER.Kf * m, xw = nw / (nw + ni);
    return {n, m, dTb, dTf, Tb:WATER.Tb + dTb, Tf:WATER.Tf - dTf, xw, P:xw * WATER.P0_25, dP:(1 - xw) * WATER.P0_25};
  }

  /* ---------- نظرية VSEPR والتهجين ---------- (إحداثيات اتجاهات الروابط ووحدات الأزواج الحرة) */
  const S3 = Math.sqrt(3), tet = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(v => v.map(c => c / S3));
  const rot = (v, ax, a) => { const [x, y, z] = v, c = Math.cos(a), s = Math.sin(a); return ax === 'y' ? [x * c + z * s, y, -x * s + z * c] : ax === 'x' ? [x, y * c - z * s, y * s + z * c] : [x * c - y * s, x * s + y * c, z]; };
  const bent = (deg) => { const h = deg / 2 * Math.PI / 180; return [[Math.sin(h), -Math.cos(h), 0], [-Math.sin(h), -Math.cos(h), 0]]; };
  const pyr = (deg) => { // ثلاث روابط بزاوية deg بينها حول محور y السالب
    const a = deg * Math.PI / 180, cosb = Math.sqrt((1 + 2 * Math.cos(a)) / 3), sinb = Math.sqrt(1 - cosb * cosb);
    return [0, 1, 2].map(i => { const p = i * 2 * Math.PI / 3; return [sinb * Math.cos(p), -cosb, sinb * Math.sin(p)]; }); };
  const MOLECULES = {
    CO2:{f:'CO₂', center:'C', lig:'O', bonds:[[1, 0, 0], [-1, 0, 0]], order:2, lp:[], shape:'خطي', angle:180, hyb:'sp', polar:false, dom:2},
    BeCl2:{f:'BeCl₂', center:'Be', lig:'Cl', bonds:[[1, 0, 0], [-1, 0, 0]], lp:[], shape:'خطي', angle:180, hyb:'sp', polar:false, dom:2},
    BF3:{f:'BF₃', center:'B', lig:'F', bonds:[0, 1, 2].map(i => [Math.cos(i * 2 * Math.PI / 3), Math.sin(i * 2 * Math.PI / 3), 0]), lp:[], shape:'مثلث مستوٍ', angle:120, hyb:'sp²', polar:false, dom:3},
    SO2:{f:'SO₂', center:'S', lig:'O', bonds:bent(119), lp:[[0, 1, 0]], shape:'منحنٍ (زاوي)', angle:119, hyb:'sp²', polar:true, dom:3},
    CH4:{f:'CH₄', center:'C', lig:'H', bonds:tet, lp:[], shape:'رباعي الأوجه', angle:109.5, hyb:'sp³', polar:false, dom:4},
    NH3:{f:'NH₃', center:'N', lig:'H', bonds:pyr(107), lp:[[0, 1, 0]], shape:'هرم ثلاثي', angle:107, hyb:'sp³', polar:true, dom:4},
    H2O:{f:'H₂O', center:'O', lig:'H', bonds:bent(104.5), lp:[[0, 0.6, 0.8], [0, 0.6, -0.8]], shape:'منحنٍ (زاوي)', angle:104.5, hyb:'sp³', polar:true, dom:4},
    PCl5:{f:'PCl₅', center:'P', lig:'Cl', bonds:[[0, 1, 0], [0, -1, 0], ...[0, 1, 2].map(i => [Math.cos(i * 2 * Math.PI / 3), 0, Math.sin(i * 2 * Math.PI / 3)])], lp:[], shape:'ثنائي الهرم الثلاثي', angle:'90° و 120°', hyb:'sp³d', polar:false, dom:5},
    SF6:{f:'SF₆', center:'S', lig:'F', bonds:[[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], lp:[], shape:'ثماني الأوجه', angle:90, hyb:'sp³d²', polar:false, dom:6},
  };
  const ATOM_STYLE = {C:['#4a4f57', 0.34], O:['#e03131', 0.32], H:['#f1f3f5', 0.22], N:['#3b5bdb', 0.33], B:['#f4a261', 0.32], Be:['#a9e34b', 0.3], F:['#74c69d', 0.3], Cl:['#2f9e44', 0.36], S:['#fcc419', 0.38], P:['#f76707', 0.38]};
  const angleBetween = (a, b) => Math.acos(clamp((a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / Math.hypot(...a) / Math.hypot(...b), -1, 1)) * 180 / Math.PI;

  /* ---------- قوانين نيوتن والاحتكاك على مستوى مائل (معاملان: سكوني وحركي) ---------- */
  const SURFACES = {wood:{name:'خشب على خشب', mus:0.5, muk:0.3}, rubber:{name:'مطاط على خرسانة', mus:0.9, muk:0.7}, steel:{name:'فولاذ على فولاذ', mus:0.74, muk:0.57}, ice:{name:'جليد على جليد', mus:0.1, muk:0.03}, none:{name:'سطح عديم الاحتكاك', mus:0, muk:0}};
  function inclineForces(m, angDeg, surf, Fapp = 0, g = G0) {   // Fapp موجبة إلى أعلى المستوى
    const S = SURFACES[surf], a = angDeg * Math.PI / 180, W = m * g, N = W * Math.cos(a), Wpar = W * Math.sin(a), drive = Fapp - Wpar;   // + نحو الأعلى
    if (Math.abs(drive) <= S.mus * N + 1e-12) return {W, N, Wpar, fr:-drive, net:0, acc:0, moves:false, dir:0};
    const dir = Math.sign(drive), fr = -dir * S.muk * N, net = drive + fr;
    return {W, N, Wpar, fr, net, acc:net / m, moves:true, dir};
  }
  const criticalAngle = surf => Math.atan(SURFACES[surf].mus) * 180 / Math.PI;

  /* ---------- السقوط الحر والحركة المعجّلة ---------- (مع مقاومة هواء تربيعية اختيارية F = ½ρCdAv²) */
  function fallSim(h0, m, drag = false, dt = 0.002, g = G0) {
    const k = drag ? 0.5 * 1.2 * 0.47 * Math.PI * 0.05 ** 2 : 0, pts = []; let y = h0, v = 0, t = 0;
    while (y > 0 && t < 60) { pts.push([t, y, v]); const a = g - k / m * v * v; v += a * dt; y -= v * dt; t += dt; }
    const tHit = t - dt + (pts.length ? pts[pts.length - 1][1] / Math.max(v, 1e-9) : 0);
    return {tHit:Math.min(t, tHit), vHit:v, pts, vTerm:k ? Math.sqrt(m * g / k) : Infinity};
  }
  const freeFallTime = (h, g = G0) => Math.sqrt(2 * h / g);
  const kinematics = (x0, v0, a, t) => ({x:x0 + v0 * t + a * t * t / 2, v:v0 + a * t});

  /* ---------- حفظ الزخم والتصادمات ---------- e: معامل الارتداد (1 مرن، 0 عديم المرونة) */
  function collide(m1, v1, m2, v2, e) {
    const p = m1 * v1 + m2 * v2, M = m1 + m2;
    const u1 = (p + m2 * e * (v2 - v1)) / M, u2 = (p + m1 * e * (v1 - v2)) / M;
    const KE = (m1 * v1 * v1 + m2 * v2 * v2) / 2, KE2 = (m1 * u1 * u1 + m2 * u2 * u2) / 2;
    return {u1, u2, p, p2:m1 * u1 + m2 * u2, KE, KE2, lost:KE - KE2};
  }

  /* ---------- الانعكاس والانكسار (سنل) ---------- */
  const MEDIA = {air:{name:'هواء', n:1.00}, water:{name:'ماء', n:1.33}, oil:{name:'زيت', n:1.47}, glass:{name:'زجاج', n:1.50}, diamond:{name:'ألماس', n:2.42}};
  function snell(n1, n2, th1Deg) {
    const s = n1 * Math.sin(th1Deg * Math.PI / 180) / n2, crit = n1 > n2 ? Math.asin(n2 / n1) * 180 / Math.PI : null;
    if (s > 1) return {tir:true, th2:null, crit, refl:th1Deg};
    return {tir:false, th2:Math.asin(s) * 180 / Math.PI, crit, refl:th1Deg};
  }

  /* ---------- الموجات الموقوفة على وتر ----------  v = √(T/μ) · fₙ = n·v ÷ 2L */
  const waveSpeed = (T, mu) => Math.sqrt(T / mu);
  const harmonic = (n, T, mu, L) => n * waveSpeed(T, mu) / (2 * L);
  function stringResponse(f, T, mu, L, Q = 60) {   // سعة نسبية لوتر مُدار طرفاه مثبتان (نموذج رنين بمعامل جودة Q)
    const f1 = harmonic(1, T, mu, L), r = f / f1, n = Math.max(1, Math.round(r)), d = (r - n) * Q;
    return {f1, n, amp:1 / Math.sqrt(1 + d * d), lambda:waveSpeed(T, mu) / f};
  }

  /* ---------- الحث الكهرومغناطيسي: مغناطيس (ثنائي قطب) يتحرك على محور ملف ----------
     Φ(z) = μ₀·m·a² ÷ (2(a² + z²)^{3/2}) · ε = −N·dΦ/dt = −N·(dΦ/dz)·v */
  const MU0 = 4e-7 * Math.PI;
  const dipoleFlux = (mdip, a, z) => MU0 * mdip * a * a / (2 * (a * a + z * z) ** 1.5);
  const dFluxDz = (mdip, a, z) => -1.5 * MU0 * mdip * a * a * 2 * z / (2 * (a * a + z * z) ** 2.5);
  const inducedEMF = (N, mdip, a, z, v) => -N * dFluxDz(mdip, a, z) * v;

  const API = {PH_SUBST, ionConc, solutionPH, universalColor, CATALYSTS, rateK, molarGasVolume, o2Volume, initialRate, halfLife,
    EQ_DH, EQ_K298, eqK, eqSolve, eqQ, C_WATER, THERMO, calorimeterDT, enthalpyFromDT, tempAt, ELYSIS, faradayMoles, faradayMass, gasVolume,
    COLL_SOLUTES, WATER, colligative, MOLECULES, ATOM_STYLE, angleBetween, rot, SURFACES, inclineForces, criticalAngle, fallSim, freeFallTime, kinematics,
    collide, MEDIA, snell, waveSpeed, harmonic, stringResponse, MU0, dipoleFlux, dFluxDz, inducedEMF};
  if (LE0) Object.assign(LE0, API);
  if (typeof module !== 'undefined') module.exports = Object.assign(LE0 || {}, API);
})(typeof window !== 'undefined' ? window : globalThis);
