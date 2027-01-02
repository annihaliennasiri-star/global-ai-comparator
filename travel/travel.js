const DEALS = [
  { name: "Nador (NDR) ⇄ Málaga (AGP)", type: "flights", reg: "europe", score: "98%", desc: {
    en: "Direct flights (Air Arabia / Ryanair). Audit cabin bag (+25€) vs ferry from Melilla.",
    es: "Vuelos directos (Air Arabia / Ryanair). Audita maleta de cabina (+25€) frente a ferry por Melilla.",
    ar: "رحلات مباشرة (العربية للطيران / رايان إير). قارن رسوم حقيبة اليد (+25€) مع العبارة عبر مليلية."
  }},
  { name: "Nador (NDR) ⇄ Almería (LEI)", type: "flights", reg: "europe", score: "97%", desc: {
    en: "Ferry (Baleària / Armas) & direct connections. Compare port taxes + vehicle boarding fees.",
    es: "Ferry (Baleària / Armas) y conexiones directas. Compara tasas portuarias y embarque de coche.",
    ar: "عبارات (بالياريا / أرماس) ورحلات جوية. قارن ضرائب الميناء ورسوم شحن السيارة."
  }},
  { name: "Nador / Tánger ⇄ Madrid & Barcelona", type: "flights", reg: "europe", score: "97%", desc: {
    en: "Iberia, Vueling, Air Arabia & Ryanair. Book 3 weeks ahead to avoid weekend surge pricing.",
    es: "Iberia, Vueling, Air Arabia y Ryanair. Reserva 3 semanas antes para evitar subidas de fin de semana.",
    ar: "إيبيريا، فيولينغ، العربية للطيران ورايان إير. احجز قبل 3 أسابيع لتفادي ارتفاع أسعار عطلة نهاية الأسبوع."
  }},
  { name: "Tánger (TNG) ⇄ Málaga / Tarifa", type: "flights", reg: "europe", score: "98%", desc: {
    en: "Fast ferry (Tarifa/Algeciras) vs direct flights. Always pay in local currency to avoid FX markup.",
    es: "Fast ferry (Tarifa/Algeciras) frente a vuelo directo. Paga siempre en moneda local sin cambio dinámico.",
    ar: "العبارة السريعة (طريفة/الجزيرة الخضراء) مقابل الطيران المباشر. ادفع بالعملة المحلية لتجنب عمولة الصرف."
  }},
  { name: "Nador / Tánger ⇄ Bruselas & Charleroi (BE)", type: "flights", reg: "europe", score: "96%", desc: {
    en: "Air Arabia, Ryanair & TUI fly. Remember Charleroi airport shuttle bus adds ~18€ per passenger.",
    es: "Air Arabia, Ryanair y TUI fly. Recuerda que el bus desde Charleroi suma ~18€ por pasajero.",
    ar: "العربية للطيران، رايان إير وتوي فلاي. تذكر أن حافلة مطار شارلروا تضيف حوالي 18 يورو للراكب."
  }},
  { name: "Nador / Tánger ⇄ Ámsterdam & Eindhoven (NL)", type: "flights", reg: "europe", score: "97%", desc: {
    en: "Transavia, Air Arabia & RAM. Eindhoven (EIN) fares are often 30–35% cheaper than Schiphol (AMS).",
    es: "Transavia, Air Arabia y RAM. Volar a Eindhoven (EIN) suele costar un 30–35% menos que Schiphol (AMS).",
    ar: "ترانسافيا، العربية للطيران ولارام. أسعار مطار أيندهوفن غالباً أرخص بـ 30% من أمستردام."
  }},
  { name: "Nador / Tánger ⇄ Düsseldorf, Weeze & Frankfurt (DE)", type: "flights", reg: "europe", score: "96%", desc: {
    en: "Ryanair, Corendon & Lufthansa. Verify airport transfer distance from Weeze (NRN) to Düsseldorf.",
    es: "Ryanair, Corendon y Lufthansa. Revisa la distancia de traslado desde Weeze (NRN) hasta Düsseldorf.",
    ar: "رايان إير، كوريندون ولوفتهانزا. تحقق من مسافة النقل من مطار ويزي إلى دوسلدورف."
  }},
  { name: "Rabat / Tánger ⇄ Ginebra & Zúrich (CH)", type: "flights", reg: "europe", score: "96%", desc: {
    en: "easyJet, Swiss & Royal Air Maroc. Check CHF vs EUR card conversion fees before checkout.",
    es: "easyJet, Swiss y Royal Air Maroc. Revisa las comisiones de cambio CHF vs EUR de tu tarjeta antes de pagar.",
    ar: "إيزي جيت، سويس ولارام. تحقق من رسوم تحويل العملة بين الفرنك السويسري واليورو قبل الدفع."
  }},
  { name: "Casablanca (CMN) ⇄ New York / USA & Global", type: "flights", reg: "global", score: "96%", desc: {
    en: "Royal Air Maroc & international hubs. Compare basic light fares vs checked luggage bundles worldwide.",
    es: "Royal Air Maroc y conexiones globales. Compara tarifa básica sin maleta frente a tarifa con equipaje.",
    ar: "الخطوط الملكية المغربية ورحلات عالمية. قارن التذكرة الأساسية مع التذكرة شاملة الحقائب حول العالم."
  }},
  { name: "Booking.com — Riads & Worldwide Hotels", type: "hotels", reg: "all", score: "97%", desc: {
    en: "Verified Moroccan riads & global hotels with free cancellation and zero surprise resort taxes.",
    es: "Riads verificados en Marruecos y hoteles mundiales con cancelación gratuita y sin tasas ocultas.",
    ar: "رياضات مغربية موثوقة وفنادق عالمية مع إلغاء مجاني وبدون ضرائب مفاجئة."
  }},
  { name: "DiscoverCars — Airport Car Rental Audit", type: "cars", reg: "all", score: "96%", desc: {
    en: "Compare car rentals at Nador, Tangier, Málaga, Brussels & worldwide with transparent deposit rules.",
    es: "Compara alquiler de coches en Nador, Tánger, Málaga, Bruselas y todo el mundo con fianzas claras.",
    ar: "قارن كراء السيارات في الناظور، طنجة، مالقة، بروكسل والعالم بشروط تأمين واضحة."
  }}
];

