const UI = {
  en: {
    dir: "ltr",
    engTitle: "OptiMatch AI Decision Engine — Tell us your goal",
    engPh: "e.g. Edit videos for social media free, or write articles with privacy...",
    engBtn: "Find Best Match",
    engFound: "Detected profile:",
    engReset: "Showing all 12 audited tools.",
    filters: "Advanced Filters",
    budget: "Max monthly budget",
    cat: "Category",
    oAll: "All Categories",
    oWriting: "Writing & AI",
    oDesign: "Design",
    oImage: "Image AI",
    oVideo: "Video & Audio",
    oProd: "Productivity",
    freeOnly: "Free tier available only",
    profile: "Your Ideal Match",
    pdesc: "Objective score based on your budget, free tier & real market savings.",
    found: "tools found",
    perMo: "/mo",
    perYr: "/yr",
    freeTag: "Free Tier",
    commOk: "Commercial OK",
    commNo: "No Free Commercial",
    trainsWarn: "Trains on your data",
    gainLbl: "+ What you gain:",
    lossLbl: "- Trade-off:",
    noLoss: "No data-training penalty or commercial block on free plan.",
    antiBuy: "Anti-Overpay Shield: Start with $0 free plan before paying",
    savePrefix: "Save",
    visit: "Get Official Offer ->",
    compare: "Compare",
    cmpTitle: "Side-by-Side Comparison (Max 3)",
    cmpClear: "Clear",
    searchPh: "Search software, goal, or free plan...",
    foot: "<strong>Affiliate Disclosure:</strong> OptiMatch is an independent decision engine. Outbound links may earn commissions at zero extra cost to you."
  },
  es: {
    dir: "ltr",
    engTitle: "OptiMatch Decision Engine — Dinos qué quieres lograr",
    engPh: "Ej: Editar vídeos para redes gratis, o escribir artículos cuidando privacidad...",
    engBtn: "Encontrar Mejor Opción",
    engFound: "Perfil detectado:",
    engReset: "Mostrando las 12 herramientas auditadas.",
    filters: "Filtros Avanzados",
    budget: "Presupuesto mensual máx.",
    cat: "Categoría",
    oAll: "Todas las categorías",
    oWriting: "Escritura e IA",
    oDesign: "Diseño",
    oImage: "Imagen IA",
    oVideo: "Vídeo y Audio",
    oProd: "Productividad",
    freeOnly: "Solo con plan gratuito",
    profile: "Tu Coincidencia Ideal",
    pdesc: "Puntuación objetiva según presupuesto, plan gratis y ahorro real.",
    found: "herramientas encontradas",
    perMo: "/mes",
    perYr: "/año",
    freeTag: "Plan Gratis",
    commOk: "Uso Comercial OK",
    commNo: "Sin Uso Comercial Gratis",
    trainsWarn: "Entrena con tus datos",
    gainLbl: "+ Qué ganas:",
    lossLbl: "- Qué pierdes:",
    noLoss: "Sin entrenamiento con tus datos ni bloqueo comercial en plan gratis.",
    antiBuy: "Escudo Anti-Sobrecompra: Empieza en plan 0 $ antes de pagar",
    savePrefix: "Ahorras",
    visit: "Ver Oferta Oficial ->",
    compare: "Comparar",
    cmpTitle: "Comparador Lado a Lado (Máx. 3)",
    cmpClear: "Limpiar",
    searchPh: "Buscar software, objetivo o plan gratis...",
    foot: "<strong>Transparencia de Afiliación:</strong> OptiMatch es un motor de decisión independiente. Los enlaces externos pueden generar comisiones sin coste extra para ti."
  },
  ar: {
    dir: "rtl",
    engTitle: "محرك قرارات OptiMatch — أخبرنا بهدفك",
    engPh: "مثال: تعديل فيديو مجاناً أو كتابة مقالات مع حماية الخصوصية...",
    engBtn: "اكتشف الخيار الأفضل",
    engFound: "الملف المكتشف:",
    engReset: "عرض جميع الأدوات المدققة (12).",
    filters: "فلاتر متقدمة",
    budget: "أقصى ميزانية شهرية",
    cat: "الفئة",
    oAll: "جميع الفئات",
    oWriting: "الكتابة والذكاء الاصطناعي",
    oDesign: "التصميم",
    oImage: "صور بالذكاء الاصطناعي",
    oVideo: "فيديو وصوت",
    oProd: "الإنتاجية",
    freeOnly: "خطة مجانية متاحة فقط",
    profile: "تطابقك المثالي",
    pdesc: "تقييم موضوعي بناءً على الميزانية والخطة المجانية والتوفير الشهري.",
    found: "أداة متاحة",
    perMo: "/شهر",
    perYr: "/سنة",
    freeTag: "خطة مجانية",
    commOk: "استخدام تجاري متاح",
    commNo: "بدون استخدام تجاري مجاني",
    trainsWarn: "يدرّب النماذج ببياناتك",
    gainLbl: "+ ما تكسبه:",
    lossLbl: "- ما تخسره:",
    noLoss: "لا يستخدم بياناتك للتدريب ولا يقيد الاستخدام التجاري المجاني.",
    antiBuy: "درع منع الشراء الزائد: ابدأ بالخطة المجانية 0$ قبل الدفع",
    savePrefix: "توفير",
    visit: "احصل على العرض الرسمي ->",
    compare: "مقارنة",
    cmpTitle: "مقارنة جنباً إلى جنب (حد أقصى 3)",
    cmpClear: "مسح",
    searchPh: "ابحث عن برنامج أو هدف أو خطة مجانية...",
    foot: "<strong>إفصاح الشراكة:</strong> OptiMatch محرك قرارات مستقل. قد تحقق الروابط الخارجية عمولات دون أي تكلفة إضافية عليك."
  }
};

