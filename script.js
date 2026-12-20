/* =========================================================
   Pandas site — language switching + dynamic animations
   ========================================================= */

const I18N = {
  en: {
    doc_title: "Pandas — Gentle Giants of the Bamboo Forest",
    brand: "Pandas",
    nav_about: "About", nav_diet: "Diet", nav_life: "Daily life", nav_facts: "Facts", nav_protect: "Protect",
    hero_title: "Gentle Giants of the Bamboo Forest",
    hero_sub: "Meet the giant panda: what it eats, how it lives, and how we can help it thrive.",
    hero_btn: "Meet the panda",
    hero_hint: "Click the panda! 💚",
    about_title: "Who are pandas?",
    about_p1: "Giant pandas are bears that live in the misty mountains of central China. Their black-and-white coat is one of the most recognizable in the animal kingdom.",
    about_p2: "Scientists think the white fur helps them hide in snow and mist, while the dark patches help in shade and let pandas recognize each other.",
    chip1: "Home: the mountains of Sichuan, Shaanxi and Gansu",
    chip2: "Weight: up to 125 kg in the wild",
    chip3: "Lifespan: ~20 years in the wild, up to 30 in care",
    diet_title: "Bamboo, bamboo, bamboo!",
    diet_p: "Pandas are bears, yet almost all of their food is bamboo. Bamboo is low in energy, so pandas have to eat for most of the day.",
    stat1: "of the diet is bamboo",
    stat2: "hours of eating every day",
    stat3: "kg of bamboo a day",
    stat4: "pandas live in the wild",
    feed_title: "Feed the panda",
    feed_hint: "Tap a bamboo to feed it!",
    feed_count: "Eaten today: {n} / 38 kg",
    feed_full: "Full! The panda is taking a nap 😴",
    life_title: "A day in a panda's life",
    life_p: "Eating and resting fill most of the day, but pandas also love to play, roll around and climb trees.",
    life_eat: "Eating", life_sleep: "Resting", life_play: "Playing & climbing",
    facts_title: "Amazing facts",
    facts_hint: "Tap a card to flip it.",
    f1_t: "Tiny newborns", f1_b: "A newborn panda is pink, blind and weighs only about 100 grams — roughly 1/900 of its mother.",
    f2_t: "A sixth finger", f2_b: "Pandas have an enlarged wrist bone that works like a thumb and helps them grip bamboo.",
    f3_t: "No winter sleep", f3_b: "Pandas do not hibernate. They move up and down the mountain slopes to find fresh bamboo.",
    protect_title: "Let's protect them",
    protect_p: "In 2016 the giant panda moved from “Endangered” to “Vulnerable” thanks to conservation work. But its forests still need our care.",
    li1: "Protect bamboo forests", li2: "Support nature reserves", li3: "Tell others about pandas",
    footer: "Made with love for pandas 🐼"
  },

  ru: {
    doc_title: "Панды — добрые великаны бамбукового леса",
    brand: "Панды",
    nav_about: "О пандах", nav_diet: "Питание", nav_life: "Будни", nav_facts: "Факты", nav_protect: "Защита",
    hero_title: "Добрые великаны бамбукового леса",
    hero_sub: "Познакомьтесь с большой пандой: чем она питается, как живёт и как мы можем ей помочь.",
    hero_btn: "Познакомиться",
    hero_hint: "Нажми на панду! 💚",
    about_title: "Кто такие панды?",
    about_p1: "Большие панды — медведи, которые живут в туманных горах центрального Китая. Их чёрно-белый мех — один из самых узнаваемых в животном мире.",
    about_p2: "Учёные считают, что белый мех помогает прятаться в снегу и тумане, а тёмные пятна — в тени и при «общении» между пандами.",
    chip1: "Дом: горы Сычуани, Шэньси и Ганьсу",
    chip2: "Вес: до 125 кг в природе",
    chip3: "Жизнь: ~20 лет на воле, до 30 лет под опекой",
    diet_title: "Бамбук, бамбук и ещё раз бамбук!",
    diet_p: "Панды — медведи, но почти вся их еда — бамбук. В нём мало энергии, поэтому есть приходится большую часть дня.",
    stat1: "рациона — бамбук",
    stat2: "часов в день уходит на еду",
    stat3: "кг бамбука в день",
    stat4: "диких панд в природе",
    feed_title: "Накорми панду",
    feed_hint: "Нажимай на бамбук, чтобы покормить!",
    feed_count: "Съедено сегодня: {n} / 38 кг",
    feed_full: "Сыта! Панда пошла вздремнуть 😴",
    life_title: "Один день из жизни панды",
    life_p: "Еда и отдых занимают почти весь день, но панды любят и поиграть, покувыркаться и полазать по деревьям.",
    life_eat: "Еда", life_sleep: "Отдых", life_play: "Игры и лазание",
    facts_title: "Удивительные факты",
    facts_hint: "Нажми на карточку, чтобы перевернуть.",
    f1_t: "Крошечные малыши", f1_b: "Новорождённая панда розовая, слепая и весит всего около 100 граммов — примерно в 900 раз меньше мамы.",
    f2_t: "Шестой палец", f2_b: "У панд увеличенная косточка запястья — она работает как большой палец и помогает держать бамбук.",
    f3_t: "Без зимней спячки", f3_b: "Панды не впадают в спячку. Они перебираются по склонам гор вверх и вниз в поисках свежего бамбука.",
    protect_title: "Давайте защищать панд",
    protect_p: "В 2016 году большая панда перешла из категории «Под угрозой исчезновения» в «Уязвимые» благодаря охране природы. Но её лесам по-прежнему нужна забота.",
    li1: "Беречь бамбуковые леса", li2: "Поддерживать заповедники", li3: "Рассказывать о пандах другим",
    footer: "Сделано с любовью к пандам 🐼"
  },

  zh: {
    doc_title: "熊猫——竹林里的温柔巨人",
    brand: "熊猫",
    nav_about: "认识熊猫", nav_diet: "饮食", nav_life: "日常", nav_facts: "趣闻", nav_protect: "保护",
    hero_title: "竹林里的温柔巨人",
    hero_sub: "来认识大熊猫吧：它们吃什么、怎样生活，以及我们如何帮助它们。",
    hero_btn: "认识熊猫",
    hero_hint: "点一点熊猫！💚",
    about_title: "熊猫是谁？",
    about_p1: "大熊猫是生活在中国中部云雾山区的熊科动物。它们黑白相间的毛色，是动物王国里最容易辨认的之一。",
    about_p2: "科学家认为，白色的毛有助于在冰雪和雾气中隐蔽，而黑色的部分有助于在阴影中隐藏，也便于熊猫之间互相辨认。",
    chip1: "家园：四川、陕西、甘肃的山区",
    chip2: "体重：野外最重可达约125公斤",
    chip3: "寿命：野外约20年，人工照料下可达30年",
    diet_title: "竹子、竹子，还是竹子！",
    diet_p: "熊猫虽然是熊，却几乎只吃竹子。竹子能量很低，所以熊猫一天中大部分时间都在吃东西。",
    stat1: "的食物是竹子",
    stat2: "小时——每天用来进食",
    stat3: "公斤——每天吃下的竹子",
    stat4: "只野生大熊猫",
    feed_title: "喂喂熊猫",
    feed_hint: "点一点竹子来喂它！",
    feed_count: "今天已吃：{n} / 38 公斤",
    feed_full: "吃饱啦！熊猫去睡午觉了 😴",
    life_title: "熊猫的一天",
    life_p: "吃饭和休息占了一天的大部分时间，不过熊猫也爱玩耍、打滚和爬树。",
    life_eat: "进食", life_sleep: "休息", life_play: "玩耍和爬树",
    facts_title: "有趣的小知识",
    facts_hint: "点一点卡片翻面。",
    f1_t: "小小的新生儿", f1_b: "刚出生的熊猫宝宝是粉红色的，眼睛还睁不开，只有约100克重，大约是妈妈体重的九百分之一。",
    f2_t: "第六根“手指”", f2_b: "熊猫的腕骨特别发达，像拇指一样，帮助它们抓牢竹子。",
    f3_t: "不冬眠", f3_b: "熊猫不会冬眠。它们会在山坡上上下迁移，寻找新鲜的竹子。",
    protect_title: "一起保护它们",
    protect_p: "2016年，由于保护工作的成效，大熊猫的保护等级从“濒危”下调为“易危”。但它们的森林仍然需要我们的呵护。",
    li1: "保护竹林", li2: "支持自然保护区", li3: "向更多人介绍熊猫",
    footer: "怀着对熊猫的爱而制作 🐼"
  },

  haw: {
    doc_title: "Nā Panda — Nā Mea Nunui Akahai o ka Ululāʻau ʻOhe",
    brand: "Nā Panda",
    nav_about: "Nā Panda", nav_diet: "ʻAi", nav_life: "Ola", nav_facts: "Nā ʻIke", nav_protect: "Mālama",
    hero_title: "Nā Mea Nunui Akahai o ka Ululāʻau ʻOhe",
    hero_sub: "E ʻike i ka panda nunui: ka mea āna e ʻai ai, kona noho ʻana, a me ke kōkua ʻana iā ia.",
    hero_btn: "E hui me ka panda",
    hero_hint: "E kaomi i ka panda! 💚",
    about_title: "He aha nā panda?",
    about_p1: "He bea nā panda nunui e noho ana ma nā mauna noe o waena o Kina. ʻO ko lākou hulu ʻeleʻele a keʻokeʻo kekahi o nā hulu i ʻike nui ʻia i waena o nā holoholona.",
    about_p2: "Manaʻo nā kānaka ʻepekema, kōkua ka hulu keʻokeʻo i ka peʻe ʻana i ka hau a me ka noe, a kōkua nā wahi ʻeleʻele i ka malu.",
    chip1: "Kahi noho: nā mauna o Sichuan, Shaanxi, a me Gansu",
    chip2: "Kaumaha: a hiki i 125 kg ma ka nahele",
    chip3: "Ola: ~20 makahiki ma ka nahele, a hiki i 30 ke mālama ʻia",
    diet_title: "ʻOhe, ʻohe, ʻohe!",
    diet_p: "ʻO ka ʻohe ka ʻai nui a nā panda. ʻAʻole nui ka ikehu o ka ʻohe, no laila ʻai lākou i nā hola he nui i kēlā me kēia lā.",
    stat1: "o ka ʻai he ʻohe",
    stat2: "hola ʻai i kēlā me kēia lā",
    stat3: "kg ʻohe i kēlā me kēia lā",
    stat4: "panda ma ka nahele",
    feed_title: "E hānai i ka panda",
    feed_hint: "E kaomi i ka ʻohe e hānai ai!",
    feed_count: "Ua ʻai: {n} / 38 kg",
    feed_full: "Ua māʻona! Ua hiamoe ka panda 😴",
    life_title: "Ka lā o ka panda",
    life_p: "ʻO ka ʻai a me ka hoʻomaha ka hapa nui o kā lākou lā, akā makemake nō lākou e pāʻani a e piʻi i nā kumu lāʻau.",
    life_eat: "ʻAi", life_sleep: "Moe", life_play: "Pāʻani a piʻi",
    facts_title: "Nā ʻike hoihoi",
    facts_hint: "E kaomi i ke kāleka e huli ai.",
    f1_t: "Nā pēpē liʻiliʻi loa", f1_b: "Hānau ʻia ka pēpē panda he liʻiliʻi loa — ma kahi o 100 gram wale nō.",
    f2_t: "Ka manamana ʻeono", f2_b: "Loaʻa i ka panda kekahi iwi nui ma ka lima e like me ka manamana ma, a kōkua ia iā ia e paʻa i ka ʻohe.",
    f3_t: "ʻAʻole hiamoe i ka hoʻoilo", f3_b: "ʻAʻole hiamoe loa nā panda i ka hoʻoilo. Piʻi a iho lākou ma nā mauna e ʻimi i ka ʻohe hou.",
    protect_title: "E mālama kākou iā lākou",
    protect_p: "I ka makahiki 2016, ua hoʻoneʻe ʻia ka panda nunui mai ka “pilikia loa” i ka “pilikia”, ma muli o ka mālama ʻana. Akā, pono nō ka mālama ʻana i ko lākou ululāʻau.",
    li1: "E mālama i nā ululāʻau ʻohe", li2: "E kōkua i nā wahi mālama nahele", li3: "E haʻi aku i nā mea ʻē aʻe",
    footer: "Hana ʻia me ke aloha i nā panda 🐼"
  }
};

