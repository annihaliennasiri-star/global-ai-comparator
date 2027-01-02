const HOME_UI = {
  en: {
    dir: "ltr", soft: "Software & AI", trav: "Travel", ins: "Insurance",
    h1: "The smartest software, travel & insurance comparator",
    sub: "Find, compare, and choose the highest-ROI option based on your real budget and usage — powered by transparent data.",
    p1: "Instant Comparison", p2: "100% Objective Score", p3: "EN / ES / AR",
    ph: "Search Canva, ChatGPT, ElevenLabs, Video...", sbtn: "Search",
    eng: "OptiMatch Decision Engine", edesc: "Real-time Free-Tier & ROI auditing",
    st1: "Audited Tools", st2: "Languages", st3: "Match Speed",
    c1tag: "Live Now • 12 Tools", c1t: "AI & Software Calculator",
    c1d: "Filter by monthly budget, skill level, and free-tier limits with side-by-side comparison.", c1b: "Open Comparator ->",
    c2tag: "Next Module • Morocco & Global", c2t: "Smart Travel Comparator",
    c2d: "Compare flights, hotels, and car rentals with transparent total pricing and zero hidden fees.", c2b: "Coming Soon",
    c3tag: "Next Module • Morocco & Global", c3t: "Insurance Value Matcher",
    c3d: "Compare travel, auto, and health policies transparently by real deductibles and coverage.", c3b: "Coming Soon",
    c4tag: "Free ROI Tool", c4t: "Free-Tier & Savings Finder",
    c4d: "Discover which AI tools let you work for $0/month before paying for a subscription.", c4b: "Check Free Plans ->",
    foot: "<strong>Affiliate Disclosure:</strong> OptiMatch is an independent comparison engine. Outbound links may generate commissions at zero extra cost to you."
  },
  es: {
    dir: "ltr", soft: "Software e IA", trav: "Viajes", ins: "Seguros",
    h1: "El comparador más inteligente de software, viajes y seguros",
    sub: "Encuentra, compara y elige la opción con mayor rentabilidad según tu presupuesto y uso real, con datos transparentes.",
    p1: "Comparación Instantánea", p2: "Puntuación 100% Objetiva", p3: "EN / ES / AR",
    ph: "Buscar Canva, ChatGPT, ElevenLabs, Vídeo...", sbtn: "Buscar",
    eng: "Motor de Decisión OptiMatch", edesc: "Auditoría en tiempo real de planes gratuitos y ahorro",
    st1: "Herramientas Auditadas", st2: "Idiomas", st3: "Velocidad",
    c1tag: "Activo Ahora • 12 Herramientas", c1t: "Calculadora de IA y Software",
    c1d: "Filtra por presupuesto mensual, nivel de habilidad y límites gratuitos con comparación lado a lado.", c1b: "Abrir Comparador ->",
    c2tag: "Próximo Módulo • Marruecos y Global", c2t: "Comparador Inteligente de Viajes",
    c2d: "Compara vuelos, hoteles y alquiler de coches con precios totales transparentes sin comisiones ocultas.", c2b: "Próximamente",
    c3tag: "Próximo Módulo • Marruecos y Global", c3t: "Comparador de Seguros",
    c3d: "Compara pólizas de viaje, auto y salud de forma transparente por franquicias y coberturas reales.", c3b: "Próximamente",
    c4tag: "Herramienta de Ahorro", c4t: "Buscador de Planes Gratuitos",
    c4d: "Descubre qué herramientas de IA te permiten trabajar por 0 $/mes antes de pagar una suscripción.", c4b: "Ver Planes Gratis ->",
    foot: "<strong>Transparencia de Afiliación:</strong> OptiMatch es un motor de comparación independiente. Los enlaces externos pueden generar comisiones sin coste extra para ti."
  },
  ar: {
    dir: "rtl", soft: "البرمجيات والذكاء الاصطناعي", trav: "السفر", ins: "التأمين",
    h1: "أذكى منصة لمقارنة البرمجيات والسفر والتأمين",
    sub: "ابحث وقارن واختر الأداة الأعلى عائداً حسب ميزانيتك واستخدامك الفعلي ببيانات شفافة.",
    p1: "مقارنة فورية", p2: "تقييم موضوعي 100%", p3: "EN / ES / AR",
    ph: "ابحث عن Canva أو ChatGPT أو تصميم أو فيديو...", sbtn: "بحث",
    eng: "محرك قرارات OptiMatch", edesc: "تدقيق فوري للخطط المجانية والتوفير الشهري",
    st1: "أداة مدققة", st2: "لغات", st3: "سرعة المطابقة",
    c1tag: "متاح الآن • 12 أداة", c1t: "حاسبة الذكاء الاصطناعي والبرمجيات",
    c1d: "صفِّ حسب الميزانية الشهرية ومستوى الخبرة والخطط المجانية مع مقارنة جنباً إلى جنب.", c1b: "افتح المقارن ->",
    c2tag: "الوحدة القادمة • المغرب والعالم", c2t: "مقارن السفر الذكي",
    c2d: "قارن الرحلات والفنادق وتأجير السيارات بأسعار إجمالية شفافة بدون رسوم خفية.", c2b: "قريباً",
    c3tag: "الوحدة القادمة • المغرب والعالم", c3t: "مقارن التأمين الذكي",
    c3d: "قارن وثائق السفر والسيارات والصحة بشفافية حسب التغطية الحقيقية.", c3b: "قريباً",
    c4tag: "أداة التوفير المجانية", c4t: "مكتشف الخطط المجانية",
    c4d: "اكتشف أدوات الذكاء الاصطناعي التي تتيح لك العمل مجاناً قبل دفع أي اشتراك.", c4b: "عرض الخطط المجانية ->",
    foot: "<strong>إفصاح الشراكة:</strong> OptiMatch محرك مقارنة مستقل. قد تحقق الروابط الخارجية عمولات دون أي تكلفة إضافية عليك."
  }
};