const T = {
  en: { dir: "ltr", ai: "AI & Software", tr: "Travel", ins: "Insurance", h1: "Smart Travel Comparator (Morocco, Europe & Global)", sub: "Compare live flights, ferries, hotels, riads & car rentals with anti-hidden-fee checks.", lt: "Category", lr: "Region", oa: "All Categories", of: "Flights & Ferries", oh: "Hotels & Riads", oc: "Car Rentals", ra: "All Regions", rm: "Europe & Morocco", rg: "USA & Worldwide", btn: "Audit Real Price →", foot: "<strong>Affiliate Disclosure:</strong> OptiMatch provides independent price audits. Outbound links may generate a commission at zero extra cost to you." },
  es: { dir: "ltr", ai: "Software e IA", tr: "Viajes", ins: "Seguros", h1: "Comparador Inteligente de Viajes (Marruecos, Europa y Global)", sub: "Compara vuelos, ferries, hoteles, riads y alquiler de coches sin comisiones ocultas.", lt: "Categoría", lr: "Región", oa: "Todas las categorías", of: "Vuelos y Ferries", oh: "Hoteles y Riads", oc: "Alquiler de Coches", ra: "Todas las regiones", rm: "Marruecos y Europa", rg: "EE. UU. y Mundial", btn: "Auditar precio real →", foot: "<strong>Aviso de Afiliación:</strong> OptiMatch realiza auditorías independientes de precios. Algunos enlaces pueden generar comisión sin coste extra para ti." },
  ar: { dir: "rtl", ai: "البرمجيات والذكاء الاصطناعي", tr: "السفر", ins: "التأمين", h1: "مقارن السفر الذكي (المغرب، أوروبا والعالم)", sub: "قارن الرحلات الجوية، العبارات، الفنادق، الرياضات وكراء السيارات بدون رسوم مخفية.", lt: "الفئة", lr: "المنطقة", oa: "جميع الفئات", of: "رحلات جوية وعبارات", oh: "فنادق ورياضات", oc: "كراء السيارات", ra: "جميع المناطق", rm: "المغرب وأوروبا", rg: "أمريكا والعالم", btn: "افحص السعر الحقيقي ←", foot: "<strong>إفصاح الشراكة:</strong> تقدم OptiMatch تدقيقاً مستقلاً للأسعار. قد تحقق الروابط عمولة دون أي تكلفة إضافية عليك." }
};
let lang = localStorage.getItem("optimatch_lang") || "en";

