const DEALS = [
  { name: "Skyscanner", type: "flights", reg: "all", score: "97%", desc: { en: "Multi-airline live price matrix with zero booking markup.", es: "Buscador multi-aerolínea sin recargos ocultos.", ar: "محرك بحث شامل للطيران بدون رسوم إضافية." }, url: "https://skyscanner.net" },
  { name: "Booking.com", type: "hotels", reg: "all", score: "96%", desc: { en: "Verified riads, hotels & free-cancellation stays in Morocco & worldwide.", es: "Riads, hoteles y cancelación gratuita en Marruecos y todo el mundo.", ar: "فنادق ورياضات مع إلغاء مجاني في المغرب والعالم." }, url: "https://booking.com" },
  { name: "DiscoverCars", type: "cars", reg: "all", score: "95%", desc: { en: "Compare airport car rentals (CMN, RAK, TNG, NDR & global) with full-coverage options.", es: "Compara alquiler de coche en aeropuertos (Casablanca, Marrakech, Tánger, Nador).", ar: "قارن تأجير السيارات في المطارات المغربية والدولية." }, url: "https://discovercars.com" },
  { name: "Aviasales", type: "flights", reg: "global", score: "94%", desc: { en: "Smart fare-drop alerts for international long-haul and regional flights.", es: "Alertas inteligentes de bajada de precio en vuelos internacionales.", ar: "تنبيهات ذكية لانخفاض أسعار الرحلات الدولية." }, url: "https://aviasales.com" }
];

const T = {
  en: { dir: "ltr", ai: "AI & Software", tr: "Travel", ins: "Insurance", h1: "Smart Travel Comparator", sub: "Compare live flights, hotels, and car rentals across Morocco & global routes with zero hidden fee traps.", lt: "Travel Category", lr: "Region", oa: "All Deals", of: "Flights", oh: "Hotels & Riads", oc: "Car Rental", ra: "Morocco & International", rm: "Morocco Hubs", rg: "Europe & Worldwide", go: "Check Live Rates →", foot: "<strong>Affiliate Disclosure:</strong> OptiMatch compares official travel engines. Outbound bookings may generate an affiliate commission at zero extra cost to you." },
  es: { dir: "ltr", ai: "Software e IA", tr: "Viajes", ins: "Seguros", h1: "Comparador Inteligente de Viajes", sub: "Compara vuelos, hoteles y alquiler de coches en Marruecos y rutas internacionales sin comisiones ocultas.", lt: "Categoría de viaje", lr: "Región", oa: "Todas las ofertas", of: "Vuelos", oh: "Hoteles y Riads", oc: "Alquiler de coches", ra: "Marruecos e Internacional", rm: "Marruecos", rg: "Europa y Mundial", go: "Ver tarifas en vivo →", foot: "<strong>Aviso de Afiliación:</strong> OptiMatch compara motores oficiales de viaje. Algunas reservas pueden generar comisión sin coste extra para ti." },
  ar: { dir: "rtl", ai: "البرمجيات والذكاء الاصطناعي", tr: "السفر", ins: "التأمين", h1: "مقارن السفر الذكي", sub: "قارن الرحلات الجوية والفنادق وتأجير السيارات في المغرب والعالم بدون رسوم مخفية.", lt: "فئة السفر", lr: "المنطقة", oa: "جميع العروض", of: "رحلات طيران", oh: "فنادق ورياضات", oc: "تأجير سيارات", ra: "المغرب والعالم", rm: "المغرب", rg: "أوروبا والعالم", go: "← تحقق من الأسعار المباشرة", foot: "<strong>إفصاح العمولة:</strong> يقارن OptiMatch محركات السفر الرسمية. قد تحقق الحجوزات عمولة دون أي تكلفة إضافية عليك." }
};

let lang = localStorage.getItem("optimatch_lang") || "en";

function setLang(l) {
  lang = T[l] ? l : "en";
  const t = T[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = t.dir;
  localStorage.setItem("optimatch_lang", lang);
  document.querySelectorAll(".lang-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("btn-" + lang).classList.add("active");
  document.getElementById("n-ai").textContent = t.ai;
  document.getElementById("n-tr").textContent = t.tr;
  document.getElementById("n-in").textContent = t.ins;
  document.getElementById("t-h1").textContent = t.h1;
  document.getElementById("t-sub").textContent = t.sub;
  document.getElementById("l-type").textContent = t.lt;
  document.getElementById("l-reg").textContent = t.lr;
  document.getElementById("o-all").textContent = t.oa;
  document.getElementById("o-fl").textContent = t.of;
  document.getElementById("o-ho").textContent = t.oh;
  document.getElementById("o-ca").textContent = t.oc;
  document.getElementById("r-all").textContent = t.ra;
  document.getElementById("r-ma").textContent = t.rm;
  document.getElementById("r-gl").textContent = t.rg;
  document.getElementById("t-foot").innerHTML = t.foot;
  render();
}

function render() {
  const ty = document.getElementById("typeF").value;
  const rg = document.getElementById("regF").value;
  const t = T[lang];
  const box = document.getElementById("list");
  box.innerHTML = "";

  DEALS.filter(d => (ty === "all" || d.type === ty) && (rg === "all" || d.reg === "all" || d.reg === rg)).forEach(d => {
    const c = document.createElement("article");
    c.className = "card";
    const w = document.createElement("div");
    const top = document.createElement("div");
    top.className = "top";
    const h = document.createElement("h3");
    h.textContent = d.name;
    const b = document.createElement("span");
    b.className = "badge";
    b.textContent = "ROI " + d.score;
    top.appendChild(h);
    top.appendChild(b);

    const p = document.createElement("p");
    p.style.color = "#94a3b8";
    p.style.fontSize = "0.88rem";
    p.style.marginTop = "8px";
    p.textContent = d.desc[lang];

    w.appendChild(top);
    w.appendChild(p);

    const a = document.createElement("a");
    a.className = "btn";
    a.href = d.url;
    a.target = "_blank";
    a.rel = "noopener sponsored";
    a.textContent = t.go;

    c.appendChild(w);
    c.appendChild(a);
    box.appendChild(c);
  });
}

setLang(lang);
