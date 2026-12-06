// =========================================================================
// 1. CONSTANTS, MARATHI DICTIONARIES & CITY DATABASE (script.js)
// =========================================================================
const CITIES = {
  Satara: { name: "सातारा, महाराष्ट्र, भारत", lat: 17.6859, lon: 73.9933 },
  Pune: { name: "पुणे, महाराष्ट्र, भारत", lat: 18.5204, lon: 73.8567 },
  Mumbai: { name: "मुंबई, महाराष्ट्र, भारत", lat: 19.0760, lon: 72.8777 },
  Kolhapur: { name: "कोल्हापूर, महाराष्ट्र, भारत", lat: 16.7050, lon: 74.2433 },
  Nashik: { name: "नाशिक, महाराष्ट्र, भारत", lat: 19.9975, lon: 73.7898 },
  Nagpur: { name: "नागपूर, महाराष्ट्र, भारत", lat: 21.1458, lon: 79.0882 },
  Sangli: { name: "सांगली, महाराष्ट्र, भारत", lat: 16.8524, lon: 74.5815 },
  Solapur: { name: "सोलापूर, महाराष्ट्र, भारत", lat: 17.6599, lon: 75.9064 },
  Aurangabad: { name: "छत्रपती संभाजीनगर, महाराष्ट्र, भारत", lat: 19.8762, lon: 75.3433 }
};

const RASHIS = [
  { id: 1, mr: "मेष", en: "Aries", lord: "मंगळ", tatva: "अग्नी", varna: "क्षत्रिय", vashya: "चतुष्पाद" },
  { id: 2, mr: "वृषभ", en: "Taurus", lord: "शुक्र", tatva: "पृथ्वी", varna: "वैश्य", vashya: "चतुष्पाद" },
  { id: 3, mr: "मिथुन", en: "Gemini", lord: "बुध", tatva: "वायू", varna: "शूद्र", vashya: "नर (द्विपद)" },
  { id: 4, mr: "कर्क", en: "Cancer", lord: "चंद्र", tatva: "जल", varna: "ब्राह्मण", vashya: "जलचर" },
  { id: 5, mr: "सिंह", en: "Leo", lord: "सूर्य", tatva: "अग्नी", varna: "क्षत्रिय", vashya: "वनचर" },
  { id: 6, mr: "कन्या", en: "Virgo", lord: "बुध", tatva: "पृथ्वी", varna: "वैश्य", vashya: "नर (द्विपद)" },
  { id: 7, mr: "तूळ", en: "Libra", lord: "शुक्र", tatva: "वायू", varna: "शूद्र", vashya: "नर (द्विपद)" },
  { id: 8, mr: "वृश्चिक", en: "Scorpio", lord: "मंगळ", tatva: "जल", varna: "ब्राह्मण", vashya: "कीटक" },
  { id: 9, mr: "धनु", en: "Sagittarius", lord: "गुरू", tatva: "अग्नी", varna: "क्षत्रिय", vashya: "नर / चतुष्पाद" },
  { id: 10, mr: "मकर", en: "Capricorn", lord: "शनि", tatva: "पृथ्वी", varna: "वैश्य", vashya: "जलचर" },
  { id: 11, mr: "कुंभ", en: "Aquarius", lord: "शनि", tatva: "वायू", varna: "शूद्र", vashya: "नर (द्विपद)" },
  { id: 12, mr: "मीन", en: "Pisces", lord: "गुरू", tatva: "जल", varna: "ब्राह्मण", vashya: "जलचर" }
];

const NAKSHATRAS = [
  { name: "अश्विनी", lord: "केतू", gan: "देव", nadi: "आद्य", yoni: "अश्व", yoniIdx: 0, syllables: ["चु", "चे", "चो", "ला"] },
  { name: "भरणी", lord: "शुक्र", gan: "मनुष्य", nadi: "मध्य", yoni: "गज", yoniIdx: 1, syllables: ["ली", "लू", "ले", "लो"] },
  { name: "कृत्तिका", lord: "सूर्य", gan: "राक्षस", nadi: "अंत्य", yoni: "मेष", yoniIdx: 2, syllables: ["अ", "ई", "उ", "ए"] },
  { name: "रोहिणी", lord: "चंद्र", gan: "मनुष्य", nadi: "अंत्य", yoni: "सर्प", yoniIdx: 3, syllables: ["ओ", "वा", "वी", "वू"] },
  { name: "मृगशीर्ष", lord: "मंगळ", gan: "देव", nadi: "मध्य", yoni: "सर्प", yoniIdx: 3, syllables: ["वे", "वो", "का", "की"] },
  { name: "आर्द्रा", lord: "राहू", gan: "मनुष्य", nadi: "आद्य", yoni: "श्वान", yoniIdx: 4, syllables: ["कु", "घ", "ङ", "छ"] },
  { name: "पुनर्वसू", lord: "गुरू", gan: "देव", nadi: "आद्य", yoni: "मार्जार", yoniIdx: 5, syllables: ["के", "को", "हा", "ही"] },
  { name: "पुष्य", lord: "शनि", gan: "देव", nadi: "मध्य", yoni: "मेष", yoniIdx: 2, syllables: ["हू", "हे", "हो", "डा"] },
  { name: "आश्लेषा", lord: "बुध", gan: "राक्षस", nadi: "अंत्य", yoni: "मार्जार", yoniIdx: 5, syllables: ["डी", "डू", "डे", "डो"] },
  { name: "मघा", lord: "केतू", gan: "राक्षस", nadi: "अंत्य", yoni: "मूषक", yoniIdx: 6, syllables: ["मा", "मी", "मू", "मे"] },
  { name: "पूर्वा फाल्गुनी", lord: "शुक्र", gan: "मनुष्य", nadi: "मध्य", yoni: "मूषक", yoniIdx: 6, syllables: ["मो", "टा", "टी", "टू"] },
  { name: "उत्तरा फाल्गुनी", lord: "सूर्य", gan: "मनुष्य", nadi: "आद्य", yoni: "गो", yoniIdx: 7, syllables: ["टे", "टो", "पा", "पी"] },
  { name: "हस्त", lord: "चंद्र", gan: "देव", nadi: "आद्य", yoni: "महिष", yoniIdx: 8, syllables: ["पू", "ष", "ण", "ठ"] },
  { name: "चित्रा", lord: "मंगळ", gan: "राक्षस", nadi: "मध्य", yoni: "व्याघ्र", yoniIdx: 9, syllables: ["पे", "पो", "रा", "री"] },
  { name: "स्वाती", lord: "राहू", gan: "देव", nadi: "अंत्य", yoni: "महिष", yoniIdx: 8, syllables: ["रू", "रे", "रो", "ता"] },
  { name: "विशाखा", lord: "गुरू", gan: "राक्षस", nadi: "अंत्य", yoni: "व्याघ्र", yoniIdx: 9, syllables: ["ती", "तू", "ते", "तो"] },
  { name: "अनुराधा", lord: "शनि", gan: "देव", nadi: "मध्य", yoni: "मृग", yoniIdx: 10, syllables: ["ना", "नी", "नू", "ने"] },
  { name: "ज्येष्ठा", lord: "बुध", gan: "राक्षस", nadi: "आद्य", yoni: "मृग", yoniIdx: 10, syllables: ["नो", "या", "यी", "यू"] },
  { name: "मूळ", lord: "केतू", gan: "राक्षस", nadi: "आद्य", yoni: "श्वान", yoniIdx: 4, syllables: ["ये", "यो", "भा", "भी"] },
  { name: "पूर्वाषाढा", lord: "शुक्र", gan: "मनुष्य", nadi: "मध्य", yoni: "वानर", yoniIdx: 11, syllables: ["भू", "धा", "फा", "ढा"] },
  { name: "उत्तराषाढा", lord: "सूर्य", gan: "मनुष्य", nadi: "अंत्य", yoni: "नकुल", yoniIdx: 12, syllables: ["भे", "भो", "जा", "जी"] },
  { name: "श्रवण", lord: "चंद्र", gan: "देव", nadi: "अंत्य", yoni: "वानर", yoniIdx: 11, syllables: ["खी", "खू", "खे", "खो"] },
  { name: "धनिष्ठा", lord: "मंगळ", gan: "राक्षस", nadi: "मध्य", yoni: "सिंह", yoniIdx: 13, syllables: ["गा", "गी", "गू", "गे"] },
  { name: "शततारका", lord: "राहू", gan: "राक्षस", nadi: "आद्य", yoni: "अश्व", yoniIdx: 0, syllables: ["गो", "सा", "सी", "सू"] },
  { name: "पूर्वा भाद्रपदा", lord: "गुरू", gan: "मनुष्य", nadi: "आद्य", yoni: "सिंह", yoniIdx: 13, syllables: ["से", "सो", "दा", "दी"] },
  { name: "उत्तरा भाद्रपदा", lord: "शनि", gan: "मनुष्य", nadi: "मध्य", yoni: "गो", yoniIdx: 7, syllables: ["दू", "थ", "झ", "ञ"] },
  { name: "रेवती", lord: "बुध", gan: "देव", nadi: "अंत्य", yoni: "गज", yoniIdx: 1, syllables: ["दे", "दो", "चा", "ची"] }
];

const TITHI_NAMES = [
  "प्रतिपदा", "द्वितीया", "तृतीया", "चतुर्थी", "पंचमी", "षष्ठी", "सप्तमी", "अष्टमी", "नवमी", "दशमी",
  "एकादशी", "द्वादशी", "त्रयोदशी", "चतुर्दशी", "पौर्णिमा",
  "प्रतिपदा", "द्वितीया", "तृतीया", "चतुर्थी", "पंचमी", "षष्ठी", "सप्तमी", "अष्टमी", "नवमी", "दशमी",
  "एकादशी", "द्वादशी", "त्रयोदशी", "चतुर्दशी", "अमावास्या"
];

const YOGA_NAMES = [
  "विष्कंभ", "प्रीती", "आयुष्मान", "सौभाग्य", "शोभन", "अतिगंड", "सुकर्मा", "धृती", "शूल",
  "गंड", "वृद्धी", "ध्रुव", "व्याघात", "हर्षण", "वज्र", "सिद्धी", "व्यतीपात", "वरीयान",
  "परिघ", "शिव", "सिद्ध", "साध्य", "शुभ", "शुक्ल", "ब्रह्म", "इंद्र", "वैधृती"
];

const KARANA_NAMES = [
  "किंस्तुघ्न", "बव", "बालव", "कौलव", "तैतिल", "गर", "वणिज", "विष्टी (भद्रा)",
  "शकुनी", "चतुष्पाद", "नाग"
];

const VARA_NAMES = ["रविवार", "सोमवार", "मंगळवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"];

const VIMSHOTTARI_ORDER = [
  { key: "केतू", years: 7 },
  { key: "शुक्र", years: 20 },
  { key: "सूर्य", years: 6 },
  { key: "चंद्र", years: 10 },
  { key: "मंगळ", years: 7 },
  { key: "राहू", years: 18 },
  { key: "गुरू", years: 16 },
  { key: "शनि", years: 19 },
  { key: "बुध", years: 17 }
];

const YOGINI_ORDER = [
  { name: "मंगला", lord: "चंद्र", years: 1, nature: "अत्यंत शुभ • यश व प्रसन्नता" },
  { name: "पिंगला", lord: "सूर्य", years: 2, nature: "मध्यम • अधिकार व प्रवास" },
  { name: "धान्या", lord: "गुरू", years: 3, nature: "अत्यंत शुभ • धनलाभ व भाग्यवृद्धी" },
  { name: "भ्रामरी", lord: "मंगळ", years: 4, nature: "मिश्र • प्रवास व धावपळ" },
  { name: "भद्रिका", lord: "बुध", years: 5, nature: "शुभ • विद्या, व्यापार व सन्मान" },
  { name: "उल्का", lord: "शनि", years: 6, nature: "संघर्षमय • संयम व कष्ट आवश्यक" },
  { name: "सिद्धा", lord: "शुक्र", years: 7, nature: "अत्यंत शुभ • सर्वकार्य सिद्धी व ऐश्वर्य" },
  { name: "संकटा", lord: "राहू", years: 8, nature: "आव्हानात्मक • सावधगिरी व उपासना" }
];

const PLANET_DIGNITY = {
  "सूर्य": { exalt: 1, debil: 7, own: [5], friends: [2, 3, 9], enemies: [6, 7] },
  "चंद्र": { exalt: 2, debil: 8, own: [4], friends: [1, 4], enemies: [] },
  "मंगळ": { exalt: 10, debil: 4, own: [1, 8], friends: [5, 9, 12], enemies: [3, 6] },
  "बुध": { exalt: 6, debil: 12, own: [3, 6], friends: [2, 5, 7], enemies: [4] },
  "गुरू": { exalt: 4, debil: 10, own: [9, 12], friends: [1, 5, 8], enemies: [2, 3, 6, 7] },
  "शुक्र": { exalt: 12, debil: 6, own: [2, 7], friends: [3, 6, 10, 11], enemies: [4, 5] },
  "शनि": { exalt: 7, debil: 1, own: [10, 11], friends: [2, 3, 6, 7], enemies: [1, 4, 5, 8] },
  "राहू": { exalt: 2, debil: 8, own: [11], friends: [3, 6, 7, 10], enemies: [4, 5] },
  "केतू": { exalt: 8, debil: 2, own: [8], friends: [1, 9, 12], enemies: [3, 4, 5] }
};

const MONTHS_MR = [
  "जानेवारी", "फेब्रुवारी", "मार्च", "एप्रिल", "मे", "जून",
  "जुलै", "ऑगस्ट", "सप्टेंबर", "ऑक्टोबर", "नोव्हेंबर", "डिसेंबर"
];

let currentChartStyle = "north";
let currentKundaliData = null;
let currentRashiBasis = "moon";
let currentHoroscopePeriod = "daily";
let currentFontScale = 16;

// =========================================================================
// 2. VIEWING CONTROLS, MODAL & KEYBOARD NAVIGATION
// =========================================================================
function setReadingTheme(theme) {
  document.body.classList.remove("theme-light", "theme-dark");
  if (theme === "light") document.body.classList.add("theme-light");
  if (theme === "dark") document.body.classList.add("theme-dark");

  ["sepia", "light", "dark"].forEach(t => {
    const btn = document.getElementById(`theme-${t}`);
    if (!btn) return;
    if (t === theme) {
      btn.className = "px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-200 text-amber-950 cursor-pointer";
    } else {
      btn.className = "px-2.5 py-1 rounded-lg text-xs font-bold text-amber-100 hover:text-white cursor-pointer";
    }
  });
  try { localStorage.setItem("vedic_theme", theme); } catch (e) {}
}

function adjustFontSize(delta) {
  if (delta === 0) currentFontScale = 16;
  else currentFontScale = Math.min(20, Math.max(13, currentFontScale + delta));
  document.documentElement.style.setProperty("--base-font-size", currentFontScale + "px");
  showToast(`अक्षर आकार: ${currentFontScale}px`);
}

function openChartModal(title, containerId) {
  const src = document.getElementById(containerId);
  if (!src) return;
  document.getElementById("modalChartTitle").textContent = title;
  document.getElementById("modalChartBody").innerHTML = src.innerHTML;
  const svg = document.querySelector("#modalChartBody svg");
  if (svg) svg.style.maxWidth = "460px";
  document.getElementById("chartZoomModal").classList.remove("hidden");
}

function closeChartModal() {
  document.getElementById("chartZoomModal").classList.add("hidden");
}

window.addEventListener("scroll", () => {
  const btn = document.getElementById("scrollTopBtn");
  if (!btn) return;
  btn.style.display = window.scrollY > 360 ? "flex" : "none";
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeChartModal();
  if (e.altKey && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
    const tabs = ["tab1", "tab2", "tab3", "tab4", "tab5", "tab6", "tab7", "tab8"];
    const active = tabs.findIndex(t => !document.getElementById(t).classList.contains("hidden"));
    if (active !== -1) {
      const next = e.key === "ArrowRight" ? (active + 1) % tabs.length : (active - 1 + tabs.length) % tabs.length;
      switchTab(tabs[next]);
    }
  }
});

function showToast(msg) {
  const box = document.getElementById("toastBox");
  box.textContent = msg;
  box.classList.remove("hidden");
  clearTimeout(box._timer);
  box._timer = setTimeout(() => box.classList.add("hidden"), 3200);
}

// =========================================================================
// 3. ASTRONOMICAL & VEDIC CALCULATION ENGINE
// =========================================================================
function norm360(deg) {
  let d = deg % 360;
  return d < 0 ? d + 360 : d;
}