const LANGS = ["en", "ru", "zh", "haw"];
const LOCALES = { en: "en", ru: "ru", zh: "zh-CN", haw: "en" };
let currentLang = "ru";

/* ------------------------- language ------------------------- */
function detectLang() {
  try {
    const saved = localStorage.getItem("panda-lang");
    if (saved && LANGS.includes(saved)) return saved;
  } catch (e) { /* ignore */ }
  const n = (navigator.language || "en").toLowerCase();
  if (n.startsWith("ru")) return "ru";
  if (n.startsWith("zh")) return "zh";
  if (n.startsWith("haw")) return "haw";
  return "en";
}

function applyLang(lang) {
  currentLang = lang;
  const dict = I18N[lang];
  document.documentElement.lang = lang;
  document.title = dict.doc_title;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const v = dict[el.dataset.i18n];
    if (v !== undefined) el.textContent = v;
  });
  document.querySelectorAll(".lang button").forEach(b => {
    const on = b.dataset.lang === lang;
    b.classList.toggle("active", on);
    b.setAttribute("aria-pressed", String(on));
  });
  renderCounters();
  renderFeed();
}

function setLang(lang, animate = true) {
  if (!LANGS.includes(lang) || lang === currentLang && animate) return;
  try { localStorage.setItem("panda-lang", lang); } catch (e) { /* ignore */ }
  const main = document.getElementById("content");
  if (!animate) { applyLang(lang); return; }
  main.classList.add("swap");
  setTimeout(() => { applyLang(lang); main.classList.remove("swap"); }, 250);
}

