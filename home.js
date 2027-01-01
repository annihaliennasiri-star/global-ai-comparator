const HOME_UI = {
  en: { dir: "ltr", soft: "Software & AI", trav: "Travel", ins: "Insurance", h1: "The smartest software, travel & insurance comparator", sub: "Find, compare, and choose the highest-ROI option based on your real budget and usage — powered by objective algorithmic scoring.", p1: "⚡ Instant Comparison", p2: "🎯 100% Objective Score", p3: "🌍 EN / ES / AR", ph: "Search Canva, ChatGPT, ElevenLabs, Video...", sbtn: "Search", eng: "OptiMatch Decision Engine", edesc: "Real-time free-tier & ROI auditing", st1: "Audited Tools", st2: "Languages", st3: "Match Speed", c1tag: "Live Now • 12 Tools", c1t: "AI & Software Calculator", c1d: "Filter by monthly budget, skill level, and free-tier limits with side-by-side comparison.", c1b: "Open Comparator →", c2tag: "Next Module • Morocco & Global", c2t: "Smart Travel Comparator", c2d: "Compare flights, hotels, and car rentals with transparent total pricing and zero hidden fees.", c2b: "Coming Soon", c3tag: "Next Module • Morocco & Global", c3t: "Insurance Value Matcher", c3d: "Compare travel, auto, and health policies transparently by real deductibles and coverage.", c3b: "Coming Soon", c4tag: "Free ROI Tool", c4t: "Free-Tier & Savings Finder", c4d: "Discover which AI tools let you work for $0/month before paying for a subscription.", c4b: "Check Free Plans →", foot: "<strong>Affiliate & Transparency Disclosure:</strong> OptiMatch is an independent comparison engine. Some outbound links may generate an affiliate commission at zero extra cost to you." },
  es: { dir: "ltr", soft: "Software e IA", trav: "Viajes", ins: "Seguros", h1: "El comparador de software, viajes y seguros más inteligente", sub: "Encuentra, compara y elige la opción más rentable según tu presupuesto y uso real con puntuación algorítmica objetiva.", p1: "⚡ Comparación al instante", p2: "🎯 Puntuación 100% objetiva", p3: "🌍 EN / ES / AR", ph: "Busca Canva, ChatGPT, ElevenLabs, Vídeo...", sbtn: "Buscar", eng: "Motor de Decisión OptiMatch", edesc: "Auditoría en tiempo real de planes gratis y ROI", st1: "Herramientas", st2: "Idiomas", st3: "Velocidad", c1tag: "Activo • 12 Herramientas", c1t: "Calculadora de IA y Software", c1d: "Filtra por presupuesto mensual, nivel y límites gratuitos con comparación lado a lado.", c1b: "Abrir Comparador →", c2tag: "Siguiente • Marruecos e Internacional", c2t: "Comparador Inteligente de Viajes", c2d: "Compara vuelos, hoteles y alquiler de coches con precios totales transparentes.", c2b: "Próximamente", c3tag: "Siguiente • Marruecos e Internacional", c3t: "Comparador de Seguros", c3d: "Compara pólizas de viaje, coche y salud según franquicias reales y cobertura.", c3b: "Próximamente", c4tag: "Herramienta Gratuita", c4t: "Buscador de Planes Gratis y Ahorro", c4d: "Descubre qué herramientas de IA te permiten trabajar por 0 $/mes antes de pagar.", c4b: "Ver Planes Gratis →", foot: "<strong>Aviso de Transparencia y Afiliación:</strong> OptiMatch es un comparador independiente. Algunos enlaces externos pueden generar comisión sin coste extra para ti." },
  ar: { dir: "rtl", soft: "البرمجيات والذكاء الاصطناعي", trav: "السفر", ins: "التأمين", h1: "أذكى مقارن للبرمجيات والسفر والتأمين", sub: "ابحث وقارن واختر الخيار الأعلى عائداً بناءً على ميزانيتك واستخدامك الفعلي بتقييم خوارزمي موضوعي.", p1: "⚡ مقارنة فورية", p2: "🎯 تقييم موضوعي 100%", p3: "🌍 إنجليزي / إسباني / عربي", ph: "ابحث عن Canva أو ChatGPT أو ElevenLabs...", sbtn: "بحث", eng: "محرك القرار OptiMatch", edesc: "تدقيق فوري للخطط المجانية والعائد", st1: "أداة مدققة", st2: "لغات", st3: "سرعة المطابقة", c1tag: "متاح الآن • 12 أداة", c1t: "حاسبة الذكاء الاصطناعي والبرمجيات", c1d: "صفِّ حسب الميزانية الشهرية وحدود الاستخدام المجاني مع مقارنة جنباً إلى جنب.", c1b: "افتح المقارن ←", c2tag: "قريباً • المغرب والعالم", c2t: "مقارن السفر الذكي", c2d: "قارن الرحلات الجوية والفنادق وتأجير السيارات بشفافية تامة.", c2b: "قريباً", c3tag: "قريباً • المغرب والعالم", c3t: "مقارن التأمين الشامل", c3d: "قارن وثائق تأمين السفر والسيارات والصحة حسب التحمل الفعلي والتغطية.", c3b: "قريباً", c4tag: "أداة مجانية", c4t: "مكتشف الخطط المجانية والتوفير", c4d: "اكتشف أدوات الذكاء الاصطناعي التي تتيح لك العمل مجاناً قبل الاشتراك.", c4b: "استكشف الخطط المجانية ←", foot: "<strong>إفصاح الشفافية والعمولة:</strong> OptiMatch محرك مقارنة مستقل. قد تحقق بعض الروابط عمولة دون أي تكلفة إضافية عليك." }
};