function deg2rad(d) { return (d * Math.PI) / 180; }
function rad2deg(r) { return (r * 180) / Math.PI; }

function formatDMS(degInSign) {
  const d = Math.floor(degInSign);
  const mFloat = (degInSign - d) * 60;
  const m = Math.floor(mFloat);
  const s = Math.round((mFloat - m) * 60);
  return `${String(d).padStart(2, "0")}° ${String(m).padStart(2, "0")}' ${String(s).padStart(2, "0")}"`;
}

function formatDateMr(ts) {
  const dt = new Date(ts);
  return `${String(dt.getDate()).padStart(2, "0")} ${MONTHS_MR[dt.getMonth()]} ${dt.getFullYear()}`;
}

function getJulianDay(year, month, day, hour24, minute) {
  const utHour = hour24 + minute / 60.0 - 5.5;
  let y = year;
  let m = month;
  const d = day + utHour / 24.0;
  if (m <= 2) { y -= 1; m += 12; }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
}

function getLahiriAyanamsa(jd) {
  const T = (jd - 2451545.0) / 36525.0;
  return norm360(23.853056 + 1.3969713 * T);
}

function solveKepler(Mdeg, e) {
  const M = deg2rad(norm360(Mdeg));
  let E = M + e * Math.sin(M) * (1.0 + e * Math.cos(M));
  for (let i = 0; i < 6; i++) {
    const dE = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    E -= dE;
  }
  return E;
}

function getTropicalPlanetLongitudes(jd) {
  const d = jd - 2451543.5;
  const ecl = deg2rad(23.4393 - 3.563e-7 * d);

  const wSun = norm360(282.9404 + 4.70935e-5 * d);
  const eSun = 0.016709 - 1.151e-9 * d;
  const MSun = norm360(356.0470 + 0.9856002585 * d);
  const ESun = solveKepler(MSun, eSun);
  const xvSun = Math.cos(ESun) - eSun;
  const yvSun = Math.sqrt(1 - eSun * eSun) * Math.sin(ESun);
  const vSun = rad2deg(Math.atan2(yvSun, xvSun));
  const rSun = Math.sqrt(xvSun * xvSun + yvSun * yvSun);
  const lonSun = norm360(vSun + wSun);
  const xs = rSun * Math.cos(deg2rad(lonSun));
  const ys = rSun * Math.sin(deg2rad(lonSun));

  const NMoon = norm360(125.1228 - 0.0529538083 * d);
  const iMoon = 5.1454;
  const wMoon = norm360(318.0634 + 0.1643573223 * d);
  const aMoon = 60.2666;
  const eMoon = 0.054900;
  const MMoon = norm360(115.3654 + 13.0649929509 * d);
  const EMoon = solveKepler(MMoon, eMoon);
  const xvMoon = aMoon * (Math.cos(EMoon) - eMoon);
  const yvMoon = aMoon * Math.sqrt(1 - eMoon * eMoon) * Math.sin(EMoon);
  const vMoon = rad2deg(Math.atan2(yvMoon, xvMoon));
  const rMoon = Math.sqrt(xvMoon * xvMoon + yvMoon * yvMoon);
  const uMoon = deg2rad(vMoon + wMoon);
  const nRad = deg2rad(NMoon);
  const iRad = deg2rad(iMoon);
  const xhMoon = rMoon * (Math.cos(nRad) * Math.cos(uMoon) - Math.sin(nRad) * Math.sin(uMoon) * Math.cos(iRad));
  const yhMoon = rMoon * (Math.sin(nRad) * Math.cos(uMoon) + Math.cos(nRad) * Math.sin(uMoon) * Math.cos(iRad));
  let lonMoon = norm360(rad2deg(Math.atan2(yhMoon, xhMoon)));
  const D = norm360(lonMoon - lonSun);
  const F = norm360(lonMoon - NMoon);
  lonMoon += -1.274 * Math.sin(deg2rad(MMoon - 2 * D))
             + 0.658 * Math.sin(deg2rad(2 * D))
             - 0.186 * Math.sin(deg2rad(MSun))
             - 0.059 * Math.sin(deg2rad(2 * MMoon - 2 * D))
             - 0.057 * Math.sin(deg2rad(MMoon - 2 * D + MSun))
             + 0.053 * Math.sin(deg2rad(MMoon + 2 * D))
             + 0.046 * Math.sin(deg2rad(2 * D - MSun))
             + 0.041 * Math.sin(deg2rad(MMoon - MSun))
             - 0.035 * Math.sin(deg2rad(D))
             - 0.031 * Math.sin(deg2rad(MMoon + MSun))
             - 0.015 * Math.sin(deg2rad(2 * F - 2 * D));
  lonMoon = norm360(lonMoon);

  const elements = {
    "बुध": { N: 48.3313 + 3.24587e-5 * d, i: 7.0047 + 5.00e-8 * d, w: 29.1241 + 1.01444e-5 * d, a: 0.387098, e: 0.205635 + 5.59e-10 * d, M: 168.6562 + 4.0923344368 * d },
    "शुक्र": { N: 76.6799 + 2.46590e-5 * d, i: 3.3946 + 2.75e-8 * d, w: 54.8910 + 1.38374e-5 * d, a: 0.723330, e: 0.006773 - 1.302e-9 * d, M: 48.0052 + 1.6021302244 * d },
    "मंगळ": { N: 49.5574 + 2.11081e-5 * d, i: 1.8497 - 1.78e-8 * d, w: 286.5016 + 2.92961e-5 * d, a: 1.523688, e: 0.093405 + 2.516e-9 * d, M: 18.6021 + 0.5240207766 * d },
    "गुरू": { N: 100.4542 + 2.76854e-5 * d, i: 1.3030 - 1.557e-7 * d, w: 273.8777 + 1.64505e-5 * d, a: 5.20256, e: 0.048498 + 4.469e-9 * d, M: 19.8950 + 0.0830853001 * d },
    "शनि": { N: 113.6634 + 2.38980e-5 * d, i: 2.4886 - 1.081e-7 * d, w: 339.3939 + 2.97661e-5 * d, a: 9.55475, e: 0.055546 - 9.499e-9 * d, M: 316.9670 + 0.0334442282 * d }
  };

  function calcHelioGeo(el) {
    const E = solveKepler(el.M, el.e);
    const xv = el.a * (Math.cos(E) - el.e);
    const yv = el.a * Math.sqrt(1 - el.e * el.e) * Math.sin(E);
    const v = rad2deg(Math.atan2(yv, xv));
    const r = Math.sqrt(xv * xv + yv * yv);
    const u = deg2rad(v + el.w);
    const Nr = deg2rad(el.N);
    const ir = deg2rad(el.i);
    const xh = r * (Math.cos(Nr) * Math.cos(u) - Math.sin(Nr) * Math.sin(u) * Math.cos(ir));
    const yh = r * (Math.sin(Nr) * Math.cos(u) + Math.cos(Nr) * Math.sin(u) * Math.cos(ir));
    const xg = xh + xs;
    const yg = yh + ys;
    return norm360(rad2deg(Math.atan2(yg, xg)));
  }

  let lonJup = calcHelioGeo(elements["गुरू"]);
  let lonSat = calcHelioGeo(elements["शनि"]);
  const MJ = deg2rad(norm360(elements["गुरू"].M));
  const MS = deg2rad(norm360(elements["शनि"].M));
  lonJup = norm360(lonJup - 0.332 * Math.sin(2 * MJ - 5 * MS - deg2rad(67.6)) - 0.056 * Math.sin(2 * MJ - 2 * MS + deg2rad(21)));
  lonSat = norm360(lonSat + 0.812 * Math.sin(2 * MJ - 5 * MS - deg2rad(67.6)) - 0.229 * Math.cos(2 * MJ - 4 * MS - deg2rad(2)));

  return {
    "सूर्य": lonSun,
    "चंद्र": lonMoon,
    "बुध": calcHelioGeo(elements["बुध"]),
    "शुक्र": calcHelioGeo(elements["शुक्र"]),
    "मंगळ": calcHelioGeo(elements["मंगळ"]),
    "गुरू": lonJup,
    "शनि": lonSat,
    "राहू": NMoon,
    "केतू": norm360(NMoon + 180)
  };
}

function getSiderealAscendant(jd, latDeg, lonDeg, ayanamsa) {
  const T = (jd - 2451545.0) / 36525.0;
  const gmst = norm360(280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T);
  const lst = deg2rad(norm360(gmst + lonDeg));
  const eps = deg2rad(23.4392911 - 0.0130042 * T);
  const phi = deg2rad(latDeg);
  const y = -Math.cos(lst);
  const x = Math.sin(eps) * Math.tan(phi) + Math.cos(eps) * Math.sin(lst);
  const tropAsc = norm360(rad2deg(Math.atan2(y, x)));
  return norm360(tropAsc - ayanamsa);
}

function computeSunriseSunset(year, month, day, lat, lon) {
  const start = new Date(year, 0, 0);
  const diff = new Date(year, month - 1, day) - start;
  const doy = Math.floor(diff / (1000 * 60 * 60 * 24));
  const B = deg2rad((360 / 365) * (doy - 81));
  const eot = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
  const decl = deg2rad(23.45 * Math.sin(deg2rad((360 / 365) * (doy - 81))));
  const latR = deg2rad(lat);
  const cosH = (Math.cos(deg2rad(90.833)) - Math.sin(latR) * Math.sin(decl)) / (Math.cos(latR) * Math.cos(decl));
  const Hdeg = rad2deg(Math.acos(Math.max(-1, Math.min(1, cosH))));
  const solarNoonMin = 720 - 4 * lon - eot + 330;
  const riseMin = solarNoonMin - Hdeg * 4;
  const setMin = solarNoonMin + Hdeg * 4;

  function fmt(mins) {
    const h = Math.floor(mins / 60) % 24;
    const m = Math.floor(mins % 60);
    const s = Math.round((mins - Math.floor(mins)) * 60);
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }
  return { sunrise: fmt(riseMin), sunset: fmt(setMin) };
}

function getNavamsaRashi(siderealDeg) {
  const navIndex = Math.floor(siderealDeg / (360 / 108));
  return (navIndex % 12) + 1;
}

function getHoraRashi(siderealDeg) {
  const rashi = Math.floor(siderealDeg / 30) + 1;
  const deg = siderealDeg % 30;
  return (rashi % 2 === 1) ? (deg < 15 ? 5 : 4) : (deg < 15 ? 4 : 5);
}

function getDrekkanaRashi(siderealDeg) {
  const rashi = Math.floor(siderealDeg / 30) + 1;
  const part = Math.floor((siderealDeg % 30) / 10);
  return ((rashi - 1 + part * 4) % 12) + 1;
}

function getDasamsaRashi(siderealDeg) {
  const rashi = Math.floor(siderealDeg / 30) + 1;
  const part = Math.floor((siderealDeg % 30) / 3);
  const startRashi = (rashi % 2 === 1) ? rashi : ((rashi + 8 - 1) % 12) + 1;
  return ((startRashi - 1 + part) % 12) + 1;
}

function getPlanetaryAvastha(rashiNum, degInSign) {
  const isOdd = rashiNum % 2 === 1;
  const idx = Math.floor(degInSign / 6);
  const oddNames = ["बाल अवस्था (२५%)", "कुमार अवस्था (५०%)", "युवा अवस्था (१००%)", "वृद्ध अवस्था (१०%)", "मृत अवस्था (०%)"];
  const evenNames = ["मृत अवस्था (०%)", "वृद्ध अवस्था (१०%)", "युवा अवस्था (१००%)", "कुमार अवस्था (५०%)", "बाल अवस्था (२५%)"];
  return isOdd ? oddNames[idx] : evenNames[idx];
}

function getPlanetaryDignity(planetName, rashiNum) {
  const d = PLANET_DIGNITY[planetName];
  if (!d) return "सम";
  if (d.exalt === rashiNum) return "<span class='text-emerald-700 font-extrabold'>उच्च (Exalted)</span>";
  if (d.debil === rashiNum) return "<span class='text-red-700 font-extrabold'>नीच (Debilitated)</span>";
  if (d.own.includes(rashiNum)) return "<span class='text-blue-700 font-bold'>स्वगृही (Own)</span>";
  if (d.friends.includes(rashiNum)) return "<span class='text-teal-700 font-semibold'>मित्र राशी</span>";
  if (d.enemies.includes(rashiNum)) return "<span class='text-amber-800 font-semibold'>शत्रू राशी</span>";
  return "सम राशी";
}