document.querySelectorAll(".lang button").forEach(b =>
  b.addEventListener("click", () => setLang(b.dataset.lang))
);

/* ------------------------- falling leaves ------------------------- */
(function leaves() {
  const box = document.getElementById("leaves");
  const icons = ["🍃", "🌿", "🍃", "🎋"];
  for (let i = 0; i < 16; i++) {
    const s = document.createElement("span");
    s.className = "leaf";
    s.textContent = icons[i % icons.length];
    s.style.left = Math.random() * 100 + "%";
    s.style.fontSize = 16 + Math.random() * 18 + "px";
    s.style.animationDuration = 9 + Math.random() * 9 + "s";
    s.style.animationDelay = -Math.random() * 18 + "s";
    box.appendChild(s);
  }
})();

/* ------------------------- panda: eyes follow pointer ------------------------- */
const pandaSvg = document.getElementById("panda");
const pupils = pandaSvg.querySelectorAll(".pupil");

function look(x, y) {
  const r = pandaSvg.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height * 0.36;
  const dx = x - cx, dy = y - cy;
  const dist = Math.hypot(dx, dy) || 1;
  const m = Math.min(5, dist / 40);
  pupils.forEach(p => { p.style.transform = `translate(${(dx / dist) * m}px, ${(dy / dist) * m}px)`; });
}
window.addEventListener("mousemove", e => look(e.clientX, e.clientY));
window.addEventListener("touchmove", e => { const t = e.touches[0]; if (t) look(t.clientX, t.clientY); }, { passive: true });