let currentLang = localStorage.getItem("optimatch_lang") || "en";
let toolsData = new Array();
let compareIds = new Array();

(function injectSmartModules() {
  const brand = document.querySelector("header a.brand");
  if (brand) brand.setAttribute("href", "../");

  const main = document.querySelector("main.layout");
  if (main && !document.getElementById("omEngineBox")) {
    const banner = document.createElement("section");
    banner.id = "omEngineBox";
    banner.style.cssText = "max-width:1240px;margin:18px auto 0;padding:0 20px;";
    banner.innerHTML = `
      <div style="background:linear-gradient(145deg,#0f1626,#151f36);border:1px solid #3b82f6;border-radius:16px;padding:16px;">
        <strong id="om-eng-title" style="font-size:0.95rem;color:#fff;"></strong>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;">
          <input type="text" id="omGoalInput" style="flex:1;min-width:210px;background:#070b14;border:1px solid #233152;color:#fff;padding:10px 12px;border-radius:10px;outline:none;font-size:0.9rem;" />
          <button type="button" id="om-eng-btn" onclick="runDecisionEngine()" style="background:linear-gradient(135deg,#3b82f6,#7c3aed);color:#fff;border:none;padding:10px 16px;border-radius:10px;font-weight:700;cursor:pointer;"></button>
        </div>
        <div id="omGoalStatus" style="margin-top:8px;font-size:0.8rem;color:#93c5fd;"></div>
      </div>
    `;
    main.parentNode.insertBefore(banner, main);
  }

  const list = document.getElementById("toolsList");
  if (list && !document.getElementById("omCmpDrawer")) {
    const drawer = document.createElement("div");
    drawer.id = "omCmpDrawer";
    drawer.style.cssText = "display:none;background:#151f36;border:1px solid #3b82f6;border-radius:14px;padding:14px;margin-bottom:14px;";
    drawer.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <strong id="om-cmp-title" style="font-size:0.9rem;"></strong>
        <button type="button" id="om-cmp-clear" onclick="clearCompare()" style="background:transparent;border:1px solid #233152;color:#94a3b8;padding:3px 8px;border-radius:6px;cursor:pointer;font-size:0.75rem;"></button>
      </div>
      <div id="omCmpGrid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;"></div>
    `;
    list.parentNode.insertBefore(drawer, list);
  }
})();

function setLang(lang) {
  currentLang = UI.hasOwnProperty(lang) ? lang : "en";
  const t = UI[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = t.dir;
  localStorage.setItem("optimatch_lang", currentLang);

  document.querySelectorAll(".lang-btn").forEach(b => b.classList.remove("active"));
  const btn = document.getElementById("btn-" + currentLang);
  if (btn) btn.classList.add("active");

  const texts = {
    "om-eng-title": t.engTitle,
    "om-eng-btn": t.engBtn,
    "om-cmp-title": t.cmpTitle,
    "om-cmp-clear": t.cmpClear,
    "t-filters": t.filters,
    "t-budget": t.budget,
    "t-cat": t.cat,
    "o-all": t.oAll,
    "o-writing": t.oWriting,
    "o-design": t.oDesign,
    "o-image": t.oImage,
    "o-video": t.oVideo,
    "o-prod": t.oProd,
    "t-freeonly": t.freeOnly,
    "t-profile": t.profile,
    "t-pdesc": t.pdesc
  };

  Object.entries(texts).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  });

  const search = document.getElementById("searchInput");
  if (search) search.placeholder = t.searchPh;

  const goalIn = document.getElementById("omGoalInput");
  if (goalIn) goalIn.placeholder = t.engPh;

  const foot = document.getElementById("t-foot");
  if (foot) foot.innerHTML = t.foot;

  render();
}

function runDecisionEngine() {
  const t = UI[currentLang];
  const raw = (document.getElementById("omGoalInput")?.value || "").trim().toLowerCase();
  const catEl = document.getElementById("catFilter");
  const freeEl = document.getElementById("freeOnly");
  const budgetEl = document.getElementById("budgetFilter");
  const statusEl = document.getElementById("omGoalStatus");

  if (!raw) {
    if (catEl) catEl.value = "all";
    if (freeEl) freeEl.checked = false;
    if (budgetEl) budgetEl.value = "50";
    if (statusEl) statusEl.textContent = t.engReset;
    render();
    return;
  }

  const detected = new Array();
  if (/(video|audio|voice|voz|podcast|editar|vídeo|فيديو|صوت)/.test(raw)) {
    if (catEl) catEl.value = "video";
    detected.push(t.oVideo);
  } else if (/(image|photo|art|logo|imagen|foto|صور)/.test(raw)) {
    if (catEl) catEl.value = "image";
    detected.push(t.oImage);
  } else if (/(design|ui|ux|post|social|diseñ|redes|تصميم)/.test(raw)) {
    if (catEl) catEl.value = "design";
    detected.push(t.oDesign);
  } else if (/(write|writing|blog|copy|text|code|escrib|texto|redact|مقال|كتابة)/.test(raw)) {
    if (catEl) catEl.value = "writing";
    detected.push(t.oWriting);
  } else if (/(note|task|doc|wiki|organi|productiv|nota|tarea|إنتاجية)/.test(raw)) {
    if (catEl) catEl.value = "productivity";
    detected.push(t.oProd);
  } else if (catEl) {
    catEl.value = "all";
  }

  if (/(free|gratis|0|sin pagar|no pagar|مجان)/.test(raw)) {
    if (freeEl) freeEl.checked = true;
    detected.push(t.freeOnly);
  }

  const numMatch = raw.match(/(\d+)/);
  if (numMatch && budgetEl) {
    const val = Math.min(60, Math.max(0, Number(numMatch.at(1))));
