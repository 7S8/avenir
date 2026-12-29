/* AVENIR 2027, design preview: texts in both languages, menu, active section. */
{
const MARK = "M320.5 153L263 257.5L266.8 272.5L319.5 176.5L336.5 211.5L343 203ZM388.5 273.5L353.5 198.5L334 228L318 201.5L276 278.5L294.6 264.5L318.2 222.5L332.6 246L352 219.5L375.5 268ZM257.3 267.5L214 345.5H251L279.5 296.2C300 286.5 325 275 351.3 265C342 260 335 255.2 325 255.2C318 255.2 313 257.5 304 264.2L266.5 294.3ZM350.3 273.3L387.2 345.5H425.5L393 283.2C382 276 368 271.2 350.3 273.3Z";
const WORD = "M168.3 374.3L140 435.4H151.3L158.4 420.6H188.4L195.5 435.4H207L178.9 374.3ZM173.6 386.6L184 411.3H162.7ZM192 357.3L228 435.4H233.8L267 374.3H255.6L232.4 420.5L203.8 357.3ZM323.8 307.8L261.2 401.6L241.6 435.4H251.2L322.4 328.2L342.5 358H355.2ZM299.6 374.3H326.3V383.8H293ZM292.3 384.6L281.2 400.6V435.4H326.7V425.7H292.3V409.1H322.8V399.8H292.3ZM342.4 374.3V435.4H353.4V393.2L386.6 435.4H396.7V374.3H386V416L352.2 374.3ZM415.4 374.3H426.6V435.4H415.4ZM446 374.3V435.4H457V413.8H470.2L485.8 435.4H498.4L482.9 413C491.8 409.8 496.9 403.2 496.9 393.8C496.9 381.6 487.8 374.3 473 374.3ZM457 384H472.5C481 384 485.7 387.5 485.7 394C485.7 400.5 481 404.3 472.5 404.3H457Z";

// From the SPACE catalogue in js/content.js
const DEADLINES = [
  ["Yale Young Global Scholars 2027","2027-01-06","Summer program, USA","Летняя программа, США"],
  ["The Earth Prize 2027","2027-01-10","Competition, Online","Конкурс, Онлайн"],
  ["Diamond Challenge 2027","2027-01-14","Competition, USA","Конкурс, США"],
  ["Stipendium Hungaricum 2027/28","2027-02-01","Scholarship, Hungary","Стипендия, Венгрия"],
  ["Space Settlement Contest 2027","2027-02-15","Competition, Online","Конкурс, Онлайн"],
  ["Brunei Government Scholarship 2027/28","2027-02-15","Scholarship, Brunei","Стипендия, Бруней"],
  ["Summer Science Program 2027","2027-02-17","Summer program, USA","Летняя программа, США"],
  ["Canada/USA Mathcamp 2027","2027-02-17","Summer program, USA","Летняя программа, США"],
  ["GENIUS Olympiad 2027","2027-03-01","Olympiad, USA","Олимпиада, США"],
  ["Technovation Challenge 2027","2027-03-11","Competition, Online","Конкурс, Онлайн"],
  ["CERN Beamline for Schools 2027","2027-03-12","Competition, Switzerland","Конкурс, Швейцария"],
  ["IAAC 2027","2027-03-14","Olympiad, Online","Олимпиада, Онлайн"],
];

const RU = {
  skip: "К содержанию", signin: "Войти", join: "Присоединиться", menu: "Меню",
  "nav.products": "Продукты", "nav.about": "О нас", "nav.projects": "Проекты", "nav.chapters": "Отделения", "nav.partners": "Партнёрам",
  "hero.one": "Стройте своё будущее.", "hero.two": "Оставьте свой след.",
  "hero.text": "AVENIR — глобальная экосистема, которая соединяет целеустремлённых молодых людей с возможностями, сообществами и ресурсами, чтобы их идеи приносили реальный результат.",
  "hero.cta": "Открыть AVENIR", "hero.about": "О нас",
  open: "Уже открыт", soon: "В разработке", now: "Уже доступно",
  "space.short": "Находите возможности", "pulse.short": "Идеи, люди и разговоры", "vision.short": "Превращайте идеи в результат",
  "eco.title": "Экосистема AVENIR", "eco.text": "Три связанных продукта: находите возможности, знакомьтесь с людьми и показывайте свои проекты.",
  "space.tag": "Находите возможности. Стройте своё будущее.", "space.text": "Пространство, где вы находите возможности и развиваете свой профессиональный профиль.", "space.cta": "Открыть SPACE",
  "f.programs": "Стипендии и летние программы", "f.comps": "Конкурсы и олимпиады", "f.track": "Фильтры, сохранённое и личный трекер",
  "f.intern": "Стажировки", "f.fellow": "Программы fellowship", "f.edu": "Учебные материалы", "f.folio": "Личное портфолио",
  next: "Ближайшие дедлайны", checked: "Даты проверены 25 декабря 2026",
  "values.title": "Наши ценности", v1: "Доступность", "v1.text": "Делаем возможности доступнее.", v2: "Связи", "v2.text": "Объединяем целеустремлённых людей.", v3: "Результат", "v3.text": "Помогаем идеям становиться настоящими проектами.",
  note: "Предпросмотр дизайна, этап 1. Остальные разделы изменятся после согласования.",
};

const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
$("#mark").setAttribute("d", MARK);
$("#word").setAttribute("d", WORD);
const EN = { menu: "Menu" };
all("[data-t]").forEach(e => { EN[e.dataset.t] = e.textContent; });

function deadlines(lang) {
  const now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const day = s => { const [y, m, d] = s.split("-"); return new Date(y, m - 1, d); };
  const form = new Intl.DateTimeFormat(lang === "ru" ? "ru-RU" : "en-US", { day: "numeric", month: "short" });
  $("#deadlines").replaceChildren(...DEADLINES.filter(x => day(x[1]) >= today).slice(0, 4).map(([title, date, en, ru]) => {
    const li = document.createElement("li"), b = document.createElement("b"), t = document.createElement("time"), s = document.createElement("span");
    b.textContent = title; t.dateTime = date; t.textContent = form.format(day(date)); s.textContent = lang === "ru" ? ru : en;
    li.append(b, t, s);
    return li;
  }));
}

function speak(lang) {
  const words = lang === "ru" ? RU : EN;
  document.documentElement.lang = lang;
  all("[data-t]").forEach(e => { e.textContent = words[e.dataset.t]; });
  all("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  $(".burger").setAttribute("aria-label", words.menu);
  deadlines(lang);
  try { localStorage.setItem("avenir-preview-lang", lang); } catch {}
}
let first = new URLSearchParams(location.search).get("lang");
try { first ||= localStorage.getItem("avenir-preview-lang"); } catch {}
speak(first === "ru" ? "ru" : "en");
all("[data-lang]").forEach(b => b.addEventListener("click", () => speak(b.dataset.lang)));

const menu = $("#menu"), burger = $(".burger");
function toggle(open) {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  document.documentElement.style.overflow = open ? "hidden" : "";
}
burger.addEventListener("click", () => toggle(burger.getAttribute("aria-expanded") !== "true"));
menu.addEventListener("click", e => { if (e.target.closest("a")) toggle(false); });
addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("open")) { toggle(false); burger.focus(); } });
matchMedia("(min-width:1081px)").addEventListener("change", e => { if (e.matches) toggle(false); });

// The menu marks the section on screen
const parts = [["products", "products"], ["values", "about"]].map(([id, nav]) => [document.getElementById(id), nav]);
function here() {
  let now = "";
  for (const [part, nav] of parts) if (part.getBoundingClientRect().top < innerHeight * .4) now = nav;
  all("[data-nav]").forEach(a => a.dataset.nav === now ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
}
addEventListener("scroll", here, { passive: true });
addEventListener("resize", here);
here();
}