function computePersonChart(name, gender, dobStr, hour12, minute, ampm, placeName, lat, lon) {
  const [year, month, day] = dobStr.split("-").map(Number);
  let hour24 = hour12 % 12;
  if (ampm === "PM") hour24 += 12;

  const jd = getJulianDay(year, month, day, hour24, minute);
  const ayanamsa = getLahiriAyanamsa(jd);
  const tropNow = getTropicalPlanetLongitudes(jd);
  const tropNext = getTropicalPlanetLongitudes(jd + 1);
  const ascSidereal = getSiderealAscendant(jd, lat, lon, ayanamsa);

  const lagnaRashiNum = Math.floor(ascSidereal / 30) + 1;
  const lagnaDegInSign = ascSidereal % 30;
  const lagnaNavRashi = getNavamsaRashi(ascSidereal);

  const planetMeta = [
    { name: "सूर्य", short: "सू", color: "#d97706" },
    { name: "चंद्र", short: "चं", color: "#1d4ed8" },
    { name: "मंगळ", short: "मं", color: "#dc2626" },
    { name: "बुध", short: "बु", color: "#15803d" },
    { name: "गुरू", short: "गु", color: "#a16207" },
    { name: "शुक्र", short: "शु", color: "#be185d" },
    { name: "शनि", short: "श", color: "#334155" },
    { name: "राहू", short: "रा", color: "#4b5563" },
    { name: "केतू", short: "के", color: "#9a3412" }
  ];

  const planets = planetMeta.map(pm => {
    const sidDeg = norm360(tropNow[pm.name] - ayanamsa);
    let diff = tropNext[pm.name] - tropNow[pm.name];
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    const isRetro = (pm.name === "राहू" || pm.name === "केतू") ? true : diff < 0;

    const rashiNum = Math.floor(sidDeg / 30) + 1;
    const degInSign = sidDeg % 30;
    const nakSpan = 360 / 27;
    const nakIdx = Math.floor(sidDeg / nakSpan);
    const degInNak = sidDeg % nakSpan;
    const charan = Math.floor(degInNak / (nakSpan / 4)) + 1;

    const lagnaHouse = ((rashiNum - lagnaRashiNum + 12) % 12) + 1;
    const relFromAsc = norm360(sidDeg - ascSidereal);
    const chalitHouse = (Math.floor(norm360(relFromAsc + 15) / 30) % 12) + 1;

    return {
      name: pm.name,
      short: pm.short,
      color: pm.color,
      sidDeg,
      degInSign,
      rashiNum,
      rashi: RASHIS[rashiNum - 1],
      nakIdx,
      nakshatra: NAKSHATRAS[nakIdx],
      charan,
      isRetro,
      lagnaHouse,
      chalitHouse,
      navRashi: getNavamsaRashi(sidDeg),
      horaRashi: getHoraRashi(sidDeg),
      drekRashi: getDrekkanaRashi(sidDeg),
      dasamRashi: getDasamsaRashi(sidDeg),
      avastha: getPlanetaryAvastha(rashiNum, degInSign),
      dignity: getPlanetaryDignity(pm.name, rashiNum)
    };
  });

  const sunObj = planets.find(p => p.name === "सूर्य");
  const moonObj = planets.find(p => p.name === "चंद्र");
  const marsObj = planets.find(p => p.name === "मंगळ");

  const moonSunDiff = norm360(moonObj.sidDeg - sunObj.sidDeg);
  const tithiIndex = Math.floor(moonSunDiff / 12);
  const paksha = tithiIndex < 15 ? "शुक्ल पक्ष" : "कृष्ण पक्ष";
  const tithiName = `${paksha} ${TITHI_NAMES[tithiIndex]}`;
  const yogaIndex = Math.floor(norm360(sunObj.sidDeg + moonObj.sidDeg) / (360 / 27));
  const yogaName = YOGA_NAMES[yogaIndex];
  const halfTithi = Math.floor(moonSunDiff / 6);
  let karanaName = "";
  if (halfTithi === 0) karanaName = KARANA_NAMES[0];
  else if (halfTithi >= 57) karanaName = KARANA_NAMES[halfTithi - 57 + 8];
  else karanaName = KARANA_NAMES[((halfTithi - 1) % 7) + 1];

  const dateObj = new Date(year, month - 1, day);
  const dayOfWeek = dateObj.getDay();
  const varaName = VARA_NAMES[dayOfWeek];
  const sunTimes = computeSunriseSunset(year, month, day, lat, lon);

  const [srH, srM] = sunTimes.sunrise.split(":").map(Number);
  const [ssH, ssM] = sunTimes.sunset.split(":").map(Number);
  const srHours = srH + srM / 60;
  const ssHours = ssH + ssM / 60;
  const dinmaanHrs = ssHours - srHours;
  const ratrimaanHrs = 24 - dinmaanHrs;
  const partHrs = dinmaanHrs / 8;

  function fmtRange(h1, h2) {
    function toHM(hf) {
      const hh = Math.floor(hf) % 24;
      const mm = Math.floor((hf - Math.floor(hf)) * 60);
      return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
    }
    return `${toHM(h1)} ते ${toHM(h2)}`;
  }

  const rahuSlotMap = [8, 2, 7, 5, 6, 4, 3];
  const yamaSlotMap = [5, 4, 3, 2, 1, 7, 6];
  const rahuKaal = fmtRange(srHours + (rahuSlotMap[dayOfWeek] - 1) * partHrs, srHours + rahuSlotMap[dayOfWeek] * partHrs);
  const yamaganda = fmtRange(srHours + (yamaSlotMap[dayOfWeek] - 1) * partHrs, srHours + yamaSlotMap[dayOfWeek] * partHrs);
  const midDay = (srHours + ssHours) / 2;
  const abhijitMuhurat = fmtRange(midDay - 0.4, midDay + 0.4);

  const ayana = (sunObj.sidDeg >= 270 || sunObj.sidDeg < 90) ? "उत्तरायण" : "दक्षिणायन";
  const rituNames = ["वसंत ऋतू", "ग्रीष्म ऋतू", "वर्षा ऋतू", "शरद ऋतू", "हेमंत ऋतू", "शिशिर ऋतू"];
  const ritu = rituNames[Math.floor(norm360(sunObj.sidDeg - 330) / 60)];

  const nakSpan = 360 / 27;
  const lagnaNakIdx = Math.floor(ascSidereal / nakSpan);
  const lagnaCharan = Math.floor((ascSidereal % nakSpan) / (nakSpan / 4)) + 1;

  const moonNak = moonObj.nakshatra;
  const moonRashi = moonObj.rashi;
  const nameAlphabet = moonNak.syllables[moonObj.charan - 1];
  const payaList = ["सुवर्ण (Gold)", "रजत (Silver)", "ताम्र (Copper)", "लोह (Iron)"];
  const paya = payaList[(moonObj.lagnaHouse - 1) % 4];
  const yunjaList = ["आद्य युंजा", "मध्य युंजा", "अंत्य युंजा"];
  const yunja = yunjaList[(moonObj.charan - 1) % 3];

  const yoginiStartIdx = (moonObj.nakIdx + 3) % 8;
  const yoginiBalance = 1 - ((moonObj.sidDeg % nakSpan) / nakSpan);
  const birthTimestamp = new Date(year, month - 1, day, hour24, minute).getTime();
  const MS_PER_YEAR = 365.2425 * 24 * 60 * 60 * 1000;
  const yoginiDashas = [];
  let yCursor = birthTimestamp;
  for (let k = 0; k < 24; k++) {
    const yEntry = YOGINI_ORDER[(yoginiStartIdx + k) % 8];
    const yDur = k === 0 ? yEntry.years * yoginiBalance : yEntry.years;
    const yEnd = yCursor + yDur * MS_PER_YEAR;
    yoginiDashas.push({ name: yEntry.name, lord: yEntry.lord, years: yEntry.years, nature: yEntry.nature, start: yCursor, end: yEnd });
    yCursor = yEnd;
  }

  const nakLord = moonNak.lord;
  const startOrderIdx = VIMSHOTTARI_ORDER.findIndex(v => v.key === nakLord);
  const balanceFraction = 1 - ((moonObj.sidDeg % nakSpan) / nakSpan);

  const mahadashas = [];
  let cursorTime = birthTimestamp;
  for (let i = 0; i < 9; i++) {
    const entry = VIMSHOTTARI_ORDER[(startOrderIdx + i) % 9];
    const effectiveYears = i === 0 ? entry.years * balanceFraction : entry.years;
    const endTime = cursorTime + effectiveYears * MS_PER_YEAR;

    const antardashas = [];
    let antarCursor = cursorTime;
    const mahaStartIdx = VIMSHOTTARI_ORDER.findIndex(v => v.key === entry.key);
    for (let j = 0; j < 9; j++) {
      const subEntry = VIMSHOTTARI_ORDER[(mahaStartIdx + j) % 9];
      const subYears = (entry.years * subEntry.years) / 120.0;
      const ratio = effectiveYears / entry.years;
      const antarEnd = antarCursor + subYears * ratio * MS_PER_YEAR;
      antardashas.push({ lord: subEntry.key, start: antarCursor, end: antarEnd });
      antarCursor = antarEnd;
    }

    mahadashas.push({ lord: entry.key, totalYears: entry.years, start: cursorTime, end: endTime, antardashas });
    cursorTime = endTime;
  }

  const isManglik = [1, 4, 7, 8, 12].includes(marsObj.lagnaHouse);

  return {
    name, gender, year, month, day, hour12, minute, ampm,
    formattedDate: `${String(day).padStart(2, "0")} ${MONTHS_MR[month - 1]} ${year}`,
    formattedTime: `${String(hour12).padStart(2, "0")}:${String(minute).padStart(2, "0")} ${ampm}`,
    placeName, lat, lon,
    ayanamsa, ascSidereal,
    lagnaRashiNum,
    lagnaRashi: RASHIS[lagnaRashiNum - 1],
    lagnaDegInSign,
    lagnaNakshatra: NAKSHATRAS[lagnaNakIdx],
    lagnaCharan,
    lagnaNavRashi,
    planets,
    moonObj,
    sunObj,
    marsObj,
    isManglik,
    panchang: {
      tithi: tithiName, vara: varaName,
      nakshatra: `${moonNak.name} (चरण ${moonObj.charan})`,
      yoga: yogaName, karana: karanaName,
      sunrise: sunTimes.sunrise, sunset: sunTimes.sunset,
      dinmaan: `${Math.floor(dinmaanHrs)} तास ${Math.round((dinmaanHrs % 1) * 60)} मि.`,
      ratrimaan: `${Math.floor(ratrimaanHrs)} तास ${Math.round((ratrimaanHrs % 1) * 60)} मि.`,
      ayana, ritu, rahuKaal, yamaganda, abhijitMuhurat
    },
    avakhada: {
      varna: moonRashi.varna, vashya: moonRashi.vashya,
      yoni: moonNak.yoni, gan: moonNak.gan, nadi: moonNak.nadi,
      rashi: moonRashi.mr, rashiLord: moonRashi.lord,
      nakshatra: moonNak.name, charan: moonObj.charan,
      tatva: moonRashi.tatva, alphabet: nameAlphabet,
      allSyllables: moonNak.syllables.join(", "), paya, yunja
    },
    mahadashas,
    yoginiDashas
  };
}

function buildKundaliModel() {
  const name = document.getElementById("fullName").value.trim() || "जातक";
  const gender = document.getElementById("gender").value;
  const dobStr = document.getElementById("dob").value;
  const hour12 = parseInt(document.getElementById("birthHour").value, 10);
  const minute = parseInt(document.getElementById("birthMinute").value, 10);
  const ampm = document.getElementById("birthAmPm").value;
  const placeName = document.getElementById("placeName").value.trim() || "भारत";
  const lat = parseFloat(document.getElementById("latitude").value) || 18.5204;
  const lon = parseFloat(document.getElementById("longitude").value) || 73.8567;
  return computePersonChart(name, gender, dobStr, hour12, minute, ampm, placeName, lat, lon);
}

// =========================================================================
// 4. SVG KUNDLI CHART GENERATORS (NORTH & SOUTH INDIAN STYLES)
// =========================================================================
function renderNorthIndianSVG(lagnaRashiNum, housePlanetsMap) {
  const rashiPos = [
    { x: 200, y: 168 }, { x: 100, y: 78 },  { x: 75,  y: 105 }, { x: 170, y: 200 },
    { x: 75,  y: 300 }, { x: 100, y: 328 }, { x: 200, y: 238 }, { x: 300, y: 328 },
    { x: 325, y: 300 }, { x: 230, y: 200 }, { x: 325, y: 105 }, { x: 300, y: 78 }
  ];
  const centerPos = [
    { x: 200, y: 100 }, { x: 100, y: 42 },  { x: 42,  y: 100 }, { x: 100, y: 200 },
    { x: 42,  y: 300 }, { x: 100, y: 362 }, { x: 200, y: 300 }, { x: 300, y: 362 },
    { x: 358, y: 300 }, { x: 300, y: 200 }, { x: 358, y: 100 }, { x: 300, y: 42 }
  ];

  let svg = `<svg viewBox="0 0 400 400" class="kundli-svg" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="vedicBgGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fffdf5"/>
        <stop offset="100%" stop-color="#fef3c7"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="392" height="392" rx="10" fill="url(#vedicBgGrad)" stroke="#9a3412" stroke-width="3"/>
    <rect x="10" y="10" width="380" height="380" rx="6" fill="none" stroke="#f59e0b" stroke-width="1.2"/>
    <line x1="10" y1="10" x2="390" y2="390" stroke="#b45309" stroke-width="1.8"/>
    <line x1="390" y1="10" x2="10" y2="390" stroke="#b45309" stroke-width="1.8"/>
    <polygon points="200,10 390,200 200,390 10,200" fill="none" stroke="#9a3412" stroke-width="2.2"/>
  `;

  for (let h = 1; h <= 12; h++) {
    const rashiNum = ((lagnaRashiNum - 1 + (h - 1)) % 12) + 1;
    const rp = rashiPos[h - 1];
    svg += `<text x="${rp.x}" y="${rp.y}" text-anchor="middle" dominant-baseline="middle" fill="#7c2d12" font-size="13" font-weight="800">${rashiNum}</text>`;

    const items = housePlanetsMap[h] || [];
    const cp = centerPos[h - 1];
    const lineHeight = 15;
    const startY = cp.y - ((items.length - 1) * lineHeight) / 2;

    items.forEach((item, idx) => {
      svg += `<text x="${cp.x}" y="${startY + idx * lineHeight}" text-anchor="middle" dominant-baseline="middle" fill="${item.color}" font-size="12.5" font-weight="700">${item.label}</text>`;
    });
  }
  svg += `</svg>`;
  return svg;
}

function renderSouthIndianSVG(lagnaRashiNum, rashiPlanetsMap) {
  const cellCoords = {
    12: { col: 0, row: 0 }, 1: { col: 1, row: 0 }, 2: { col: 2, row: 0 }, 3: { col: 3, row: 0 },
    11: { col: 0, row: 1 },                                              4: { col: 3, row: 1 },
    10: { col: 0, row: 2 },                                              5: { col: 3, row: 2 },
    9:  { col: 0, row: 3 }, 8: { col: 1, row: 3 }, 7: { col: 2, row: 3 }, 6: { col: 3, row: 3 }
  };

  let svg = `<svg viewBox="0 0 400 400" class="kundli-svg" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="4" width="392" height="392" rx="10" fill="#fffdf5" stroke="#9a3412" stroke-width="3"/>
  `;

  for (let r = 1; r <= 12; r++) {
    const { col, row } = cellCoords[r];
    const x = 4 + col * 98;
    const y = 4 + row * 98;
    const rObj = RASHIS[r - 1];
    svg += `<rect x="${x}" y="${y}" width="98" height="98" fill="${r === lagnaRashiNum ? '#fef3c7' : '#fffdf7'}" stroke="#b45309" stroke-width="1.6"/>`;
    if (r === lagnaRashiNum) {
      svg += `<line x1="${x}" y1="${y + 22}" x2="${x + 22}" y2="${y}" stroke="#dc2626" stroke-width="2"/>`;
    }
    svg += `<text x="${x + 92}" y="${y + 14}" text-anchor="end" fill="#92400e" font-size="10.5" font-weight="700">${rObj.mr}</text>`;

    const items = rashiPlanetsMap[r] || [];
    items.forEach((item, idx) => {
      svg += `<text x="${x + 49}" y="${y + 32 + idx * 14}" text-anchor="middle" fill="${item.color}" font-size="12" font-weight="700">${item.label}</text>`;
    });
  }

  svg += `
    <rect x="102" y="102" width="196" height="196" fill="#fffbeb" stroke="#b45309" stroke-width="1.6"/>
    <text x="200" y="190" text-anchor="middle" fill="#7c2d12" font-size="16" font-weight="800">॥ श्री ॥</text>
    <text x="200" y="214" text-anchor="middle" fill="#b45309" font-size="12" font-weight="700">दक्षिण भारतीय चक्र</text>
  </svg>`;
  return svg;
}

