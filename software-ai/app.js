const UI = {
  en: { dir: "ltr", back: "← Home", title: "AI & Software Calculator", sub: "Filter by budget, category, and usage frequency to rank the best-value tools.", cat: "Category", budget: "Max monthly price", usage: "Usage frequency", all: "All", writing: "Writing", design: "Design", image: "Image", video: "Video", productivity: "Productivity", usageAll: "Any", sporadic: "Sporadic", weekly: "Weekly", daily: "Daily", free: "Free tier", perMo: "/mo", visit: "Visit official site →", footer: "<strong>Affiliate Disclosure:</strong> Outbound links may generate commissions at no extra cost to you." },
  es: { dir: "ltr", back: "← Inicio", title: "Calculadora de IA y Software", sub: "Filtra por presupuesto, categoría y frecuencia de uso para ordenar las herramientas más rentables.", cat: "Categoría", budget: "Precio mensual máximo", usage: "Frecuencia de uso", all: "Todas", writing: "Escritura", design: "Diseño", image: "Imagen", video: "Vídeo", productivity: "Productividad", usageAll: "Cualquiera", sporadic: "Esporádico", weekly: "Semanal", daily: "Diario", free: "Plan gratuito", perMo: "/mes", visit: "Ir al sitio oficial →", footer: "<strong>Aviso de afiliación:</strong> Algunos enlaces externos pueden generar comisión sin coste adicional para ti." },
  ar: { dir: "rtl", back: "الرئيسية →", title: "حاسبة الذكاء الاصطناعي والبرمجيات", sub: "صفِّ حسب الميزانية والفئة ومعدل الاستخدام لترتيب الأدوات الأعلى قيمة.", cat: "الفئة", budget: "الحد الأقصى الشهري", usage: "معدل الاستخدام", all: "الكل", writing: "الكتابة", design: "التصميم", image: "الصور", video: "الفيديو", productivity: "الإنتاجية", usageAll: "أي معدل", sporadic: "متقطع", weekly: "أسبوعي", daily: "يومي", free: "خطة مجانية", perMo: "/شهر", visit: "← زيارة الموقع الرسمي", footer: "<strong>إفصاح العمولة:</strong> قد تحقق بعض الروابط الخارجية عمولة دون أي تكلفة إضافية عليك." }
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
  document.getElementById("btn-" + currentLang).classList.add("active");

  document.getElementById("t-back").textContent = t.back;
  document.getElementById("t-title").textContent = t.title;
  document.getElementById("t-sub").textContent = t.sub;
  document.getElementById("t-cat-label").textContent = t.cat;
  document.getElementById("t-budget-label").textContent = t.budget;
  document.getElementById("t-usage-label").textContent = t.usage;
  document.getElementById("opt-all").textContent = t.all;
  document.getElementById("opt-writing").textContent = t.writing;
  document.getElementById("opt-design").textContent = t.design;
  document.getElementById("opt-image").textContent = t.image;
  document.getElementById("opt-video").textContent = t.video;
  document.getElementById("opt-productivity").textContent = t.productivity;
  document.getElementById("opt-usage-all").textContent = t.usageAll;
  document.getElementById("opt-sporadic").textContent = t.sporadic;
  document.getElementById("opt-weekly").textContent = t.weekly;
  document.getElementById("opt-daily").textContent = t.daily;
  document.getElementById("t-footer").innerHTML = t.footer;

  renderTools();
}

function renderTools() {
  const t = UI[currentLang];
  const cat = document.getElementById("categoryFilter").value;
  const maxPrice = Number(document.getElementById("budgetFilter").value);
  const usage = document.getElementById("usageFilter").value;
  document.getElementById("budgetValue").textContent = "$" + maxPrice;

  const filtered = toolsData
    .filter(item => cat === "all" || item.category === cat)
    .filter(item => !(Number(item.monthly_price) > maxPrice))
    .filter(item => usage === "all" || !Array.isArray(item.ideal_usage) || item.ideal_usage.includes(usage))
    .sort((a, b) => Number(a.monthly_price) - Number(b.monthly_price));

  const grid = document.getElementById("toolsGrid");
  grid.innerHTML = "";

  filtered.forEach(item => {
    const card = document.createElement("article");
    card.className = "card";
    const topWrap = document.createElement("div");
    const topRow = document.createElement("div");
    topRow.className = "top-row";
    const title = document.createElement("h2");
    title.textContent = item.name;
    const price = document.createElement("span");
    price.className = "price";
    price.textContent = "$" + item.monthly_price + t.perMo;
    topRow.appendChild(title);
    topRow.appendChild(price);

    const desc = document.createElement("p");
    desc.textContent = item.tagline || "";
    const meta = document.createElement("p");
    meta.className = "meta";
    meta.textContent = item.free_tier_reality || (item.has_free_tier ? t.free : "");

    topWrap.appendChild(topRow);
    topWrap.appendChild(desc);
    topWrap.appendChild(meta);

    const link = document.createElement("a");
    link.className = "btn";
    link.href = item.affiliate_url || "#";
    link.target = "_blank";
    link.rel = "noopener sponsored";
    link.textContent = t.visit;

    card.appendChild(topWrap);
    card.appendChild(link);
    grid.appendChild(card);
  });
}

fetch("./tools.json")
  .then(r => r.json())
  .then(data => { toolsData = Array.isArray(data) ? data : []; setLang(currentLang); })
  .catch(() => setLang(currentLang));