function setLang(lang) {
  const l = HOME_UI[lang] ? lang : "en";
  const t = HOME_UI[l];
  document.documentElement.lang = l;
  document.documentElement.dir = t.dir;
  localStorage.setItem("optimatch_lang", l);

  document.querySelectorAll(".lang-btn").forEach(b => b.classList.remove("active"));
  const activeBtn = document.getElementById("btn-" + l);
  if (activeBtn) activeBtn.classList.add("active");

  const map = {
    "n-soft": t.soft, "n-trav": t.trav, "n-ins": t.ins,
    "t-h1": t.h1, "t-sub": t.sub, "t-p1": t.p1, "t-p2": t.p2, "t-p3": t.p3,
    "t-sbtn": t.sbtn, "t-engine": t.eng, "t-edesc": t.edesc,
    "t-st1": t.st1, "t-st2": t.st2, "t-st3": t.st3,
    "c1-tag": t.c1tag, "c1-t": t.c1t, "c1-d": t.c1d, "c1-b": t.c1b,
    "c2-tag": t.c2tag, "c2-t": t.c2t, "c2-d": t.c2d, "c2-b": t.c2b,
    "c3-tag": t.c3tag, "c3-t": t.c3t, "c3-d": t.c3d, "c3-b": t.c3b,
    "c4-tag": t.c4tag, "c4-t": t.c4t, "c4-d": t.c4d, "c4-b": t.c4b
  };

  Object.entries(map).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  });

  const searchInput = document.getElementById("heroSearch");
  if (searchInput) searchInput.placeholder = t.ph;

  const foot = document.getElementById("t-foot");
  if (foot) foot.innerHTML = t.foot;
}

function goSearch(e) {
  e.preventDefault();
  const q = document.getElementById("heroSearch").value.trim();
  window.location.href = q ? "./software-ai/?q=" + encodeURIComponent(q) : "./software-ai/";
}

setLang(localStorage.getItem("optimatch_lang") || "en");