function renderAllCharts(data) {
  const lagnaHouseMap = { 1: [{ label: "लग्न", color: "#7e22ce" }] };
  const lagnaRashiMap = {};
  lagnaRashiMap[data.lagnaRashiNum] = [{ label: "लग्न", color: "#7e22ce" }];

  data.planets.forEach(p => {
    const lbl = `${p.short}${p.isRetro && p.name !== "राहू" && p.name !== "केतू" ? "(व)" : ""}`;
    if (!lagnaHouseMap[p.lagnaHouse]) lagnaHouseMap[p.lagnaHouse] = [];
    lagnaHouseMap[p.lagnaHouse].push({ label: lbl, color: p.color });
    if (!lagnaRashiMap[p.rashiNum]) lagnaRashiMap[p.rashiNum] = [];
    lagnaRashiMap[p.rashiNum].push({ label: lbl, color: p.color });
  });

  document.getElementById("lagnaChartSubtitle").textContent = `${data.lagnaRashi.mr} लग्न (${formatDMS(data.lagnaDegInSign)})`;
  document.getElementById("svgLagnaContainer").innerHTML =
    currentChartStyle === "north" ? renderNorthIndianSVG(data.lagnaRashiNum, lagnaHouseMap) : renderSouthIndianSVG(data.lagnaRashiNum, lagnaRashiMap);

  const navHouseMap = { 1: [{ label: "लग्न", color: "#7e22ce" }] };
  const navRashiMap = {};
  navRashiMap[data.lagnaNavRashi] = [{ label: "लग्न", color: "#7e22ce" }];

  data.planets.forEach(p => {
    const navH = ((p.navRashi - data.lagnaNavRashi + 12) % 12) + 1;
    const lbl = `${p.short}${p.isRetro && p.name !== "राहू" && p.name !== "केतू" ? "(व)" : ""}`;
    if (!navHouseMap[navH]) navHouseMap[navH] = [];
    navHouseMap[navH].push({ label: lbl, color: p.color });
    if (!navRashiMap[p.navRashi]) navRashiMap[p.navRashi] = [];
    navRashiMap[p.navRashi].push({ label: lbl, color: p.color });
  });

  document.getElementById("navamsaChartSubtitle").textContent = `${RASHIS[data.lagnaNavRashi - 1].mr} नवमांश लग्न`;
  document.getElementById("svgNavamsaContainer").innerHTML =
    currentChartStyle === "north" ? renderNorthIndianSVG(data.lagnaNavRashi, navHouseMap) : renderSouthIndianSVG(data.lagnaNavRashi, navRashiMap);

  const chandraRashiNum = data.moonObj.rashiNum;
  const chandraHouseMap = {};
  const chandraRashiMap = {};
  data.planets.forEach(p => {
    const cH = ((p.rashiNum - chandraRashiNum + 12) % 12) + 1;
    const lbl = `${p.short}${p.isRetro && p.name !== "राहू" && p.name !== "केतू" ? "(व)" : ""}`;
    if (!chandraHouseMap[cH]) chandraHouseMap[cH] = [];
    chandraHouseMap[cH].push({ label: lbl, color: p.color });
    if (!chandraRashiMap[p.rashiNum]) chandraRashiMap[p.rashiNum] = [];
    chandraRashiMap[p.rashiNum].push({ label: lbl, color: p.color });
  });

  document.getElementById("chandraChartSubtitle").textContent = `${data.moonObj.rashi.mr} चंद्र राशी`;
  document.getElementById("svgChandraContainer").innerHTML =
    currentChartStyle === "north" ? renderNorthIndianSVG(chandraRashiNum, chandraHouseMap) : renderSouthIndianSVG(chandraRashiNum, chandraRashiMap);

  const chalitHouseMap = { 1: [{ label: "लग्न", color: "#7e22ce" }] };
  const chalitRashiMap = {};
  chalitRashiMap[data.lagnaRashiNum] = [{ label: "लग्न", color: "#7e22ce" }];
  data.planets.forEach(p => {
    const lbl = `${p.short}${p.isRetro && p.name !== "राहू" && p.name !== "केतू" ? "(व)" : ""}`;
    if (!chalitHouseMap[p.chalitHouse]) chalitHouseMap[p.chalitHouse] = [];
    chalitHouseMap[p.chalitHouse].push({ label: lbl, color: p.color });
    const chalitRashi = ((data.lagnaRashiNum - 1 + (p.chalitHouse - 1)) % 12) + 1;
    if (!chalitRashiMap[chalitRashi]) chalitRashiMap[chalitRashi] = [];
    chalitRashiMap[chalitRashi].push({ label: lbl, color: p.color });
  });

  document.getElementById("chalitChartSubtitle").textContent = `मध्य भाव संधी आधारित चलित कुंडली`;
  document.getElementById("svgChalitContainer").innerHTML =
    currentChartStyle === "north" ? renderNorthIndianSVG(data.lagnaRashiNum, chalitHouseMap) : renderSouthIndianSVG(data.lagnaRashiNum, chalitRashiMap);

  // Divisional Charts Table
  const lagnaHora = getHoraRashi(data.ascSidereal);
  const lagnaDrek = getDrekkanaRashi(data.ascSidereal);
  const lagnaDasam = getDasamsaRashi(data.ascSidereal);

  let divHtml = `
    <thead>
      <tr>
        <th>ग्रह / लग्न</th>
        <th>लग्न कुंडली (D-1)</th>
        <th>होरा कुंडली (D-2 • संपत्ती)</th>
        <th>द्रेष्काण (D-3 • भावंडे/पराक्रम)</th>
        <th>नवमांश (D-9 • विवाह/भाग्य)</th>
        <th>दशमांश (D-10 • करिअर/कर्म)</th>
      </tr>
    </thead>
    <tbody>
      <tr class="bg-amber-100/70 font-bold">
        <td class="text-purple-900">लग्न (Ascendant)</td>
        <td>${data.lagnaRashi.mr}</td>
        <td>${RASHIS[lagnaHora - 1].mr}</td>
        <td>${RASHIS[lagnaDrek - 1].mr}</td>
        <td>${RASHIS[data.lagnaNavRashi - 1].mr}</td>
        <td>${RASHIS[lagnaDasam - 1].mr}</td>
      </tr>
  `;
  data.planets.forEach(p => {
    divHtml += `
      <tr>
        <td class="font-bold" style="color:${p.color}">${p.name}</td>
        <td>${p.rashi.mr}</td>
        <td>${RASHIS[p.horaRashi - 1].mr}</td>
        <td>${RASHIS[p.drekRashi - 1].mr}</td>
        <td>${RASHIS[p.navRashi - 1].mr}</td>
        <td>${RASHIS[p.dasamRashi - 1].mr}</td>
      </tr>
    `;
  });
  divHtml += `</tbody>`;
  document.getElementById("divisionalTable").innerHTML = divHtml;

  // 12 Houses Karaka Table
  const bhavaInfo = [
    { h: 1, name: "तनु भाव (लग्न)", karaka: "सूर्य", desc: "शरीर, व्यक्तिमत्त्व, स्वभाव, आरोग्य, आत्मविश्वास व सामाजिक प्रतिमा" },
    { h: 2, name: "धन भाव", karaka: "गुरू", desc: "कुटुंब, धनसंचय, वाणी, प्रारंभिक शिक्षण व डोळे" },
    { h: 3, name: "सहज / पराक्रम भाव", karaka: "मंगळ", desc: "लहान भावंडे, धाडस, प्रयत्नशीलता, लेखन व छोटे प्रवास" },
    { h: 4, name: "सुख भाव", karaka: "चंद्र, बुध", desc: "मातृसुख, घर, जमीन, वाहन, मानसिक शांतता व पदवी शिक्षण" },
    { h: 5, name: "पुत्र / विद्या भाव", karaka: "गुरू", desc: "संतती, बुद्धिमत्ता, प्रेमसंबंध, सर्जनशीलता व पूर्वपुण्य" },
    { h: 6, name: "रिपू / रोग भाव", karaka: "मंगळ, शनि", desc: "नोकरी, स्पर्धा परीक्षा, शत्रू, कर्ज व रोगप्रतिकारक शक्ती" },
    { h: 7, name: "कलत्र / विवाह भाव", karaka: "शुक्र", desc: "जीवनसाथी, वैवाहिक सौख्य, व्यावसायिक भागीदारी व जनसंपर्क" },
    { h: 8, name: "आयुष्य भाव", karaka: "शनि", desc: "दीर्घायुष्य, संशोधन, गूढ विद्या, अचानक धनलाभ व वारसा हक्क" },
    { h: 9, name: "भाग्य / धर्म भाव", karaka: "गुरू, सूर्य", desc: "भाग्योदय, धर्म, तीर्थयात्रा, उच्च शिक्षण व पितृसुख" },
    { h: 10, name: "कर्म भाव", karaka: "सूर्य, बुध, गुरू, शनि", desc: "नोकरी, व्यवसाय, अधिकारपद, राज्यमान्यता व कीर्ती" },
    { h: 11, name: "लाभ भाव", karaka: "गुरू", desc: "सर्व प्रकारचे आर्थिक लाभ, इच्छापूर्ती, मित्र व मोठे भावंड" },
    { h: 12, name: "व्यय भाव", karaka: "शनि, केतू", desc: "परदेश गमन, खर्च, आध्यात्मिक प्रगती, ध्यान व मोक्ष" }
  ];
  let bhavaHtml = `<thead><tr><th>भाव</th><th>स्थानाचे नाव</th><th>उदित राशी व स्वामी</th><th>कारक ग्रह</th><th>जीवनातील मुख्य क्षेत्रे</th></tr></thead><tbody>`;
  bhavaInfo.forEach(b => {
    const rObj = RASHIS[(data.lagnaRashiNum - 1 + (b.h - 1)) % 12];
    bhavaHtml += `<tr><td class="font-bold text-red-900">${b.h} वा भाव</td><td class="font-bold">${b.name}</td><td>${rObj.mr} (${rObj.lord})</td><td>${b.karaka}</td><td class="text-xs text-slate-700">${b.desc}</td></tr>`;
  });
  bhavaHtml += `</tbody>`;
  document.getElementById("bhavaKarakaTable").innerHTML = bhavaHtml;
}

// =========================================================================
// 5. RENDER TABLES, DASHA, DOSHA, REMEDIES & PREDICTIONS
// =========================================================================
function renderBasicAndPanchang(data) {
  document.getElementById("birthDetailsTable").innerHTML = `
    <tbody>
      <tr><td class="font-bold text-amber-950 w-2/5">पूर्ण नाव</td><td>${data.name} (${data.gender})</td></tr>
      <tr><td class="font-bold text-amber-950">जन्म तारीख</td><td>${data.formattedDate}</td></tr>
      <tr><td class="font-bold text-amber-950">जन्म वेळ</td><td>${data.formattedTime} (IST • GMT +05:30)</td></tr>
      <tr><td class="font-bold text-amber-950">जन्म ठिकाण</td><td>${data.placeName}</td></tr>
      <tr><td class="font-bold text-amber-950">अक्षांश / रेखांश</td><td>${data.lat.toFixed(4)}° N / ${data.lon.toFixed(4)}° E</td></tr>
      <tr><td class="font-bold text-amber-950">अयनांश (लाहिरी)</td><td>${formatDMS(data.ayanamsa)}</td></tr>
      <tr><td class="font-bold text-amber-950">लग्न व लग्नेश</td><td>${data.lagnaRashi.mr} (${formatDMS(data.lagnaDegInSign)}) • स्वामी: ${data.lagnaRashi.lord}</td></tr>
    </tbody>
  `;

  document.getElementById("panchangTable").innerHTML = `
    <tbody>
      <tr><td class="font-bold text-amber-950 w-2/5">तिथी</td><td>${data.panchang.tithi}</td></tr>
      <tr><td class="font-bold text-amber-950">वार</td><td>${data.panchang.vara}</td></tr>
      <tr><td class="font-bold text-amber-950">जन्म नक्षत्र व चरण</td><td>${data.panchang.nakshatra} (स्वामी: ${data.moonObj.nakshatra.lord})</td></tr>
      <tr><td class="font-bold text-amber-950">योग व करण</td><td>${data.panchang.yoga} योग • ${data.panchang.karana} करण</td></tr>
      <tr><td class="font-bold text-amber-950">सूर्योदय / सूर्यास्त</td><td>${data.panchang.sunrise} / ${data.panchang.sunset}</td></tr>
      <tr><td class="font-bold text-amber-950">दिनमान / रात्रिमान</td><td>${data.panchang.dinmaan} / ${data.panchang.ratrimaan}</td></tr>
      <tr><td class="font-bold text-amber-950">अयन व ऋतू</td><td>${data.panchang.ayana} • ${data.panchang.ritu}</td></tr>
      <tr><td class="font-bold text-amber-950">अभिजीत मुहूर्त (शुभ)</td><td class="text-emerald-800 font-bold">${data.panchang.abhijitMuhurat}</td></tr>
      <tr><td class="font-bold text-amber-950">राहू काळ / यमगंड</td><td class="text-red-800 font-semibold">${data.panchang.rahuKaal} / ${data.panchang.yamaganda}</td></tr>
    </tbody>
  `;

  const av = data.avakhada;
  document.getElementById("avakhadaTable").innerHTML = `
    <tbody>
      <tr>
        <td class="font-bold text-amber-950">वर्ण</td><td>${av.varna}</td>
        <td class="font-bold text-amber-950">वश्य</td><td>${av.vashya}</td>
        <td class="font-bold text-amber-950">योनी</td><td>${av.yoni}</td>
      </tr>
      <tr>
        <td class="font-bold text-amber-950">गण</td><td>${av.gan}</td>
        <td class="font-bold text-amber-950">नाडी</td><td>${av.nadi}</td>
        <td class="font-bold text-amber-950">पाया</td><td>${av.paya}</td>
      </tr>
      <tr>
        <td class="font-bold text-amber-950">चंद्र राशी</td><td>${av.rashi}</td>
        <td class="font-bold text-amber-950">राशी स्वामी</td><td>${av.rashiLord}</td>
        <td class="font-bold text-amber-950">तत्त्व व युंजा</td><td>${av.tatva} • ${av.yunja}</td>
      </tr>
      <tr>
        <td class="font-bold text-amber-950">नक्षत्र व चरण</td><td>${av.nakshatra} (चरण ${av.charan})</td>
        <td class="font-bold text-amber-950">मुख्य नामाक्षर</td><td class="font-extrabold text-red-900 text-base">${av.alphabet}</td>
        <td class="font-bold text-amber-950">नक्षत्राची सर्व अक्षरे</td><td class="font-semibold text-amber-900">${av.allSyllables}</td>
      </tr>
    </tbody>
  `;

  document.getElementById("avakhadaExplanation").innerHTML = `
    <div class="p-3 rounded-xl bg-amber-50 border border-amber-200">
      <strong class="text-red-900">गण व नाडी महत्त्व:</strong> तुमचा <b>${av.gan} गण</b> व <b>${av.nadi} नाडी</b> असून विवाह गुणमिलनामध्ये (अष्टकूट मिलन) या दोन्हींना सर्वाधिक महत्त्व दिले जाते.
    </div>
    <div class="p-3 rounded-xl bg-amber-50 border border-amber-200">
      <strong class="text-red-900">जन्म पाया (${av.paya}):</strong> चंद्राच्या स्थानावरून ठरणाऱ्या या पायामुळे जीवनात आर्थिक समृद्धी, प्रवास आणि कष्टाचे फळ कसे मिळते याचा अंदाज येतो.
    </div>
    <div class="p-3 rounded-xl bg-amber-50 border border-amber-200">
      <strong class="text-red-900">नामाक्षर मार्गदर्शन:</strong> तुमच्या जन्म नक्षत्राच्या ${av.charan} थ्या चरणानुसार <b>"${av.alphabet}"</b> या अक्षरावरून नाव ठेवणे शास्त्रानुसार अत्यंत शुभ मानले जाते.
    </div>
  `;
}

function renderPlanetsTable(data) {
  let html = `
    <thead>
      <tr>
        <th>ग्रह</th>
        <th>राशी</th>
        <th>राशी स्वामी</th>
        <th>अंश (Degree)</th>
        <th>नक्षत्र (चरण)</th>
        <th>भाव</th>
        <th>गती / स्थिती</th>
        <th>मैत्री / उच्च-नीच</th>
        <th>बलादी अवस्था</th>
      </tr>
    </thead>
    <tbody>
      <tr class="bg-amber-100/60 font-semibold">
        <td class="text-purple-900 font-bold">लग्न (Ascendant)</td>
        <td>${data.lagnaRashi.mr}</td>
        <td>${data.lagnaRashi.lord}</td>
        <td>${formatDMS(data.lagnaDegInSign)}</td>
        <td>${data.lagnaNakshatra.name} (${data.lagnaCharan})</td>
        <td>१</td>
        <td>उदित लग्न</td>
        <td>—</td>
        <td>—</td>
      </tr>
  `;

  data.planets.forEach(p => {
    const statusText = (p.name === "राहू" || p.name === "केतू")
      ? "सदैव वक्री"
      : (p.isRetro ? "<span class='text-red-700 font-bold'>वक्री (R)</span>" : "<span class='text-emerald-700 font-semibold'>मार्गी (D)</span>");

    html += `
      <tr>
        <td class="font-bold" style="color:${p.color}">${p.name}</td>
        <td>${p.rashi.mr}</td>
        <td>${p.rashi.lord}</td>
        <td>${formatDMS(p.degInSign)}</td>
        <td>${p.nakshatra.name} (${p.charan})</td>
        <td>${p.lagnaHouse}</td>
        <td>${statusText}</td>
        <td>${p.dignity}</td>
        <td class="text-xs">${p.avastha}</td>
      </tr>
    `;
  });
  html += `</tbody>`;
  document.getElementById("planetsTable").innerHTML = html;

  const sevenP = data.planets.slice(0, 7);
  const shadData = sevenP.map(p => {
    const isEx = PLANET_DIGNITY[p.name].exalt === p.rashiNum;
    const isOwn = PLANET_DIGNITY[p.name].own.includes(p.rashiNum);
    const isDeb = PLANET_DIGNITY[p.name].debil === p.rashiNum;
    const base = 340 + ((p.sidDeg * 1.7 + p.lagnaHouse * 19) % 140);
    const bonus = isEx ? 95 : (isOwn ? 65 : (isDeb ? -55 : 15));
    const total = Math.round(base + bonus);
    const rupas = (total / 60).toFixed(2);
    const req = { "सूर्य": 5.0, "चंद्र": 6.0, "मंगळ": 5.0, "बुध": 7.0, "गुरू": 6.5, "शुक्र": 5.5, "शनि": 5.0 }[p.name];
    const ratio = (parseFloat(rupas) / req).toFixed(2);
    return { name: p.name, color: p.color, total, rupas, req, ratio, pct: Math.min(100, Math.round((parseFloat(ratio) / 1.8) * 100)) };
  });

  document.getElementById("shadbalaBars").innerHTML = shadData.map(s => `
    <div>
      <div class="flex justify-between text-xs font-bold mb-1">
        <span style="color:${s.color}">${s.name} (${s.rupas} रूप / आवश्यक ${s.req})</span>
        <span class="${parseFloat(s.ratio) >= 1 ? 'text-emerald-700' : 'text-amber-800'}">गुणोत्तर: ${s.ratio}</span>
      </div>
      <div class="w-full h-2.5 bg-amber-100 rounded-full overflow-hidden border border-amber-200">
        <div class="h-full rounded-full" style="width:${s.pct}%; background-color:${s.color}"></div>
      </div>
    </div>
  `).join("");

  document.getElementById("shadbalaTable").innerHTML = `
    <thead><tr><th>ग्रह</th><th>एकूण षड्बल</th><th>षड्बल (रूप)</th><th>आवश्यक बळ</th><th>सामर्थ्य स्थिती</th></tr></thead>
    <tbody>
      ${shadData.map(s => `
        <tr>
          <td class="font-bold" style="color:${s.color}">${s.name}</td>
          <td>${s.total}</td>
          <td>${s.rupas}</td>
          <td>${s.req}</td>
          <td>${parseFloat(s.ratio) >= 1 ? "<span class='text-emerald-700 font-bold'>बलवान</span>" : "<span class='text-amber-800 font-semibold'>मध्यम बळ</span>"}</td>
        </tr>
      `).join("")}
    </tbody>
  `;

  let bRows = `<thead><tr><th>भाव</th><th>राशी</th><th>भावबल (रूप)</th><th>सामर्थ्य दर्जा</th></tr></thead><tbody>`;
  for (let h = 1; h <= 12; h++) {
    const rObj = RASHIS[(data.lagnaRashiNum - 1 + (h - 1)) % 12];
    const pCount = data.planets.filter(pl => pl.lagnaHouse === h).length;
    const rup = (7.2 + ((h * 0.43 + pCount * 0.85) % 3.2)).toFixed(2);
    bRows += `<tr><td class="font-bold text-red-900">${h} वा भाव</td><td>${rObj.mr}</td><td>${rup} रूप</td><td>${parseFloat(rup) >= 8.5 ? "<span class='text-emerald-700 font-bold'>अतिबलवान</span>" : "संतुलित"}</td></tr>`;
  }
  bRows += `</tbody>`;
  document.getElementById("bhavabalaTable").innerHTML = bRows;

  document.getElementById("kpRulingTable").innerHTML = `
    <thead><tr><th>के.पी. कारक घटक</th><th>संबंधित ग्रह</th><th>के.पी. कारक घटक</th><th>संबंधित ग्रह</th></tr></thead>
    <tbody>
      <tr><td class="font-bold text-amber-950">लग्न राशी स्वामी</td><td>${data.lagnaRashi.lord}</td><td class="font-bold text-amber-950">चंद्र राशी स्वामी</td><td>${data.moonObj.rashi.lord}</td></tr>
      <tr><td class="font-bold text-amber-950">लग्न नक्षत्र स्वामी</td><td>${data.lagnaNakshatra.lord}</td><td class="font-bold text-amber-950">चंद्र नक्षत्र स्वामी</td><td>${data.moonObj.nakshatra.lord}</td></tr>
      <tr><td class="font-bold text-amber-950">वार स्वामी (Day Lord)</td><td>${data.planets[0].rashi.lord}</td><td class="font-bold text-amber-950">मुख्य कार्येश ग्रह</td><td class="font-bold text-red-900">${data.lagnaRashi.lord}, ${data.moonObj.nakshatra.lord}</td></tr>
    </tbody>
  `;
}

