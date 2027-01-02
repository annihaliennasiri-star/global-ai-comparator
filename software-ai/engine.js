const UI = {
  en: { dir:"ltr", engTitle:"OptiMatch AI Decision Engine", engPh:"Goal: e.g. Edit video free, write with privacy...", engBtn:"Match", engFound:"Detected:", engReset:"All 12 tools.", filters:"Advanced Filters", budget:"Max monthly budget", cat:"Category", oAll:"All Categories", oWriting:"Writing & AI", oDesign:"Design", oImage:"Image AI", oVideo:"Video & Audio", oProd:"Productivity", freeOnly:"Free tier available only", profile:"Your Ideal Match", pdesc:"Objective score based on budget & real savings.", found:"tools found", perMo:"/mo", perYr:"/yr", freeTag:"Free Tier", commOk:"Commercial OK", commNo:"No Free Commercial", trainsWarn:"Trains on data", gainLbl:"+ Gain:", lossLbl:"- Trade-off:", noLoss:"No data-training or commercial block.", antiBuy:"Anti-Overpay: Start at $0 free plan before paying", savePrefix:"Save", visit:"Get Offer ->", compare:"Compare", cmpTitle:"Compare (Max 3)", cmpClear:"Clear", searchPh:"Search software...", foot:"<strong>Affiliate Disclosure:</strong> Independent comparison engine." },
  es: { dir:"ltr", engTitle:"OptiMatch Decision Engine", engPh:"Objetivo: ej. Editar vídeo gratis, escribir...", engBtn:"Analizar", engFound:"Detectado:", engReset:"12 herramientas.", filters:"Filtros Avanzados", budget:"Presupuesto mensual máx.", cat:"Categoría", oAll:"Todas las categorías", oWriting:"Escritura e IA", oDesign:"Diseño", oImage:"Imagen IA", oVideo:"Vídeo y Audio", oProd:"Productividad", freeOnly:"Solo con plan gratuito", profile:"Tu Coincidencia Ideal", pdesc:"Puntuación objetiva según presupuesto y ahorro.", found:"herramientas encontradas", perMo:"/mes", perYr:"/año", freeTag:"Plan Gratis", commOk:"Uso Comercial OK", commNo:"Sin Uso Comercial Gratis", trainsWarn:"Entrena con datos", gainLbl:"+ Qué ganas:", lossLbl:"- Qué pierdes:", noLoss:"Sin entrenamiento ni bloqueo comercial.", antiBuy:"Anti-Sobrecompra: Empieza en plan 0 $ antes de pagar", savePrefix:"Ahorras", visit:"Ver Oferta ->", compare:"Comparar", cmpTitle:"Comparar (Máx. 3)", cmpClear:"Limpiar", searchPh:"Buscar software...", foot:"<strong>Transparencia de Afiliación:</strong> Motor de comparación independiente." },
  ar: { dir:"rtl", engTitle:"محرك قرارات OptiMatch", engPh:"هدفك: تعديل فيديو مجاناً أو كتابة...", engBtn:"تحليل", engFound:"المكتشف:", engReset:"12 أداة.", filters:"فلاتر متقدمة", budget:"أقصى ميزانية شهرية", cat:"الفئة", oAll:"جميع الفئات", oWriting:"الكتابة والذكاء الاصطناعي", oDesign:"التصميم", oImage:"صور بالذكاء الاصطناعي", oVideo:"فيديو وصوت", oProd:"الإنتاجية", freeOnly:"خطة مجانية متاحة فقط", profile:"تطابقك المثالي", pdesc:"تقييم موضوعي حسب الميزانية والتوفير.", found:"أداة متاحة", perMo:"/شهر", perYr:"/سنة", freeTag:"خطة مجانية", commOk:"تجاري متاح", commNo:"بدون تجاري مجاني", trainsWarn:"يدرّب ببياناتك", gainLbl:"+ ما تكسبه:", lossLbl:"- ما تخسره:", noLoss:"لا تدريب ولا قيود تجارية.", antiBuy:"درع التوفير: ابدأ مجاناً 0$ قبل الدفع", savePrefix:"توفير", visit:"العرض الرسمي ->", compare:"مقارنة", cmpTitle:"مقارنة (حد 3)", cmpClear:"مسح", searchPh:"ابحث عن برنامج...", foot:"<strong>إفصاح الشراكة:</strong> محرك مقارنة مستقل." }
};
let currentLang = localStorage.getItem("optimatch_lang") || "en", toolsData = [], compareIds = [];
(function initUI() {
  const b = document.querySelector("header a.brand"); if (b) b.setAttribute("href", "../");
  const m = document.querySelector("main.layout");
  if (m && !document.getElementById("omEngineBox")) {
    const s = document.createElement("section"); s.id = "omEngineBox"; s.style.cssText = "max-width:1240px;margin:18px auto 0;padding:0 20px;";
    s.innerHTML = '<div style="background:#0f1626;border:1px solid #3b82f6;border-radius:16px;padding:16px;"><strong id="om-eng-title"></strong><div style="display:flex;gap:8px;margin-top:10px;"><input id="omGoalInput" style="flex:1;background:#070b14;border:1px solid #233152;color:#fff;padding:10px;border-radius:10px;" /><button id="om-eng-btn" onclick="runGoal()" style="background:linear-gradient(135deg,#3b82f6,#7c3aed);color:#fff;border:none;padding:10px 16px;border-radius:10px;font-weight:700;"></button></div><div id="omGoalStatus" style="margin-top:8px;font-size:0.8rem;color:#93c5fd;"></div></div>';
    m.parentNode.insertBefore(s, m);
  }
  const l = document.getElementById("toolsList");
  if (l && !document.getElementById("omCmpDrawer")) {
    const d = document.createElement("div"); d.id = "omCmpDrawer"; d.style.cssText = "display:none;background:#151f36;border:1px solid #3b82f6;border-radius:14px;padding:14px;margin-bottom:14px;";
    d.innerHTML = '<div style="display:flex;justify-content:space-between;margin-bottom:8px;"><strong id="om-cmp-title"></strong><button id="om-cmp-clear" onclick="compareIds=[];render();" style="background:none;border:1px solid #233152;color:#94a3b8;padding:2px 8px;border-radius:6px;"></button></div><div id="omCmpGrid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;"></div>';
    l.parentNode.insertBefore(d, l);
  }
})();
function setLang(lang) {
  currentLang = UI[lang] ? lang : "en"; const t = UI[currentLang];
  document.documentElement.lang = currentLang; document.documentElement.dir = t.dir; localStorage.setItem("optimatch_lang", currentLang);
  document.querySelectorAll(".lang-btn").forEach(b => b.classList.remove("active"));
  const btn = document.getElementById("btn-" + currentLang); if (btn) btn.classList.add("active");
  const ids = { "om-eng-title":t.engTitle,"om-eng-btn":t.engBtn,"om-cmp-title":t.cmpTitle,"om-cmp-clear":t.cmpClear,"t-filters":t.filters,"t-budget":t.budget,"t-cat":t.cat,"o-all":t.oAll,"o-writing":t.oWriting,"o-design":t.oDesign,"o-image":t.oImage,"o-video":t.oVideo,"o-prod":t.oProd,"t-freeonly":t.freeOnly,"t-profile":t.profile,"t-pdesc":t.pdesc };
  Object.entries(ids).forEach(([k, v]) => { const el = document.getElementById(k); if (el) el.textContent = v; });
  if (document.getElementById("searchInput")) document.getElementById("searchInput").placeholder = t.searchPh;
  if (document.getElementById("omGoalInput")) document.getElementById("omGoalInput").placeholder = t.engPh;
  if (document.getElementById("t-foot")) document.getElementById("t-foot").innerHTML = t.foot;
  render();
}
function runGoal() {
  const t = UI[currentLang], raw = (document.getElementById("omGoalInput")?.value || "").toLowerCase(), c = document.getElementById("catFilter"), f = document.getElementById("freeOnly"), b = document.getElementById("budgetFilter"), st = document.getElementById("omGoalStatus"), tag = [];
  if (/(video|audio|voice|voz|editar|فيديو)/.test(raw)) { c.value = "video"; tag.push(t.oVideo); }
  else if (/(image|photo|imagen|foto|صور)/.test(raw)) { c.value = "image"; tag.push(t.oImage); }
  else if (/(design|diseñ|تصميم)/.test(raw)) { c.value = "design"; tag.push(t.oDesign); }
  else if (/(write|blog|escrib|مقال|كتابة)/.test(raw)) { c.value = "writing"; tag.push(t.oWriting); }
  else if (/(note|task|productiv|إنتاجية)/.test(raw)) { c.value = "productivity"; tag.push(t.oProd); }
  else c.value = "all";
  if (/(free|gratis|0|مجان)/.test(raw)) { f.checked = true; tag.push(t.freeOnly); }
  const m = raw.match(/(\d+)/); if (m) { b.value = String(Math.min(60, Number(m[1]))); tag.push("<= $" + b.value); }
  st.textContent = tag.length ? t.engFound + " " + tag.join(" • ") : t.engReset; render();
}
function toggleCmp(id) { compareIds = compareIds.includes(id) ? compareIds.filter(x => x !== id) : compareIds.slice(-2).concat(id); render(); }
function render() {
  const t = UI[currentLang], q = (document.getElementById("searchInput")?.value || "").toLowerCase(), maxP = Number(document.getElementById("budgetFilter")?.value ?? 50), cat = document.getElementById("catFilter")?.value || "all", freeOnly = Boolean(document.getElementById("freeOnly")?.checked);
  if (document.getElementById("budgetVal")) document.getElementById("budgetVal").textContent = "$" + maxP;
  const list = toolsData.filter(x => (cat === "all" || x.category === cat) && Number(x.monthly_price) <= maxP && (!freeOnly || x.has_free_tier) && (!q || (x.name + " " + (x.tagline||"")).toLowerCase().includes(q))).map(x => { const sav = Math.max(0, Number(x.competitor_benchmark_price||0) - Number(x.monthly_price||0)); const sc = Math.min(99, 62 + Math.round(sav/3) + (x.has_free_tier ? 8 : 0)); return { ...x, sav, sc }; }).sort((a,b) => b.sc - a.sc);
  if (document.getElementById("resultsCount")) document.getElementById("resultsCount").textContent = list.length + " " + t.found;
  if (document.getElementById("matchScore")) document.getElementById("matchScore").textContent = list.length ? list[0].sc + "%" : "0%";
  const dr = document.getElementById("omCmpDrawer"), gr = document.getElementById("omCmpGrid");
  if (dr && gr) { dr.style.display = compareIds.length ? "block" : "none"; gr.innerHTML = compareIds.map(id => { const x = toolsData.find(i => i.id === id); return x ? '<div style="background:#0f1626;border:1px solid #233152;border-radius:10px;padding:10px;font-size:0.8rem;"><strong>' + x.name + ' ($' + x.monthly_price + ')</strong><div style="color:#10b981;">' + (x.commercial_rights_free ? t.commOk : t.commNo) + '</div><div>' + (x.free_tier_reality||"") + '</div></div>' : ""; }).join(""); }
  const box = document.getElementById("toolsList"); if (!box) return; box.innerHTML = "";
  list.forEach(x => {
    const r = document.createElement("div"); r.className = "tool-row";
    const u = x.affiliate_url ? x.affiliate_url + (x.affiliate_url.includes("?") ? "&" : "?") + "utm_source=optimatch&utm_campaign=" + x.id : "#";
    const loss = [!x.commercial_rights_free ? t.commNo : "", x.trains_on_data ? t.trainsWarn : ""].filter(Boolean).join(" • ") || t.noLoss;
    r.innerHTML = '<div class="tool-badge">' + x.name[0] + '</div><div><strong>' + x.name + '</strong> ' + (x.has_free_tier ? '<span class="pill-free">' + t.freeTag + '</span>' : '') + '<p class="desc">' + (x.tagline||"") + '</p><p class="free-note">' + t.gainLbl + ' ' + (x.free_tier_reality||"") + (x.sav > 0 ? ' (' + t.savePrefix + ' $' + x.sav + t.perMo + ')' : '') + '</p><p class="desc" style="color:#fca5a5;">' + t.lossLbl + ' ' + loss + '</p>' + (x.has_free_tier && x.monthly_price >= 15 ? '<p class="free-note" style="color:#6ee7b7;">' + t.antiBuy + '</p>' : '') + '</div><div style="text-align:center;"><div style="font-weight:800;margin-bottom:6px;">$' + x.monthly_price + t.perMo + ' • ' + x.sc + '%</div><a class="btn-go" href="' + u + '" target="_blank" rel="noopener noreferrer sponsored">' + t.visit + '</a><label style="display:block;margin-top:6px;font-size:0.75rem;color:#94a3b8;"><input type="checkbox" ' + (compareIds.includes(x.id) ? "checked" : "") + ' onchange="toggleCmp(\'' + x.id + '\')"> ' + t.compare + '</label></div>';
    box.appendChild(r);
  });
}
const p = new URLSearchParams(window.location.search);
if (p.get("q") && document.getElementById("searchInput")) document.getElementById("searchInput").value = p.get("q");
if (p.get("free") === "1" && document.getElementById("freeOnly")) document.getElementById("freeOnly").checked = true;
fetch("./tools.json").then(r => r.json()).then(d => { toolsData = Array.isArray(d) ? d : []; setLang(currentLang); });