/* click on the panda: jump + hearts */
function spawnHeart(x, y) {
  const h = document.createElement("span");
  h.className = "fly";
  h.textContent = ["💚", "💖", "🎋", "✨"][Math.floor(Math.random() * 4)];
  h.style.left = x + "px";
  h.style.top = y + "px";
  document.body.appendChild(h);
  const dx = (Math.random() - 0.5) * 140;
  h.animate(
    [
      { transform: "translate(-50%, -50%) scale(.4)", opacity: 1 },
      { transform: `translate(calc(-50% + ${dx}px), -160px) scale(1.4)`, opacity: 0 }
    ],
    { duration: 1100 + Math.random() * 400, easing: "ease-out" }
  ).onfinish = () => h.remove();
}
pandaSvg.addEventListener("click", e => {
  pandaSvg.classList.remove("jump");
  void pandaSvg.getBoundingClientRect(); // restart animation
  pandaSvg.classList.add("jump");
  setTimeout(() => pandaSvg.classList.remove("jump"), 800);
  for (let i = 0; i < 6; i++) setTimeout(() => spawnHeart(e.clientX, e.clientY), i * 70);
});

/* ------------------------- header + progress on scroll ------------------------- */
const topbar = document.getElementById("topbar");
const progress = document.getElementById("progress");
function onScroll() {
  const h = document.documentElement;
  const max = h.scrollHeight - h.clientHeight;
  progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  topbar.classList.toggle("scrolled", h.scrollTop > 20);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ------------------------- reveal on scroll + counters ------------------------- */
const counters = document.querySelectorAll(".count");

function formatNum(n) {
  return new Intl.NumberFormat(LOCALES[currentLang]).format(n);
}
function renderCounters() {
  counters.forEach(c => { if (c.dataset.done) c.textContent = formatNum(+c.dataset.to); });
}
function runCounter(el) {
  if (el.dataset.started) return;
  el.dataset.started = "1";
  const to = +el.dataset.to;
  const dur = 1700;
  const t0 = performance.now();
  (function tick(now) {
    const p = Math.min(1, (now - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = formatNum(Math.round(to * eased));
    if (p < 1) requestAnimationFrame(tick);
    else el.dataset.done = "1";
  })(t0);
}

const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    entry.target.querySelectorAll(".count").forEach(runCounter);
    io.unobserve(entry.target);
  });
}, { threshold: 0.18 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* ------------------------- feed the panda ------------------------- */
const GOAL = 38;
let fed = 0;
let locked = false;
let fullShown = false;
const feedPanda = document.getElementById("feedPanda");
const feedCount = document.getElementById("feedCount");
const feedHint = document.getElementById("feedHint");
const meterFill = document.getElementById("meterFill");
const feedButtons = document.querySelectorAll(".bamboo-btn");

function renderFeed() {
  feedCount.textContent = I18N[currentLang].feed_count.replace("{n}", fed);
  meterFill.style.width = Math.min(100, (fed / GOAL) * 100) + "%";
  feedHint.textContent = fullShown ? I18N[currentLang].feed_full : I18N[currentLang].feed_hint;
}

function flyTo(fromEl, emoji, done) {
  const a = fromEl.getBoundingClientRect();
  const b = feedPanda.getBoundingClientRect();
  const s = document.createElement("span");
  s.className = "fly";
  s.textContent = emoji;
  s.style.left = a.left + a.width / 2 + "px";
  s.style.top = a.top + a.height / 2 + "px";
  document.body.appendChild(s);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height / 2 - (a.top + a.height / 2);
  s.animate(
    [
      { transform: "translate(-50%, -50%) scale(1) rotate(0deg)", opacity: 1 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.4) rotate(360deg)`, opacity: .9 }
    ],
    { duration: 520, easing: "cubic-bezier(.5,0,.8,.4)" }
  ).onfinish = () => { s.remove(); done(); };
}

feedButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    if (locked) return;
    const kg = +btn.dataset.kg;
    flyTo(btn, btn.querySelector("span").textContent, () => {
      feedPanda.classList.remove("chomp");
      void feedPanda.offsetWidth;
      feedPanda.classList.add("chomp");
      fed = Math.min(GOAL, fed + kg);
      renderFeed();
      if (fed >= GOAL && !locked) goToSleep();
    });
  });
});

function goToSleep() {
  locked = true;
  fullShown = true;
  feedButtons.forEach(b => (b.disabled = true));
  feedPanda.classList.add("sleepy");
  renderFeed();
  setTimeout(() => {
    fed = 0;
    locked = false;
    fullShown = false;
    feedButtons.forEach(b => (b.disabled = false));
    feedPanda.classList.remove("sleepy");
    renderFeed();
  }, 4500);
}

/* ------------------------- flip cards ------------------------- */
document.querySelectorAll(".flip").forEach(card => {
  const toggle = () => card.classList.toggle("flipped");
  card.addEventListener("click", toggle);
  card.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
  });
});

/* ------------------------- init ------------------------- */
applyLang(detectLang());