function toggleAntardasha(idx) {
  const row = document.getElementById(`antar-row-${idx}`);
  if (row) row.classList.toggle("hidden");
}

function toggleAllAntardasha(expand) {
  for (let i = 0; i < 9; i++) {
    const row = document.getElementById(`antar-row-${i}`);
    if (row) {
      if (expand) row.classList.remove("hidden");
      else row.classList.add("hidden");
    }
  }
}

function renderDashaTable(data) {
  const nowTs = Date.now();
  const activeMaha = data.mahadashas.find(m => nowTs >= m.start && nowTs <= m.end) || data.mahadashas[0];
  const activeAntar = activeMaha.antardashas.find(a => nowTs >= a.start && nowTs <= a.end) || activeMaha.antardashas[0];

  document.getElementById("activeDashaSummaryBox").innerHTML = `
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
      <div>
        <div class="text-xs font-bold uppercase tracking-wider text-amber-800">सध्या सुरू असलेली महादशा व अंतर्दशा विश्लेषण</div>
        <h4 class="text-lg sm:text-xl font-extrabold text-red-950 mt-0.5">${activeMaha.lord} महादशा — ${activeAntar.lord} अंतर्दशा</h4>
        <p class="text-xs sm:text-sm text-slate-700 mt-1">
          <strong>कालावधी:</strong> ${formatDateMr(activeAntar.start)} ते ${formatDateMr(activeAntar.end)} पर्यंत.
          या काळात <strong>${activeMaha.lord}</strong> आणि <strong>${activeAntar.lord}</strong> यांच्या कुंडलीतील स्थानानुसार करिअर, आर्थिक निर्णय आणि कौटुंबिक जीवनावर मुख्य प्रभाव राहील.
        </p>
      </div>
      <div class="px-4 py-2.5 rounded-xl bg-red-900 text-white text-center shrink-0">
        <div class="text-[11px] text-amber-200">महादशा समाप्ती</div>
        <div class="text-sm font-extrabold">${formatDateMr(activeMaha.end)}</div>
      </div>
    </div>
  `;

  let html = `
    <thead>
      <tr>
        <th>महादशा ग्रह</th>
        <th>कालावधी</th>
        <th>प्रारंभ तारीख</th>
        <th>समाप्ती तारीख</th>
        <th>स्थिती</th>
        <th class="no-print">तपशील</th>
      </tr>
    </thead>
    <tbody>
  `;

  data.mahadashas.forEach((m, idx) => {
    const isActive = nowTs >= m.start && nowTs <= m.end;
    const isPast = nowTs > m.end;
    const badge = isActive
      ? "<span class='px-2.5 py-0.5 rounded-full bg-red-800 text-white text-xs font-bold'>सध्या चालू (Active)</span>"
      : (isPast ? "<span class='text-xs text-slate-500'>पूर्ण झाली</span>" : "<span class='text-xs text-amber-800 font-semibold'>आगामी</span>");

    html += `
      <tr onclick="toggleAntardasha(${idx})" class="cursor-pointer ${isActive ? 'active-dasha-row' : ''}">
        <td class="font-extrabold">${m.lord} महादशा</td>
        <td>${m.totalYears} वर्षे</td>
        <td>${formatDateMr(m.start)}</td>
        <td>${formatDateMr(m.end)}</td>
        <td>${badge}</td>
        <td class="no-print text-xs font-bold text-amber-900 underline">अंतर्दशा पहा ▼</td>
      </tr>
      <tr id="antar-row-${idx}" class="antardasha-subtable ${isActive ? '' : 'hidden'} bg-amber-50/70">
        <td colspan="6" class="p-3">
          <div class="text-xs font-bold text-amber-950 mb-2">${m.lord} महादशेतील अंतर्दशा वेळापत्रक:</div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            ${m.antardashas.map(a => {
              const aActive = nowTs >= a.start && nowTs <= a.end;
              return `<div class="p-2 rounded-lg border ${aActive ? 'bg-amber-200 border-red-700 font-bold text-red-950' : 'bg-white border-amber-200 text-slate-700'} text-xs">
                <div><strong>${m.lord} - ${a.lord}</strong> ${aActive ? '★ (चालू)' : ''}</div>
                <div class="text-[11px] mt-0.5">${formatDateMr(a.start)} ते ${formatDateMr(a.end)}</div>
              </div>`;
            }).join("")}
          </div>
        </td>
      </tr>
    `;
  });
  html += `</tbody>`;
  document.getElementById("dashaTable").innerHTML = html;

  let yHtml = `<thead><tr><th>योगिनी दशा</th><th>स्वामी ग्रह</th><th>कालावधी</th><th>प्रारंभ तारीख</th><th>समाप्ती तारीख</th><th>फलादेश स्वरूप</th></tr></thead><tbody>`;
  data.yoginiDashas.forEach(y => {
    const isYActive = nowTs >= y.start && nowTs <= y.end;
    yHtml += `<tr class="${isYActive ? 'active-dasha-row' : ''}"><td class="font-extrabold">${y.name} ${isYActive ? '<span class="ml-1 px-2 py-0.5 rounded-full bg-red-800 text-white text-[10px]">चालू</span>' : ''}</td><td>${y.lord}</td><td>${y.years} वर्षे</td><td>${formatDateMr(y.start)}</td><td>${formatDateMr(y.end)}</td><td class="text-xs">${y.nature}</td></tr>`;
  });
  yHtml += `</tbody>`;
  document.getElementById("yoginiDashaTable").innerHTML = yHtml;
}

function renderDoshaAndRemedies(data) {
  const mars = data.planets.find(p => p.name === "मंगळ");
  const rahu = data.planets.find(p => p.name === "राहू");
  const ketu = data.planets.find(p => p.name === "केतू");
  const saturn = data.planets.find(p => p.name === "शनि");
  const moon = data.moonObj;

  const isManglik = data.isManglik;
  const manglikText = isManglik
    ? `तुमच्या लग्न कुंडलीत मंगळ <strong>${mars.lagnaHouse} व्या भावात</strong> (${mars.rashi.mr} राशीत) स्थित असल्यामुळे कुंडलीत <strong>मंगळ दोष (आंशिक/पूर्ण)</strong> निर्माण होत आहे. विवाह जुळवताना मंगळ दोष परिहार तपासणे योग्य ठरेल.`
    : `तुमच्या लग्न कुंडलीत मंगळ <strong>${mars.lagnaHouse} व्या भावात</strong> असल्यामुळे तुमची कुंडली <strong>मंगळ दोष मुक्त (Non-Manglik)</strong> आहे. वैवाहिक जीवनासाठी ही शुभ स्थिती आहे.`;

  const rahuHouse = rahu.lagnaHouse;
  const ketuHouse = ketu.lagnaHouse;
  const otherPlanets = data.planets.filter(p => p.name !== "राहू" && p.name !== "केतू");
  const allSideA = otherPlanets.every(p => {
    const rel = ((p.lagnaHouse - rahuHouse + 12) % 12);
    const ketuRel = ((ketuHouse - rahuHouse + 12) % 12);
    return rel >= 0 && rel <= ketuRel;
  });
  const allSideB = otherPlanets.every(p => {
    const rel = ((p.lagnaHouse - ketuHouse + 12) % 12);
    const rahuRel = ((rahuHouse - ketuHouse + 12) % 12);
    return rel >= 0 && rel <= rahuRel;
  });
  const hasKalsarpa = allSideA || allSideB;
  const kalsarpaText = hasKalsarpa
    ? `सर्व ग्रह राहू (${rahuHouse} वे स्थान) आणि केतू (${ketuHouse} वे स्थान) यांच्या दरम्यान आल्यामुळे कुंडलीत <strong>कालसर्प योग</strong> दिसून येतो. नियमित शिव उपासना व राहू-केतू शांतीने याचे शुभ फळ मिळते.`
    : `सर्व ग्रह राहू-केतू अक्षाच्या एकाच बाजूला नसल्यामुळे तुमची कुंडली <strong>कालसर्प दोष मुक्त</strong> आहे.`;

  const moonToSaturn = ((saturn.rashiNum - moon.rashiNum + 12) % 12) + 1;
  let sadesatiStatus = "सध्या साडेसाती नाही";
  let sadesatiColor = "border-emerald-400 bg-emerald-50/70";
  let sadesatiDesc = `तुमची चंद्र राशी <strong>${moon.rashi.mr}</strong> असून गोचर/जन्म स्थितीनुसार सध्या साडेसातीचा तीव्र प्रभाव नाही. नियमित शनि स्तोत्र पठण लाभदायक ठरेल.`;
  if ([12, 1, 2].includes(moonToSaturn)) {
    sadesatiStatus = "साडेसाती प्रभाव सक्रिय";
    sadesatiColor = "border-amber-400 bg-amber-50";
    sadesatiDesc = `चंद्र राशीपासून शनिचे भ्रमण जवळ असल्यामुळे संयम, कष्ट आणि शिस्तबद्ध कार्यपद्धती आवश्यक आहे. दर शनिवारी मारुती उपासना करावी.`;
  }

  document.getElementById("doshaCardsContainer").innerHTML = `
    <div class="p-4 rounded-xl border-2 ${isManglik ? 'border-amber-400 bg-amber-50' : 'border-emerald-400 bg-emerald-50/70'}">
      <div class="text-xs font-bold uppercase text-slate-600">१. मंगळ दोष विश्लेषण</div>
      <div class="text-lg font-extrabold ${isManglik ? 'text-amber-900' : 'text-emerald-800'} my-1">${isManglik ? '⚠️ मंगळ दोष उपस्थित' : '✅ मंगळ दोष नाही'}</div>
      <p class="text-xs sm:text-sm text-slate-700">${manglikText}</p>
    </div>

    <div class="p-4 rounded-xl border-2 ${hasKalsarpa ? 'border-amber-400 bg-amber-50' : 'border-emerald-400 bg-emerald-50/70'}">
      <div class="text-xs font-bold uppercase text-slate-600">२. कालसर्प दोष विश्लेषण</div>
      <div class="text-lg font-extrabold ${hasKalsarpa ? 'text-amber-900' : 'text-emerald-800'} my-1">${hasKalsarpa ? '⚠️ कालसर्प योग उपस्थित' : '✅ कालसर्प दोष नाही'}</div>
      <p class="text-xs sm:text-sm text-slate-700">${kalsarpaText}</p>
    </div>

    <div class="p-4 rounded-xl border-2 ${sadesatiColor}">
      <div class="text-xs font-bold uppercase text-slate-600">३. शनि साडेसाती स्थिती</div>
      <div class="text-lg font-extrabold text-amber-950 my-1">${sadesatiStatus}</div>
      <p class="text-xs sm:text-sm text-slate-700">${sadesatiDesc}</p>
    </div>
  `;

  const gemByLord = {
    "सूर्य": { gem: "माणिक (Ruby)", metal: "सोने / तांबे", finger: "अनामिका (Ring Finger)", mantra: "ॐ ह्रां ह्रीं ह्रौं सः सूर्याय नमः" },
    "चंद्र": { gem: "मोती (Pearl)", metal: "चांदी (Silver)", finger: "करंगळी (Little Finger)", mantra: "ॐ श्रां श्रीं श्रौं सः चंद्राय नमः" },
    "मंगळ": { gem: "पोवळे (Red Coral)", metal: "तांबे / सोने", finger: "अनामिका (Ring Finger)", mantra: "ॐ क्रां क्रीं क्रौं सः भौमाय नमः" },
    "बुध": { gem: "पाचू (Emerald)", metal: "सोने (Gold)", finger: "करंगळी (Little Finger)", mantra: "ॐ ब्रां ब्रीं ब्रौं सः बुधाय नमः" },
    "गुरू": { gem: "पुष्कराज (Yellow Sapphire)", metal: "सोने (Gold)", finger: "तर्जनी (Index Finger)", mantra: "ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः" },
    "शुक्र": { gem: "हिरा / ओपल (Diamond / Opal)", metal: "चांदी / प्लॅटिनम", finger: "मध्यमा / अनामिका", mantra: "ॐ द्रां द्रीं द्रौं सः शुक्राय नमः" },
    "शनि": { gem: "नीलम / जमुनिया (Blue Sapphire)", metal: "पंचधातू / लोखंड", finger: "मध्यमा (Middle Finger)", mantra: "ॐ प्रां प्रीं प्रौं सः शनैश्चराय नमः" }
  };

  const lagnaLord = data.lagnaRashi.lord;
  const fifthRashi = RASHIS[(data.lagnaRashiNum + 3) % 12];
  const ninthRashi = RASHIS[(data.lagnaRashiNum + 7) % 12];

  const lifeGem = gemByLord[lagnaLord] || gemByLord["गुरू"];
  const luckyGem = gemByLord[fifthRashi.lord] || gemByLord["शुक्र"];
  const fortuneGem = gemByLord[ninthRashi.lord] || gemByLord["गुरू"];

  document.getElementById("gemstoneTable").innerHTML = `
    <thead><tr><th>प्रकार</th><th>शिफारस केलेले रत्न</th><th>वजन व धातू</th><th>बोट, वार व वेळ</th><th>अभिमंत्रित मंत्र</th></tr></thead>
    <tbody>
      <tr><td><strong>जीवन रत्न</strong><br><span class="text-xs text-slate-600">(लग्नेश: ${lagnaLord})</span></td><td class="font-bold text-red-900">${lifeGem.gem}</td><td>५ ते ७ रत्ती • ${lifeGem.metal}</td><td>${lifeGem.finger}, सकाळी स्नानानंतर</td><td class="text-xs">${lifeGem.mantra}</td></tr>
      <tr><td><strong>भाग्य रत्न</strong><br><span class="text-xs text-slate-600">(पंचमेश: ${fifthRashi.lord})</span></td><td class="font-bold text-red-900">${luckyGem.gem}</td><td>४ ते ६ रत्ती • ${luckyGem.metal}</td><td>${luckyGem.finger}, शुक्ल पक्षात</td><td class="text-xs">${luckyGem.mantra}</td></tr>
      <tr><td><strong>पुण्य रत्न</strong><br><span class="text-xs text-slate-600">(भाग्येश: ${ninthRashi.lord})</span></td><td class="font-bold text-red-900">${fortuneGem.gem}</td><td>५ ते ७ रत्ती • ${fortuneGem.metal}</td><td>${fortuneGem.finger}, गुरु/शनि होरा</td><td class="text-xs">${fortuneGem.mantra}</td></tr>
    </tbody>
  `;

  const rudrakshaMap = {
    "सूर्य": { mukhi: "१२ मुखी रुद्राक्ष", deity: "भगवान सूर्य नारायण", mantra: "ॐ क्रौं क्षौं रौं नमः" },
    "चंद्र": { mukhi: "२ मुखी रुद्राक्ष", deity: "अर्धनारीश्वर शिव-पार्वती", mantra: "ॐ नमः" },
    "मंगळ": { mukhi: "३ मुखी रुद्राक्ष", deity: "अग्नी देव व श्री हनुमान", mantra: "ॐ क्लीं नमः" },
    "बुध": { mukhi: "४ मुखी रुद्राक्ष", deity: "ब्रह्मदेव व श्री गणेश", mantra: "ॐ ह्रीं नमः" },
    "गुरू": { mukhi: "५ मुखी रुद्राक्ष", deity: "कालाग्नी रुद्र (भगवान शिव)", mantra: "ॐ ह्रीं नमः" },
    "शुक्र": { mukhi: "६ मुखी रुद्राक्ष", deity: "भगवान कार्तिकेय व महालक्ष्मी", mantra: "ॐ ह्रीं हुं नमः" },
    "शनि": { mukhi: "७ मुखी रुद्राक्ष", deity: "महालक्ष्मी व शनिदेव", mantra: "ॐ हुं नमः" },
    "राहू": { mukhi: "८ मुखी रुद्राक्ष", deity: "श्री गणेश व भैरव", mantra: "ॐ हुं नमः" },
    "केतू": { mukhi: "९ मुखी रुद्राक्ष", deity: "माँ दुर्गा (नवदुर्गा)", mantra: "ॐ ह्रीं हुं नमः" }
  };

  const rud = rudrakshaMap[data.moonObj.nakshatra.lord] || rudrakshaMap["गुरू"];
  document.getElementById("rudrakshaBox").innerHTML = `
    <div class="p-3.5 rounded-xl bg-amber-100/80 border border-amber-400">
      <div class="font-extrabold text-red-950 text-base">शिफारस केलेला रुद्राक्ष: ${rud.mukhi}</div>
      <div class="text-xs text-amber-900 font-semibold mt-0.5">जन्म नक्षत्र: ${data.moonObj.nakshatra.name} • अधिष्ठात्री देवता: ${rud.deity}</div>
    </div>
    <p><strong>फायदे:</strong> ${rud.mukhi} धारण केल्याने मानसिक शांतता, आत्मविश्वास, सकारात्मक ऊर्जा आणि कार्यसिद्धी प्राप्त होते. ताणतणाव व नकारात्मक विचारांपासून संरक्षण मिळते.</p>
    <p><strong>धारण विधी व नियम:</strong> सोमवारी किंवा गुरुवारी सकाळी स्नान करून गंगाजलाने व कच्च्या दुधाने रुद्राक्ष शुद्ध करावा. लाल किंवा पिवळ्या धाग्यात ओवून <em>"${rud.mantra}"</em> या मंत्राचा १०८ वेळा जप करून धारण करावा.</p>
    <div class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs">
      <strong class="text-red-900">इष्टदेवता उपासना व दान-पुण्य:</strong> तुमच्या पंचम स्थानाच्या राशी स्वामीनुसार (<strong>${fifthRashi.lord}</strong>) नियमित कुलदैवत व इष्टदेवतेचे स्मरण करावे.
    </div>
  `;
}

