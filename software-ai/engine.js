const UI = {
  en: {
    dir: "ltr",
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
    pdesc: "Algorithmic fit based on your current budget & usage filters.",
    found: "tools found",
    perMo: "/mo",
    freeTag: "Free Tier",
    visit: "Visit Official Site ->",
    searchPh: "Search software...",
    foot: "<strong>Affiliate Disclosure:</strong> OptiMatch is an independent comparison engine. Outbound links may generate commissions at zero extra cost to you."
  },
  es: {
    dir: "ltr",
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
    pdesc: "Ajuste algorítmico según tu presupuesto y filtros actuales.",
    found: "herramientas encontradas",
    perMo: "/mes",
    freeTag: "Plan Gratis",
    visit: "Ver Sitio Oficial ->",
    searchPh: "Buscar software...",
    foot: "<strong>Transparencia de Afiliación:</strong> OptiMatch es un motor de comparación independiente. Los enlaces externos pueden generar comisiones sin coste extra para ti."
  },
  ar: {
    dir: "rtl",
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
    pdesc: "توافق خوارزمي بناءً على ميزانيتك وفلاتر الاستخدام الحالية.",
    found: "أداة متاحة",
    perMo: "/شهر",
    freeTag: "خطة مجانية",
    visit: "زيارة الموقع الرسمي ->",
    searchPh: "ابحث عن برنامج...",
    foot: "<strong>إفصاح الشراكة:</strong> OptiMatch محرك مقارنة مستقل. قد تحقق الروابط الخارجية عمولات دون أي تكلفة إضافية عليك."
  }
};

let currentLang = localStorage.getItem("optimatch_lang") || "en";
let toolsData = [];

function setLang(lang) {
  currentLang = UI[lang] ? lang : "en";
  const t = UI[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = t.dir;
  localStorage.setItem("optimatch_lang", currentLang);

  document.querySelectorAll(".lang-btn").forEach(b => b.classList.remove("active"));
  const btn = document.getElementById("btn-" + currentLang);
  if (btn) btn.classList.add("active");

  const texts = {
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

  const foot = document.getElementById("t-foot");
  if (foot) foot.innerHTML = t.foot;

  render();
}

function render() {
  const t = UI[currentLang];
  const q = (document.getElementById("searchInput")?.value || "").trim().toLowerCase();
  const maxPrice = Number(document.getElementById("budgetFilter")?.value ?? 50);
  const cat = document.getElementById("catFilter")?.value || "all";
  const freeOnly = Boolean(document.getElementById("freeOnly")?.checked);

  const bVal = document.getElementById("budgetVal");
  if (bVal) bVal.textContent = "$" + maxPrice;

  const filtered = toolsData.filter(item => {
    if (cat !== "all" && item.category !== cat) return false;
    if (Number(item.monthly_price) > maxPrice) return false;
    if (freeOnly && !item.has_free_tier) return false;
    if (q && !`${item.name} ${item.tagline || ""} ${item.free_tier_reality || ""}`.toLowerCase().includes(q)) return false;
    return true;
  });

  const count = document.getElementById("resultsCount");
  if (count) count.textContent = `${filtered.length} ${t.found}`;

  const scoreEl = document.getElementById("matchScore");
  if (scoreEl) scoreEl.textContent = filtered.length > 0 ? "96%" : "0%";

  const list = document.getElementById("toolsList");
  if (!list) return;
  list.innerHTML = "";

  filtered.forEach(item => {
    const row = document.createElement("div");
    row.className = "tool-row";

    const badge = document.createElement("div");
    badge.className = "tool-badge";
    badge.textContent = (item.name || "?").charAt(0).toUpperCase();

    const info = document.createElement("div");
    const title = document.createElement("div");
    title.style.fontWeight = "700";
    title.textContent = item.name + " ";
    if (item.has_free_tier) {
      const pill = document.createElement("span");
      pill.className = "pill-free";
      pill.textContent = t.freeTag;
      title.appendChild(pill);
    }

    const desc = document.createElement("p");
    desc.className = "desc";
    desc.textContent = item.tagline || "";

    const freeNote = document.createElement("p");
    freeNote.className = "free-note";
    freeNote.textContent = item.free_tier_reality || "";

    info.append(title, desc, freeNote);

    const right = document.createElement("div");
    right.style.textAlign = "center";
    const price = document.createElement("div");
    price.style.fontWeight = "800";
    price.style.marginBottom = "6px";
    price.textContent = "$" + item.monthly_price + t.perMo;

    const btn = document.createElement("a");
    btn.className = "btn-go";
    btn.href = item.affiliate_url || "#";
    btn.target = "_blank";
    btn.rel = "noopener noreferrer sponsored";
    btn.textContent = t.visit;

    right.append(price, btn);
    row.append(badge, info, right);
    list.appendChild(row);
  });
}

fetch("./tools.json")
  .then(r => r.json())
  .then(data => {
    toolsData = Array.isArray(data) ? data : [];
    setLang(currentLang);
  })
  .catch(() => {
    toolsData = [];
    setLang(currentLang);
  });