function setLang(l) {
  lang = T[l] ? l : "en";
  const t = T[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = t.dir;
  localStorage.setItem("optimatch_lang", lang);
  document.querySelectorAll(".lang-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("btn-" + lang)?.classList.add("active");
  const map = { "n-ai": t.ai, "n-tr": t.tr, "n-in": t.ins, "t-h1": t.h1, "t-sub": t.sub, "l-type": t.lt, "l-reg": t.lr, "o-all": t.oa, "o-fl": t.of, "o-ho": t.oh, "o-ca": t.oc, "r-all": t.ra, "r-ma": t.rm, "r-gl": t.rg };
  Object.keys(map).forEach(id => { const el = document.getElementById(id); if (el) el.textContent = map[id]; });
  const ft = document.getElementById("t-foot");
  if (ft) ft.innerHTML = t.foot;
  render();
}

function render() {
  const ty = document.getElementById("typeF")?.value || "all";
  const rg = document.getElementById("regF")?.value || "all";
  const q = (document.getElementById("worldQ")?.value || "").trim().toLowerCase();
  const t = T[lang];
  const box = document.getElementById("list");
  if (!box) return;
  box.innerHTML = "";

  if (q.length >= 2) {
    const live = document.createElement("article");
    live.className = "card";
    live.style.border = "2px solid #10b981";
    const title = lang === "es" ? `🌍 Búsqueda Mundial: "${q}"` : lang === "ar" ? `🌍 بحث عالمي: "${q}"` : `🌍 Worldwide Search: "${q}"`;
    const body = lang === "es" ? "Consulta tarifas en tiempo real para cualquier ruta, hotel o coche del planeta sin comisiones ocultas." : lang === "ar" ? "ابحث عن الأسعار المباشرة لأي وجهة أو فندق أو سيارة في العالم بدون رسوم مخفية." : "Check live rates for any flight route, hotel or car rental worldwide with anti-hidden-fee check.";
    live.innerHTML = `<div class="top"><h3>${title}</h3><span class="badge">LIVE</span></div><p style="color:#94a3b8;font-size:0.88rem;margin-top:8px;">${body}</p><a class="btn" style="margin-top:12px;display:inline-block;background:#059669;" href="#world-search">${t.btn}</a>`;
    box.appendChild(live);
  }

  DEALS.filter(d => (ty === "all" || d.type === ty) && (rg === "all" || d.reg === rg) && (!q || `${d.name} ${d.desc[lang]}`.toLowerCase().includes(q))).forEach(d => {
    const c = document.createElement("article");
    c.className = "card";
    const w = document.createElement("div");
    w.className = "top";
    const h = document.createElement("h3");
    h.textContent = d.name;
    const b = document.createElement("span");
    b.className = "badge";
    b.textContent = "ROI " + d.score;
    w.appendChild(h);
    w.appendChild(b);

    const p = document.createElement("p");
    p.style.color = "#94a3b8";
    p.style.fontSize = "0.88rem";
    p.style.marginTop = "8px";
    p.textContent = d.desc[lang];

    const a = document.createElement("a");
    a.className = "btn";
    a.style.marginTop = "12px";
    a.style.display = "inline-block";
    a.href = "#audit-deal";
    a.textContent = t.btn;

    c.appendChild(w);
    c.appendChild(p);
    c.appendChild(a);
    box.appendChild(c);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setLang(lang);
});