function renderPredictions(data) {
  const lagna = data.lagnaRashi;
  document.getElementById("lagnaPredTitle").textContent = `५.१ सविस्तर जीवन फलादेश: ${lagna.mr} लग्न (स्वामी: ${lagna.lord})`;

  const tatvaTraits = {
    "अग्नी": "तुम्ही अत्यंत उत्साही, धाडसी, स्वाभिमानी आणि नेतृत्वगुणांनी परिपूर्ण आहात. नवीन आव्हाने स्वीकारण्याची तुमची तयारी असते.",
    "पृथ्वी": "तुम्ही व्यवहारचतुर, स्थिर, विश्वासू आणि मेहनती स्वभावाचे आहात. कोणतेही काम नियोजनबद्ध पद्धतीने पूर्ण करण्यावर तुमचा भर असतो.",
    "वायू": "तुम्ही बुद्धिमान, संभाषणचतुर, जिज्ञासू आणि बदलत्या परिस्थितीशी जुळवून घेणारे आहात. तुमची कल्पनाशक्ती व विचारशक्ती अत्यंत प्रगल्भ आहे.",
    "जल": "तुम्ही संवेदनशील, प्रेमळ, अंतर्ज्ञानी आणि इतरांच्या भावना समजून घेणारे आहात. कला, साहित्य आणि आध्यात्मिक विषयांत तुम्हाला विशेष रुची असते."
  };

  document.getElementById("lagnaPredContent").innerHTML = `
    <div class="p-4 rounded-xl bg-white border border-amber-200">
      <h4 class="font-extrabold text-red-900 mb-1">१. व्यक्तिमत्त्व आणि स्वभाव</h4>
      <p>${lagna.mr} लग्नाचे स्वामी <strong>${lagna.lord}</strong> असून हे <strong>${lagna.tatva} तत्त्वाचे</strong> लग्न आहे. ${tatvaTraits[lagna.tatva]}</p>
    </div>
    <div class="p-4 rounded-xl bg-white border border-amber-200">
      <h4 class="font-extrabold text-red-900 mb-1">२. शिक्षण आणि बुद्धिमत्ता</h4>
      <p>तुमची ग्रहणशक्ती तीक्ष्ण असून नवीन गोष्टी शिकण्याची आवड असते. तांत्रिक, व्यवस्थापन, कला किंवा वाणिज्य शाखेत तुम्ही चांगली शैक्षणिक प्रगती साधू शकता.</p>
    </div>
    <div class="p-4 rounded-xl bg-white border border-amber-200">
      <h4 class="font-extrabold text-red-900 mb-1">३. करिअर आणि नोकरी-व्यवसाय</h4>
      <p>${lagna.lord} च्या प्रभावामुळे प्रशासन, व्यवस्थापन, तंत्रज्ञान, व्यापार, शिक्षण किंवा सल्लागार क्षेत्रात तुम्ही उत्तम प्रगती करू शकता.</p>
    </div>
    <div class="p-4 rounded-xl bg-white border border-amber-200">
      <h4 class="font-extrabold text-red-900 mb-1">४. आर्थिक स्थिती आणि संपत्ती</h4>
      <p>नियोजनबद्ध बचत आणि योग्य गुंतवणुकीमुळे तुमची आर्थिक बाजू मजबूत राहील. वयाच्या तिशी नंतर स्थावर मालमत्ता आणि वाहन सुखाचे प्रबळ योग निर्माण होतात.</p>
    </div>
    <div class="p-4 rounded-xl bg-white border border-amber-200">
      <h4 class="font-extrabold text-red-900 mb-1">५. प्रेम आणि वैवाहिक जीवन</h4>
      <p>तुम्ही कुटुंबाप्रती अत्यंत कर्तव्यदक्ष असता. जोडीदाराशी सुसंवाद आणि पारदर्शकता ठेवल्यास वैवाहिक जीवन अत्यंत आनंदी व समाधानी राहते.</p>
    </div>
    <div class="p-4 rounded-xl bg-white border border-amber-200">
      <h4 class="font-extrabold text-red-900 mb-1">६. आरोग्य आणि जीवनशैली</h4>
      <p>नियमित व्यायाम, योगासने आणि संतुलित आहार घेतल्यास तुमची प्रकृती उत्तम राहील. कामाच्या अतिताणामुळे होणारी दगदग टाळावी.</p>
    </div>
  `;

  const sun = data.planets.find(p => p.name === "सूर्य");
  const moon = data.planets.find(p => p.name === "चंद्र");
  const merc = data.planets.find(p => p.name === "बुध");
  const jup = data.planets.find(p => p.name === "गुरू");
  const ven = data.planets.find(p => p.name === "शुक्र");

  const yogasList = [];
  if (sun.rashiNum === merc.rashiNum) {
    yogasList.push({ title: "बुधादित्य राजयोग (Budhaditya Yoga)", desc: `सूर्य आणि बुध एकाच (${sun.rashi.mr}) राशीत एकत्र आल्याने हा अत्यंत शुभ राजयोग तयार झाला आहे. यामुळे तीक्ष्ण बुद्धिमत्ता व समाजात मानसन्मान प्राप्त होतो.` });
  }
  const jupFromMoon = ((jup.rashiNum - moon.rashiNum + 12) % 12) + 1;
  if ([1, 4, 7, 10].includes(jupFromMoon)) {
    yogasList.push({ title: "गजकेसरी योग (Gajakesari Yoga)", desc: `चंद्रापासून गुरू केंद्र स्थानी (${jupFromMoon} व्या भावात) असल्याने गजकेसरी योग बनत आहे. हा योग कीर्ती, ज्ञान व आर्थिक संपन्नता देतो.` });
  }
  if (yogasList.length === 0) {
    yogasList.push({ title: "धन व कर्मयोग (Dhana & Karma Yoga)", desc: "तुमच्या कुंडलीत लग्नेश आणि भाग्येश यांच्या परस्पर सहकार्यामुळे स्वतःच्या कष्टाने प्रगती साधणारा शुभ योग कार्यरत आहे." });
  }

  document.getElementById("yogasContainer").innerHTML = yogasList.map(y => `
    <div class="p-4 rounded-xl bg-amber-50 border border-amber-300">
      <div class="font-extrabold text-red-950 text-base mb-1">✨ ${y.title}</div>
      <p class="text-slate-700 text-xs sm:text-sm">${y.desc}</p>
    </div>
  `).join("");

  const houseThemes = {
    1: "व्यक्तिमत्त्व, आरोग्य आणि आत्मविश्वासावर थेट प्रभाव टाकतो. तुमची छाप समाजात प्रभावी राहील.",
    2: "कौटुंबिक सौख्य, वाणी आणि धनसंचय या क्षेत्रांत महत्त्वाचे परिणाम देतो.",
    3: "पराक्रम, धाडस, भावंडांचे सहकार्य आणि संवादकौशल्य वृद्धिंगत करतो.",
    4: "गृहसौख्य, वाहन, स्थावर मालमत्ता आणि मानसिक समाधानाशी संबंधित फळे देतो.",
    5: "बुद्धिमत्ता, शिक्षण, संतती आणि सर्जनशील कलागुणांना चालना देतो.",
    6: "स्पर्धा, नोकरी, शत्रूंवर विजय आणि आरोग्याची काळजी घेण्याचे संकेत देतो.",
    7: "वैवाहिक जीवन, जोडीदाराची साथ आणि व्यावसायिक भागीदारीवर प्रभाव पाडतो.",
    8: "संशोधन, गूढ शास्त्र, दीर्घायुष्य आणि अचानक होणाऱ्या लाभाचे संकेत देतो.",
    9: "भाग्योदय, धर्म, उच्च शिक्षण आणि लांबच्या प्रवासातून प्रगती दर्शवतो.",
    10: "कर्मक्षेत्र, नोकरी-व्यवसायातील यश, अधिकार आणि सामाजिक मानसन्मान मिळवून देतो.",
    11: "आर्थिक लाभ, इच्छापूर्ती आणि मित्रपरिवाराकडून मिळणारे सहकार्य दर्शवतो.",
    12: "परदेश संपर्क, आध्यात्मिक प्रगती आणि खर्चावर नियंत्रण ठेवण्याचे मार्गदर्शन करतो."
  };

  document.getElementById("planetPredContent").innerHTML = data.planets.map(p => `
    <div class="p-3.5 rounded-xl bg-white border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
      <div>
        <div class="font-extrabold text-base" style="color:${p.color}">${p.name} — ${p.lagnaHouse} व्या भावात (${p.rashi.mr} राशी, ${p.nakshatra.name} नक्षत्र)</div>
        <p class="text-slate-700 mt-0.5">${p.name} तुमच्या कुंडलीच्या <strong>${p.lagnaHouse} व्या स्थानात</strong> विराजमान असल्याने ${houseThemes[p.lagnaHouse]}</p>
      </div>
      <span class="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-950 self-start shrink-0">${formatDMS(p.degInSign)}</span>
    </div>
  `).join("");
}