function setLang(lang) {
  const l = HOME_UI[lang] ? lang : "en";
  const t = HOME_UI[l];
  document.documentElement.lang = l;
  document.documentElement.dir = t.dir;
  localStorage.setItem("optimatch_lang", l);
  document.querySelectorAll(".lang-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("btn-" + l).classList.add("active");
  document.getElementById("n-soft").textContent = t.soft;
  document.getElementById("n-trav").textContent = t.trav;
  document.getElementById("n-ins").textContent = t.ins;
  document.getElementById("t-h1").textContent = t.h1;
  document.getElementById("t-sub").textContent = t.sub;
  document.getElementById("t-p1").textContent = t.p1;
  document.getElementById("t-p2").textContent = t.p2;
  document.getElementById("t-p3").textContent = t.p3;
  document.getElementById("heroSearch").placeholder = t.ph;
  document.getElementById("t-sbtn").textContent = t.sbtn;
  document.getElementById("t-engine").textContent = t.eng;
  document.getElementById("t-edesc").textContent = t.edesc;
  document.getElementById("t-st1").textContent = t.st1;
  document.getElementById("t-st2").textContent = t.st2;
  document.getElementById("t-st3").textContent = t.st3;
  document.getElementById("c1-tag").textContent = t.c1tag;
  document.getElementById("c1-t").textContent = t.c1t;
  document.getElementById("c1-d").textContent = t.c1d;
  document.getElementById("c1-b").textContent = t.c1b;
  document.getElementById("c2-tag").textContent = t.c2tag;
  document.getElementById("c2-t").textContent = t.c2t;
  document.getElementById("c2-d").textContent = t.c2d;
  document.getElementById("c2-b").textContent = t.c2b;
  document.getElementById("c3-tag").textContent = t.c3tag;
  document.getElementById("c3-t").textContent = t.c3t;
  document.getElementById("c3-d").textContent = t.c3d;
  document.getElementById("c3-b").textContent = t.c3b;
  document.getElementById("c4-tag").textContent = t.c4tag;
  document.getElementById("c4-t").textContent = t.c4t;
  document.getElementById("c4-d").textContent = t.c4d;
  document.getElementById("c4-b").textContent = t.c4b;
  document.getElementById("t-foot").innerHTML = t.foot;
}

function goSearch(e) {
  e.preventDefault();
  const q = document.getElementById("heroSearch").value.trim();
  window.location.href = q ? "/software-ai/?q=" + encodeURIComponent(q) : "/software-ai/";
}

setLang(localStorage.getItem("optimatch_lang") || "en");