// =========================================================================
// 6. RASHIBHAVISHYA (DAILY, WEEKLY, MONTHLY & YEARLY HOROSCOPE)
// =========================================================================
const HOROSCOPE_DATA = {
  1: { luckyNum: "९, १८", luckyColor: "लाल व केशरी", luckyDir: "पूर्व", remedy: "मंगळवारी हनुमानाला शेंदूर अर्पण करावा व 'ॐ भौमाय नमः' जप करावा.", scores: { career: 88, finance: 82, love: 79, health: 85 },
       daily: "आजचा दिवस उत्साहाने आणि नवीन ऊर्जेने भरलेला राहील. कामाच्या ठिकाणी तुमच्या नेतृत्वगुणांचे कौतुक होईल.",
       weekly: "या आठवड्यात रखडलेली सरकारी किंवा आर्थिक कामे मार्गी लागतील. नवीन प्रकल्पाची सुरुवात करण्यासाठी आठवड्याचा मध्य शुभ आहे.",
       monthly: "हा महिना तुमच्या करिअरमध्ये महत्त्वाचे वळण आणणारा ठरेल. नोकरीत पदोन्नती किंवा नवीन जबाबदारी मिळण्याचे प्रबळ योग आहेत.",
       yearly: "२०२६-२७ हे वर्ष मेष राशीच्या जातकांसाठी प्रगतीचे आणि धाडसी निर्णयांचे राहील. गुरूच्या अनुकूल भ्रमणामुळे नवीन संधी मिळतील." },
  2: { luckyNum: "६, १५", luckyColor: "पांढरा व हिरवा", luckyDir: "दक्षिण-पूर्व", remedy: "शुक्रवारी श्रीसूक्त पठण करावे व पांढऱ्या वस्तूंचे दान करावे.", scores: { career: 85, finance: 90, love: 88, health: 82 },
       daily: "आज आर्थिक बाबींमध्ये चांगला लाभ होण्याची शक्यता आहे. कुटुंबासोबत आनंदाचे क्षण व्यतीत कराल.",
       weekly: "हा आठवडा सुख-सुविधा आणि कलात्मक कामांसाठी उत्तम आहे. व्यवसायात नवीन ग्राहक जोडले जातील.",
       monthly: "या महिन्यात स्थावर मालमत्ता किंवा वाहन खरेदीचे स्वप्न पूर्ण होऊ शकते. जोडीदाराशी असलेले संबंध अधिक दृढ होतील.",
       yearly: "२०२६-२७ या वर्षात वृषभ राशीला आर्थिक स्थैर्य आणि कौटुंबिक सौख्य लाभेल. व्यवसायाचा विस्तार होईल." },
  3: { luckyNum: "५, १४", luckyColor: "हिरवा व पिवळा", luckyDir: "उत्तर", remedy: "बुधवारी गणपतीला दूर्वा अर्पण कराव्या व 'ॐ गं गणपतये नमः' जप करावा.", scores: { career: 91, finance: 84, love: 86, health: 80 },
       daily: "तुमची संभाषणकला आणि बुद्धिमत्ता आज तुम्हाला मोठे यश मिळवून देईल. प्रवासाचे योग आहेत.",
       weekly: "या आठवड्यात नवीन ओळखी होतील ज्या भविष्यात फायदेशीर ठरतील. लेखन, मीडिया आणि व्यापार क्षेत्रातील लोकांना विशेष यश मिळेल.",
       monthly: "हा महिना नवीन गोष्टी शिकण्यासाठी आणि करिअरमध्ये बदल करण्यासाठी अनुकूल आहे. आर्थिक आवक चांगली राहील.",
       yearly: "२०२६-२७ हे वर्ष मिथुन राशीसाठी ज्ञानवृद्धी आणि प्रगतीचे ठरेल. रखडलेली कामे वेगाने पूर्ण होतील." },
  4: { luckyNum: "२, ११", luckyColor: "पांढरा व चंदेरी", luckyDir: "उत्तर-पश्चिम", remedy: "सोमवारी महादेवाला जलाभिषेक करावा व 'ॐ नमः शिवाय' जप करावा.", scores: { career: 83, finance: 86, love: 92, health: 81 },
       daily: "आज मनाला शांतता लाभेल आणि घरातील वातावरण प्रसन्न राहील. आई-वडिलांच्या आशीर्वादाने महत्त्वाचे काम पूर्ण होईल.",
       weekly: "या आठवड्यात भावनिक स्थैर्य लाभेल. कामाच्या ठिकाणी सहकाऱ्यांची उत्तम साथ मिळेल.",
       monthly: "या महिन्यात घरगुती सजावट किंवा नवीन वस्तूंची खरेदी कराल. वैवाहिक जीवनात गोडवा वाढेल.",
       yearly: "२०२६-२७ हे वर्ष कर्क राशीसाठी कौटुंबिक समाधान आणि सामाजिक प्रतिष्ठा वाढवणारे ठरेल." },
  5: { luckyNum: "१, १९", luckyColor: "सोनेरी व तांबडा", luckyDir: "पूर्व", remedy: "दररोज सकाळी सूर्याला अर्घ्य द्यावे व आदित्यहृदय स्तोत्र वाचावे.", scores: { career: 92, finance: 87, love: 84, health: 88 },
       daily: "आज तुमचा आत्मविश्वास शिखरावर राहील. वरिष्ठ अधिकारी तुमच्या कामावर खूश होतील.",
       weekly: "या आठवड्यात मान-सन्मान आणि अधिकारप्राप्तीचे योग आहेत. सामाजिक कार्यात तुमचा सहभाग वाढेल.",
       monthly: "हा महिना नेतृत्व करण्याची संधी देईल. व्यवसायात मोठे करार यशस्वी होतील.",
       yearly: "२०२६-२७ या वर्षात सिंह राशीला करिअरमध्ये मोठी झेप घेता येईल. उच्च पद प्राप्तीचे योग आहेत." },
  6: { luckyNum: "५, २३", luckyColor: "हिरवा व निळा", luckyDir: "उत्तर", remedy: "बुधवारी विष्णू सहस्रनाम पठण करावे व गायीला हिरवा चारा द्यावा.", scores: { career: 89, finance: 88, love: 83, health: 86 },
       daily: "आज कामाचे अचूक नियोजन केल्यामुळे सर्व कामे वेळेत पूर्ण होतील. आर्थिक व्यवहारात लाभ होईल.",
       weekly: "या आठवड्यात स्पर्धा परीक्षा आणि नोकरीच्या शोधात असलेल्यांना शुभ वार्ता मिळेल.",
       monthly: "या महिन्यात आरोग्य सुधारेल आणि जुन्या आजारांपासून मुक्ती मिळेल. गुंतवणुकीतून चांगला परतावा मिळेल.",
       yearly: "२०२६-२७ हे वर्ष कन्या राशीसाठी शिस्तबद्ध प्रगती आणि आर्थिक समृद्धीचे राहील." },
  7: { luckyNum: "६, २४", luckyColor: "गुलाबी व पांढरा", luckyDir: "पश्चिम", remedy: "शुक्रवारी देवी लक्ष्मीची पूजा करावी व सुगंधी अत्तर अर्पण करावे.", scores: { career: 86, finance: 85, love: 93, health: 84 },
       daily: "आज जोडीदारासोबत उत्तम वेळ घालवाल. भागीदारीतील व्यवसायात चांगला नफा होईल.",
       weekly: "या आठवड्यात सामाजिक आणि कौटुंबिक कार्यक्रमांत सहभागी व्हाल. कला क्षेत्रातील व्यक्तींना नवीन संधी मिळतील.",
       monthly: "हा महिना नातेसंबंध दृढ करणारा आणि आर्थिक समतोल साधणारा ठरेल. परदेश व्यवहारात यश मिळेल.",
       yearly: "२०२६-२७ या वर्षात तूळ राशीला वैवाहिक सौख्य, भागीदारीत यश आणि जीवनशैलीत सकारात्मक बदल अनुभवता येतील." },
  8: { luckyNum: "९, २७", luckyColor: "गडद लाल व मरून", luckyDir: "दक्षिण", remedy: "मंगळवारी संकटमोचन हनुमान अष्टक वाचावे.", scores: { career: 87, finance: 84, love: 81, health: 83 },
       daily: "आज गुप्त शत्रूंवर मात कराल आणि तुमच्या जिद्दीने कठीण काम पूर्ण कराल.",
       weekly: "या आठवड्यात संशोधन, तांत्रिक आणि वैद्यकीय क्षेत्रातील लोकांना मोठे यश लाभेल.",
       monthly: "या महिन्यात अचानक धनलाभ किंवा वडिलोपार्जित मालमत्तेतून फायदा होण्याचे संकेत आहेत.",
       yearly: "२०२६-२७ हे वर्ष वृश्चिक राशीसाठी परिवर्तनकारी आणि यशाचे ठरेल. स्वतःच्या सामर्थ्याची जाणीव होईल." },
  9: { luckyNum: "३, २१", luckyColor: "पिवळा व केशरी", luckyDir: "ईशान्य", remedy: "गुरुवारी भगवान विष्णूंना पिवळी फुले अर्पण करावीत व गुरुचरित्राचे पारायण करावे.", scores: { career: 90, finance: 89, love: 87, health: 88 },
       daily: "आज भाग्याची उत्तम साथ लाभेल. धार्मिक कार्यात मन रमेल आणि शुभ समाचार मिळेल.",
       weekly: "या आठवड्यात उच्च शिक्षण आणि लांबच्या प्रवासाचे योग आहेत. ज्येष्ठांचे मार्गदर्शन लाभेल.",
       monthly: "हा महिना भाग्योदयाचा ठरेल. नोकरी-व्यवसायात नवीन संधी चालून येतील.",
       yearly: "२०२६-२७ हे वर्ष धनु राशीसाठी ज्ञान, धर्म आणि आर्थिक समृद्धीचे राहील." },
  10: { luckyNum: "८, २६", luckyColor: "निळा व काळा", luckyDir: "पश्चिम", remedy: "शनिवारी शनि मंदिरात तिळाच्या तेलाचा दिवा लावावा.", scores: { career: 93, finance: 88, love: 80, health: 84 },
       daily: "आज तुमच्या मेहनतीचे आणि चिकाटीचे गोड फळ मिळेल. कामाच्या ठिकाणी तुमचा मान वाढेल.",
       weekly: "या आठवड्यात जमीन, बांधकाम आणि प्रशासकीय कामांत चांगले यश मिळेल.",
       monthly: "या महिन्यात आर्थिक बचत वाढेल आणि जुनी देणी फिटतील. कुटुंबाची जबाबदारी उत्तम पार पाडाल.",
       yearly: "२०२६-२७ या वर्षात मकर राशीला स्थिरता, दीर्घकालीन गुंतवणुकीतून लाभ आणि करिअरमध्ये भक्कम स्थान मिळेल." },
  11: { luckyNum: "८, १७", luckyColor: "आकाशी निळा व जांभळा", luckyDir: "पश्चिम", remedy: "शनिवारी गरजूंना अन्नदान करावे व 'ॐ शं शनैश्चराय नमः' जप करावा.", scores: { career: 89, finance: 91, love: 85, health: 83 },
       daily: "आज मित्रपरिवाराकडून मोठी मदत मिळेल. नवीन कल्पनांवर काम सुरू करण्यासाठी उत्तम दिवस आहे.",
       weekly: "या आठवड्यात आर्थिक उत्पन्नाचे नवीन स्रोत निर्माण होतील. समाजात तुमची लोकप्रियता वाढेल.",
       monthly: "हा महिना इच्छापूर्तीचा ठरेल. तांत्रिक व आयटी क्षेत्रातील व्यक्तींना मोठी संधी मिळेल.",
       yearly: "२०२६-२७ हे वर्ष कुंभ राशीसाठी नवीन प्रयोग, आर्थिक भरभराट आणि सामाजिक नेतृत्वाचे राहील." },
  12: { luckyNum: "३, १२", luckyColor: "पिवळा व पांढरा", luckyDir: "ईशान्य", remedy: "गुरुवारी केळीच्या झाडाची पूजा करावी व श्री दत्तात्रेयांचे स्मरण करावे.", scores: { career: 86, finance: 84, love: 90, health: 85 },
       daily: "आज आध्यात्मिक शांतता आणि सर्जनशील कामांत यश मिळेल. परदेशाशी संबंधित कामांत प्रगती होईल.",
       weekly: "या आठवड्यात कौटुंबिक सौख्य आणि मानसिक समाधान लाभेल. कला व शिक्षण क्षेत्रात सन्मान मिळेल.",
       monthly: "या महिन्यात अनावश्यक खर्चावर नियंत्रण ठेवावे. जोडीदाराच्या सल्ल्याने घेतलेले निर्णय फायदेशीर ठरतील.",
       yearly: "२०२६-२७ या वर्षात मीन राशीला आध्यात्मिक उन्नती, कौटुंबिक आनंद आणि करिअरमध्ये स्थिर प्रगती लाभेल." }
};

function renderRashiPills() {
  const bar = document.getElementById("rashiPillsBar");
  const selectedId = parseInt(document.getElementById("rashiSelector").value, 10);
  bar.innerHTML = RASHIS.map(r => {
    const active = r.id === selectedId;
    return `<button type="button" onclick="selectRashiPill(${r.id})" class="px-2 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${active ? 'bg-red-900 text-white border-red-950 shadow' : 'bg-amber-50 text-amber-950 border-amber-300 hover:bg-amber-100'}">${r.mr}</button>`;
  }).join("");
}

function selectRashiPill(id) {
  document.getElementById("rashiSelector").value = String(id);
  renderRashiPills();
  renderHoroscope();
}

function onManualRashiSelect() {
  renderRashiPills();
  renderHoroscope();
}

function setRashiBasis(basis) {
  currentRashiBasis = basis;
  document.getElementById("rashiBasisMoon").className = basis === "moon"
    ? "px-3 py-1 rounded-lg text-xs font-bold bg-amber-800 text-white shadow cursor-pointer"
    : "px-3 py-1 rounded-lg text-xs font-bold text-amber-950 cursor-pointer";
  document.getElementById("rashiBasisLagna").className = basis === "lagna"
    ? "px-3 py-1 rounded-lg text-xs font-bold bg-amber-800 text-white shadow cursor-pointer"
    : "px-3 py-1 rounded-lg text-xs font-bold text-amber-950 cursor-pointer";

  if (currentKundaliData) {
    const rId = basis === "moon" ? currentKundaliData.moonObj.rashiNum : currentKundaliData.lagnaRashiNum;
    document.getElementById("rashiSelector").value = String(rId);
    renderRashiPills();
    renderHoroscope();
  }
}

function switchHoroscopePeriod(period) {
  currentHoroscopePeriod = period;
  ["daily", "weekly", "monthly", "yearly"].forEach(p => {
    const btn = document.getElementById(`sub-${p}`);
    if (p === period) {
      btn.className = "px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-red-900 text-white shadow cursor-pointer";
    } else {
      btn.className = "px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-amber-100 text-amber-950 hover:bg-amber-200 cursor-pointer";
    }
  });
  renderHoroscope();
}

function renderHoroscope() {
  const rId = parseInt(document.getElementById("rashiSelector").value, 10) || 1;
  const rObj = RASHIS[rId - 1];
  const hData = HOROSCOPE_DATA[rId];
  const periodLabels = {
    daily: `☀️ आजचे दैनिक राशिभविष्य (${formatDateMr(Date.now())})`,
    weekly: "📅 साप्ताहिक राशिभविष्य (चालू आठवडा)",
    monthly: `🌙 मासिक राशिभविष्य (${MONTHS_MR[new Date().getMonth()]} ${new Date().getFullYear()})`,
    yearly: "✨ वार्षिक राशिभविष्य (वर्ष २०२६-२७)"
  };

  document.getElementById("horoscopeDisplayContainer").innerHTML = `
    <div class="p-5 rounded-2xl bg-gradient-to-br from-amber-50 via-white to-orange-50 border-2 border-amber-300 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-200 pb-3">
        <div>
          <span class="text-xs font-bold text-amber-800 uppercase">${periodLabels[currentHoroscopePeriod]}</span>
          <h4 class="text-xl sm:text-2xl font-extrabold text-red-950">${rObj.mr} राशी (${rObj.en}) — स्वामी: ${rObj.lord}</h4>
        </div>
        <div class="flex flex-wrap gap-2 text-xs font-bold">
          <span class="px-3 py-1 rounded-full bg-amber-100 text-amber-950 border border-amber-300">शुभ अंक: ${hData.luckyNum}</span>
          <span class="px-3 py-1 rounded-full bg-amber-100 text-amber-950 border border-amber-300">शुभ रंग: ${hData.luckyColor}</span>
          <span class="px-3 py-1 rounded-full bg-amber-100 text-amber-950 border border-amber-300">शुभ दिशा: ${hData.luckyDir}</span>
        </div>
      </div>

      <p class="text-base text-slate-800 leading-relaxed font-medium">${hData[currentHoroscopePeriod]}</p>

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
        <div class="p-3 rounded-xl bg-white border border-amber-200">
          <div class="text-xs font-bold text-slate-600">करिअर व व्यवसाय</div>
          <div class="text-lg font-extrabold text-emerald-700">${hData.scores.career}%</div>
        </div>
        <div class="p-3 rounded-xl bg-white border border-amber-200">
          <div class="text-xs font-bold text-slate-600">आर्थिक लाभ</div>
          <div class="text-lg font-extrabold text-amber-700">${hData.scores.finance}%</div>
        </div>
        <div class="p-3 rounded-xl bg-white border border-amber-200">
          <div class="text-xs font-bold text-slate-600">प्रेम व कुटुंब</div>
          <div class="text-lg font-extrabold text-rose-700">${hData.scores.love}%</div>
        </div>
        <div class="p-3 rounded-xl bg-white border border-amber-200">
          <div class="text-xs font-bold text-slate-600">आरोग्य व ऊर्जा</div>
          <div class="text-lg font-extrabold text-blue-700">${hData.scores.health}%</div>
        </div>
      </div>

      <div class="p-3.5 rounded-xl bg-amber-100/70 border border-amber-300 text-xs sm:text-sm text-amber-950">
        <strong>🙏 विशेष ज्योतिषीय उपाय:</strong> ${hData.remedy}
      </div>
    </div>
  `;
}

// =========================================================================
// 7. 36 GUN MILAN (ASHTAKOOTA MARRIAGE MATCHING ENGINE)
// =========================================================================
function calculateAshtakoot(boy, girl) {
  const bRashi = boy.moonObj.rashiNum;
  const gRashi = girl.moonObj.rashiNum;
  const bNak = boy.moonObj.nakIdx;
  const gNak = girl.moonObj.nakIdx;

  // 1. Varna (Max 1)
  const varnaRank = { "ब्राह्मण": 4, "क्षत्रिय": 3, "वैश्य": 2, "शूद्र": 1 };
  const varnaPts = varnaRank[boy.avakhada.varna] >= varnaRank[girl.avakhada.varna] ? 1 : 0;

  // 2. Vashya (Max 2)
  const vashyaPts = boy.avakhada.vashya === girl.avakhada.vashya ? 2 : 1;

  // 3. Tara (Max 3)
  const distBtoG = ((gNak - bNak + 27) % 27) + 1;
  const distGtoB = ((bNak - gNak + 27) % 27) + 1;
  const tara1 = [3, 5, 7].includes(distBtoG % 9);
  const tara2 = [3, 5, 7].includes(distGtoB % 9);
  const taraPts = (!tara1 && !tara2) ? 3 : ((tara1 && tara2) ? 0 : 1.5);

  // 4. Yoni (Max 4)
  const y1 = boy.moonObj.nakshatra.yoniIdx;
  const y2 = girl.moonObj.nakshatra.yoniIdx;
  const enemyPairs = [[0, 8], [1, 13], [2, 11], [3, 12], [4, 10], [5, 6], [7, 9]];
  const isYoniEnemy = enemyPairs.some(([a, b]) => (y1 === a && y2 === b) || (y1 === b && y2 === a));
  const yoniPts = y1 === y2 ? 4 : (isYoniEnemy ? 0 : 2.5);

  // 5. Graha Maitri (Max 5)
  const bLord = boy.moonObj.rashi.lord;
  const gLord = girl.moonObj.rashi.lord;
  const friendsMap = {
    "सूर्य": ["चंद्र", "मंगळ", "गुरू"],
    "चंद्र": ["सूर्य", "बुध"],
    "मंगळ": ["सूर्य", "चंद्र", "गुरू"],
    "बुध": ["सूर्य", "शुक्र"],
    "गुरू": ["सूर्य", "चंद्र", "मंगळ"],
    "शुक्र": ["बुध", "शनि"],
    "शनि": ["बुध", "शुक्र"]
  };
  let maitriPts = 3;
  if (bLord === gLord) maitriPts = 5;
  else if (friendsMap[bLord]?.includes(gLord) && friendsMap[gLord]?.includes(bLord)) maitriPts = 5;
  else if (friendsMap[bLord]?.includes(gLord) || friendsMap[gLord]?.includes(bLord)) maitriPts = 4;
  else maitriPts = 1;

  // 6. Gana (Max 6)
  const bGan = boy.avakhada.gan;
  const gGan = girl.avakhada.gan;
  let ganPts = 0;
  if (bGan === gGan) ganPts = 6;
  else if ((bGan === "देव" && gGan === "मनुष्य") || (bGan === "मनुष्य" && gGan === "देव")) ganPts = 5;
  else if (bGan === "राक्षस" && gGan === "मनुष्य") ganPts = 1;
  else ganPts = 0;

  // 7. Bhakoot (Max 7)
  const relPos = ((gRashi - bRashi + 12) % 12) + 1;
  const badBhakoot = [2, 12, 5, 9, 6, 8].includes(relPos);
  const bhakootPts = badBhakoot ? 0 : 7;

  // 8. Nadi (Max 8)
  const bNadi = boy.avakhada.nadi;
  const gNadi = girl.avakhada.nadi;
  const nadiPts = bNadi !== gNadi ? 8 : 0;

  const total = varnaPts + vashyaPts + taraPts + yoniPts + maitriPts + ganPts + bhakootPts + nadiPts;

  return {
    total,
    kootas: [
      { name: "१. वर्ण (Varna)", boyVal: boy.avakhada.varna, girlVal: girl.avakhada.varna, max: 1, got: varnaPts, desc: "आध्यात्मिक व मानसिक सुसंगतता" },
      { name: "२. वश्य (Vashya)", boyVal: boy.avakhada.vashya, girlVal: girl.avakhada.vashya, max: 2, got: vashyaPts, desc: "परस्पर आकर्षण व सामंजस्य" },
      { name: "३. तारा (Tara)", boyVal: boy.avakhada.nakshatra, girlVal: girl.avakhada.nakshatra, max: 3, got: taraPts, desc: "नशीब, आरोग्य व आयुष्य वृद्धी" },
      { name: "४. योनी (Yoni)", boyVal: boy.avakhada.yoni, girlVal: girl.avakhada.yoni, max: 4, got: yoniPts, desc: "स्वभाव व वैवाहिक जवळीक" },
      { name: "५. ग्रहमैत्री (Maitri)", boyVal: bLord, girlVal: gLord, max: 5, got: maitriPts, desc: "वैचारिक मैत्री व निर्णयक्षमता" },
      { name: "६. गण (Gana)", boyVal: bGan, girlVal: gGan, max: 6, got: ganPts, desc: "स्वभाव, संस्कार व दैनंदिन आचरण" },
      { name: "७. भकूट (Bhakoot)", boyVal: boy.avakhada.rashi, girlVal: girl.avakhada.rashi, max: 7, got: bhakootPts, desc: "कौटुंबिक समृद्धी व संतान सौख्य" },
      { name: "८. नाडी (Nadi)", boyVal: bNadi, girlVal: gNadi, max: 8, got: nadiPts, desc: "आरोग्य, वंशवृद्धी व आनुवंशिक सुसंगतता" }
    ],
    nadiDosha: nadiPts === 0,
    bhakootDosha: bhakootPts === 0,
    ganDosha: ganPts === 0
  };
}

function handleGunMilanSubmit(e) {
  e.preventDefault();
  runGunMilan();
  showToast("✅ ३६ गुण मिलन यशस्वीरित्या पूर्ण झाले!");
}

function runGunMilan() {
  const boy = computePersonChart(
    document.getElementById("boyName").value.trim() || "वर",
    "पुरुष",
    document.getElementById("boyDob").value,
    parseInt(document.getElementById("boyHour").value, 10),
    parseInt(document.getElementById("boyMinute").value, 10),
    document.getElementById("boyAmPm").value,
    document.getElementById("boyCity").options[document.getElementById("boyCity").selectedIndex].text,
    parseFloat(document.getElementById("boyLat").value) || 18.5204,
    parseFloat(document.getElementById("boyLon").value) || 73.8567
  );

  const girl = computePersonChart(
    document.getElementById("girlName").value.trim() || "वधू",
    "स्त्री",
    document.getElementById("girlDob").value,
    parseInt(document.getElementById("girlHour").value, 10),
    parseInt(document.getElementById("girlMinute").value, 10),
    document.getElementById("girlAmPm").value,
    document.getElementById("girlCity").options[document.getElementById("girlCity").selectedIndex].text,
    parseFloat(document.getElementById("girlLat").value) || 19.0760,
    parseFloat(document.getElementById("girlLon").value) || 72.8777
  );

  const res = calculateAshtakoot(boy, girl);
  let verdict = "उत्तम जुळणी (विवाहासाठी अत्यंत शुभ)";
  let verdictColor = "from-emerald-700 to-teal-800";
  if (res.total < 18) {
    verdict = "कमी गुण (१८ पेक्षा कमी • विशेष ज्योतिष सल्ला आवश्यक)";
    verdictColor = "from-red-800 to-rose-900";
  } else if (res.total < 25) {
    verdict = "मध्यम / चांगली जुळणी (विवाहासाठी अनुकूल)";
    verdictColor = "from-amber-700 to-orange-800";
  }

  document.getElementById("gunMilanResultContainer").innerHTML = `
    <!-- Score Banner -->
    <div class="p-5 rounded-2xl bg-gradient-to-r ${verdictColor} text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-4">
      <div>
        <div class="text-xs uppercase tracking-wider text-amber-200 font-bold">अष्टकूट विवाह गुणमिलन निकाल</div>
        <h4 class="text-xl sm:text-2xl font-extrabold mt-0.5">${boy.name} आणि ${girl.name}</h4>
        <p class="text-sm text-amber-100 mt-1">${verdict}</p>
      </div>
      <div class="bg-white/15 backdrop-blur-sm border-2 border-amber-300 rounded-2xl px-6 py-3 text-center shrink-0">
        <div class="text-xs text-amber-200 font-bold">एकूण प्राप्त गुण</div>
        <div class="text-3xl sm:text-4xl font-extrabold text-white">${res.total} <span class="text-lg font-semibold">/ ३६</span></div>
      </div>
    </div>

    <!-- Ashtakoot Table -->
    <div class="overflow-x-auto">
      <table class="vedic-table">
        <thead>
          <tr>
            <th>अष्टकूट घटक</th>
            <th>वर (${boy.name})</th>
            <th>वधू (${girl.name})</th>
            <th>कमाल गुण</th>
            <th>प्राप्त गुण</th>
            <th>महत्त्व</th>
          </tr>
        </thead>
        <tbody>
          ${res.kootas.map(k => `
            <tr>
              <td class="font-bold text-red-950">${k.name}</td>
              <td>${k.boyVal}</td>
              <td>${k.girlVal}</td>
              <td>${k.max}</td>
              <td class="font-extrabold ${k.got === 0 ? 'text-red-700' : 'text-emerald-700'}">${k.got}</td>
              <td class="text-xs text-slate-700">${k.desc}</td>
            </tr>
          `).join("")}
          <tr class="bg-amber-200/80 font-extrabold text-red-950">
            <td colspan="3">एकूण अष्टकूट गुण (Total Ashtakoot Score)</td>
            <td>३६</td>
            <td class="text-base">${res.total}</td>
            <td>${res.total >= 18 ? '✅ विवाह संमत' : '⚠️ सल्ला आवश्यक'}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Dosha & Mangal Comparison -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="p-4 rounded-xl bg-amber-50 border border-amber-300">
        <h5 class="font-extrabold text-red-950 mb-1">🛡️ नाडी, भकूट व गण दोष तपासणी</h5>
        <ul class="text-xs sm:text-sm space-y-1 text-slate-800">
          <li>• <strong>नाडी दोष:</strong> ${res.nadiDosha ? "<span class='text-red-700 font-bold'>उपस्थित (दोघांची नाडी एकच आहे; चरण/राशी वेगळी असल्यास परिहार होतो)</span>" : "<span class='text-emerald-700 font-bold'>नाही (अत्यंत शुभ)</span>"}</li>
          <li>• <strong>भकूट दोष:</strong> ${res.bhakootDosha ? "<span class='text-amber-800 font-bold'>उपस्थित (राशी स्वामी मित्र असल्यास दोष परिहार होतो)</span>" : "<span class='text-emerald-700 font-bold'>नाही (कौटुंबिक सौख्यास उत्तम)</span>"}</li>
          <li>• <strong>गण दोष:</strong> ${res.ganDosha ? "<span class='text-amber-800 font-bold'>उपस्थित (ग्रहमैत्री उत्तम असल्यास सामंजस्य राहते)</span>" : "<span class='text-emerald-700 font-bold'>नाही (स्वभाव जुळणारे)</span>"}</li>
        </ul>
      </div>

      <div class="p-4 rounded-xl bg-amber-50 border border-amber-300">
        <h5 class="font-extrabold text-red-950 mb-1">🔥 वर-वधू मंगळ दोष तुलना</h5>
        <p class="text-xs sm:text-sm text-slate-800">
          • <strong>वर (${boy.name}):</strong> ${boy.isManglik ? "मंगळ दोष उपस्थित" : "मंगळ दोष नाही"} (मंगळ ${boy.marsObj.lagnaHouse} व्या स्थानी)<br/>
          • <strong>वधू (${girl.name}):</strong> ${girl.isManglik ? "मंगळ दोष उपस्थित" : "मंगळ दोष नाही"} (मंगळ ${girl.marsObj.lagnaHouse} व्या स्थानी)<br/>
          <strong>निष्कर्ष:</strong> ${boy.isManglik === girl.isManglik ? "<span class='text-emerald-700 font-bold'>दोघांची मंगळ स्थिती समान असल्याने उत्तम संतुलन आहे.</span>" : "<span class='text-amber-800 font-bold'>एका पत्रिकेत मंगळ असल्याने मंगळ शांती / कुंभ विवाह विधीचा विचार करावा.</span>"}
        </p>
      </div>
    </div>
  `;
}

function copyMainToMatch(target) {
  if (!currentKundaliData) return;
  const d = currentKundaliData;
  document.getElementById(`${target}Name`).value = d.name;
  document.getElementById(`${target}Dob`).value = `${d.year}-${String(d.month).padStart(2, "0")}-${String(d.day).padStart(2, "0")}`;
  document.getElementById(`${target}Hour`).value = String(d.hour12);
  document.getElementById(`${target}Minute`).value = String(d.minute);
  document.getElementById(`${target}AmPm`).value = d.ampm;
  document.getElementById(`${target}Lat`).value = d.lat;
  document.getElementById(`${target}Lon`).value = d.lon;
  runGunMilan();
  showToast(`📥 मुख्य कुंडलीचा तपशील '${target === "boy" ? "वर" : "वधू"}' विभागात भरला आहे.`);
}

function onMatchCityChange(target) {
  const key = document.getElementById(`${target}City`).value;
  if (CITIES[key]) {
    document.getElementById(`${target}Lat`).value = CITIES[key].lat;
    document.getElementById(`${target}Lon`).value = CITIES[key].lon;
  }
}

// =========================================================================
// 8. UI CONTROLS & INITIALIZATION
// =========================================================================
function updateAllViews() {
  const data = buildKundaliModel();
  currentKundaliData = data;

  document.getElementById("bannerName").textContent = `${data.name} (${data.gender})`;
  document.getElementById("bannerSub").textContent = `जन्म तारीख: ${data.formattedDate} • वेळ: ${data.formattedTime} • ठिकाण: ${data.placeName}`;
  document.getElementById("badgeLagna").textContent = data.lagnaRashi.mr;
  document.getElementById("badgeRashi").textContent = data.moonObj.rashi.mr;
  document.getElementById("badgeNakshatra").textContent = `${data.moonObj.nakshatra.name} (${data.moonObj.charan})`;

  const nowTs = Date.now();
  const activeMaha = data.mahadashas.find(m => nowTs >= m.start && nowTs <= m.end) || data.mahadashas[0];
  document.getElementById("badgeDasha").textContent = `${activeMaha.lord} महादशा`;

  renderBasicAndPanchang(data);
  renderAllCharts(data);
  renderPlanetsTable(data);
  renderDashaTable(data);
  renderDoshaAndRemedies(data);
  renderPredictions(data);

  const rId = currentRashiBasis === "moon" ? data.moonObj.rashiNum : data.lagnaRashiNum;
  document.getElementById("rashiSelector").value = String(rId);
  renderRashiPills();
  renderHoroscope();
}

function handleFormSubmit(e) {
  e.preventDefault();
  updateAllViews();
  showToast("✨ जन्मकुंडली अचूकरीत्या तयार झाली आहे!");
}

function onCityChange() {
  const cityKey = document.getElementById("citySelect").value;
  if (CITIES[cityKey]) {
    document.getElementById("placeName").value = CITIES[cityKey].name;
    document.getElementById("latitude").value = CITIES[cityKey].lat;
    document.getElementById("longitude").value = CITIES[cityKey].lon;
  }
}

function resetForm() {
  document.getElementById("fullName").value = "";
  document.getElementById("gender").value = "पुरुष";
  document.getElementById("dob").value = "1995-01-01";
  document.getElementById("birthHour").value = "6";
  document.getElementById("birthMinute").value = "30";
  document.getElementById("birthAmPm").value = "AM";
  document.getElementById("citySelect").value = "Pune";
  onCityChange();
  updateAllViews();
  showToast("🔄 नवीन कुंडलीसाठी फॉर्म रिसेट केला आहे.");
}

function switchTab(tabId, scrollToNav = false) {
  document.querySelectorAll(".tab-panel").forEach(el => el.classList.add("hidden"));
  document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
  document.getElementById(tabId).classList.remove("hidden");
  const activeBtn = document.getElementById(`btn-${tabId}`);
  if (activeBtn) {
    activeBtn.classList.add("active");
    activeBtn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }
  if (scrollToNav) {
    const navEl = document.getElementById("mainTabNav");
    if (navEl) navEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function setChartStyle(style) {
  currentChartStyle = style;
  const northBtn = document.getElementById("styleNorthBtn");
  const southBtn = document.getElementById("styleSouthBtn");

  if (style === "north") {
    northBtn.className = "px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold bg-amber-800 text-white shadow transition cursor-pointer";
    southBtn.className = "px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold text-amber-950 transition cursor-pointer";
  } else {
    southBtn.className = "px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold bg-amber-800 text-white shadow transition cursor-pointer";
    northBtn.className = "px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold text-amber-950 transition cursor-pointer";
  }

  if (currentKundaliData) {
    renderAllCharts(currentKundaliData);
  }
}

function populateTimeDropdowns() {
  const hourIds = ["birthHour", "boyHour", "girlHour"];
  const minIds = ["birthMinute", "boyMinute", "girlMinute"];

  hourIds.forEach((id, idx) => {
    const sel = document.getElementById(id);
    if (!sel) return;
    for (let h = 1; h <= 12; h++) {
      const opt = document.createElement("option");
      opt.value = String(h);
      opt.textContent = String(h).padStart(2, "0");
      if ((idx === 0 && h === 8) || (idx === 1 && h === 8) || (idx === 2 && h === 4)) opt.selected = true;
      sel.appendChild(opt);
    }
  });

  minIds.forEach((id, idx) => {
    const sel = document.getElementById(id);
    if (!sel) return;
    for (let m = 0; m < 60; m++) {
      const opt = document.createElement("option");
      opt.value = String(m);
      opt.textContent = String(m).padStart(2, "0");
      if ((idx === 0 && m === 30) || (idx === 1 && m === 30) || (idx === 2 && m === 15)) opt.selected = true;
      sel.appendChild(opt);
    }
  });
}

window.addEventListener("DOMContentLoaded", () => {
  populateTimeDropdowns();
  try {
    const savedTheme = localStorage.getItem("vedic_theme");
    if (savedTheme) setReadingTheme(savedTheme);
  } catch (e) {}
  updateAllViews();
  runGunMilan();
});
