/* ====================== MA'LUMOTLAR ====================== */
const TOPICS = [
  {
    id: "html",
    label: "HTML",
    color: "#e3601f",
    desc: "Tuzilma, semantika va brauzer asoslari.",
  },
  {
    id: "css",
    label: "CSS",
    color: "#2a6df4",
    desc: "Layout, box model, responsive va selektorlar.",
  },
  {
    id: "js",
    label: "JavaScript",
    color: "#d9a400",
    desc: "Til mexanikasi: closure, this, event loop, promise.",
  },
  {
    id: "ts",
    label: "TypeScript",
    color: "#2f74c0",
    desc: "Tiplar, generics va xavfsiz kod.",
  },
  {
    id: "react",
    label: "React",
    color: "#1fa8bd",
    desc: "Hooklar, render va komponent mantiqi.",
  },
  {
    id: "reactnative",
    label: "React Native",
    color: "#0a84ff",
    desc: "Mobil ilova: komponentlar, navigation va platforma API.",
  },
  {
    id: "vue",
    label: "Vue",
    color: "#36a872",
    desc: "Reaktivlik, Composition API va direktivalar.",
  },
  {
    id: "next",
    label: "Next.js",
    color: "#111111",
    desc: "Rendering strategiyalari, routing va server komponentlar.",
  },
  {
    id: "code",
    label: "Kod yozish",
    color: "#9333ea",
    desc: "Amaliy savollar: funksiya yozish, algoritm va mini-tasklar.",
  },
];

const DATA = {
  html: [
    {
      q: "Semantik HTML nima va nima uchun kerak?",
      lvl: "junior",
      a: "Semantik teglar (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`) o'z nomidan ma'no anglatadi va kontent qanday roldaligini bildiradi.\nFoydasi: yaxshi SEO, ekran o'quvchilar (accessibility) uchun tushunarli tuzilma, kodni o'qish osonroq. `<div>` lar esa hech qanday ma'no bermaydi.",
    },
    {
      q: "block va inline elementlar farqi nimada?",
      lvl: "junior",
      a: "`block` element butun qatorni egallaydi, yangi qatordan boshlanadi va width/height qabul qiladi (masalan `<div>`, `<p>`, `<h1>`).\n`inline` element faqat kontent enini egallaydi, yangi qator boshlamaydi va width/height ishlamaydi (masalan `<span>`, `<a>`, `<strong>`). Orasida `inline-block` ham bor — inline kabi joylashadi, lekin o'lcham qabul qiladi.",
    },
    {
      q: "id va class o'rtasidagi farq nima?",
      lvl: "junior",
      a: "`id` sahifada **yagona** bo'lishi kerak va bitta elementga tegishli. `class` esa bir nechta elementga berilishi va bitta elementda bir nechta bo'lishi mumkin.\nCSS'da `id` selektori (`#x`) `class` selektoridan (`.x`) kuchliroq specificity'ga ega. Styling uchun odatda `class`, JS yoki anchor uchun `id` ishlatiladi.",
    },
    {
      q: "data-* atributlari nima uchun kerak?",
      lvl: "junior",
      a: "Custom ma'lumotni HTML elementiga biriktirish uchun: `<li data-id=\"42\">`. JS'da `element.dataset.id` orqali o'qiladi.\nStandart bo'lmagan atribut o'rniga `data-*` ishlatish to'g'ri yondashuv — HTML valid bo'lib qoladi.",
    },
    {
      q: "defer va async script atributlari farqi nimada?",
      lvl: "middle",
      a: "Ikkalasi ham HTML parse'ni bloklamasdan skriptni yuklab oladi.\n`async`: yuklanishi bilanoq, parse'dan qat'i nazar, ishga tushadi (tartib kafolatlanmaydi).\n`defer`: HTML to'liq parse bo'lib bo'lgach, **tartib bilan** ishga tushadi.",
      code: '<script src="a.js" defer><\/script>\n<script src="b.js" defer><\/script>\n// b.js doim a.js dan keyin ishlaydi',
    },
    {
      q: "localStorage, sessionStorage va cookie farqi?",
      lvl: "middle",
      a: "`localStorage`: brauzer yopilsa ham saqlanadi, ~5-10MB, faqat clientda.\n`sessionStorage`: faqat tab ochiq turguncha saqlanadi.\n`cookie`: kichik (~4KB), har bir HTTP so'rovga avtomatik yuboriladi (server bilan ishlash, auth uchun qulay). Storage'lar serverga avtomatik yuborilmaydi.",
    },
    {
      q: "form'da label va input qanday bog'lanadi va nima uchun?",
      lvl: "middle",
      a: "`<label for=\"email\">` va `<input id=\"email\">` orqali bog'lanadi yoki input'ni label ichiga o'rab qo'yiladi.\nFoydasi: label'ni bossa input fokuslanadi, ekran o'quvchilar maydon nima ekanini o'qiydi — bu accessibility uchun muhim.",
      code: '<label for="email">Email</label>\n<input id="email" type="email">',
    },
    {
      q: "meta viewport tegi nima qiladi?",
      lvl: "junior",
      a: '`<meta name="viewport" content="width=device-width, initial-scale=1">` mobil qurilmada sahifani ekran kengligiga moslaydi.\nU bo\'lmasa, mobil brauzer sahifani desktop kengligida ko\'rsatib, kichraytirib beradi — responsive dizayn buziladi.',
    },
    {
      q: "alt atributi nima uchun zarur?",
      lvl: "junior",
      a: "`<img alt=\"...\">` rasm yuklanmaganda matn ko'rsatadi va ekran o'quvchilar uchun rasmni tasvirlaydi (accessibility, SEO).\nBezak rasmlar uchun bo'sh `alt=\"\"` qoldiriladi — shunda o'quvchi uni o'tkazib yuboradi.",
    },
    {
      q: "Responsive rasm uchun srcset va picture nima beradi?",
      lvl: "middle",
      a: "`srcset` brauzerga ekran o'lchami/zichligiga qarab mos rasmni tanlash imkonini beradi (trafikni tejaydi).\n`<picture>` esa art direction — turli ekranlarga butunlay boshqa rasm berish uchun ishlatiladi.",
      code: '<img src="s.jpg"\n  srcset="s.jpg 480w, l.jpg 1080w"\n  sizes="(max-width:600px) 480px, 1080px">',
    },
    {
      q: "DOCTYPE nima vazifa bajaradi?",
      lvl: "junior",
      a: "`<!DOCTYPE html>` brauzerga sahifa HTML5 standartida ekanini bildiradi va uni **standards mode**'da render qildiradi.\nU bo'lmasa brauzer \"quirks mode\"ga o'tib, eski/noto'g'ri qoidalar bilan render qilishi mumkin.",
    },
    {
      q: "ARIA atributlari nima va qachon kerak?",
      lvl: "middle",
      a: "ARIA (Accessible Rich Internet Applications) — `role`, `aria-label`, `aria-expanded` kabi atributlar yordamchi texnologiyalarga element haqida qo'shimcha ma'lumot beradi.\nMuhim qoida: avval **semantik HTML** ishlat. ARIA faqat native tegda yetishmaydigan ma'no kerak bo'lganda qo'shiladi (masalan custom dropdown).",
    },
    {
      q: "section va article farqi nimada?",
      lvl: "middle",
      a: "`<article>` — mustaqil, alohida ko'chirilsa ham ma'noli bo'ladigan kontent (blog posti, mahsulot kartasi).\n`<section>` — bir mavzu atrofidagi tematik bo'lim, odatda sarlavhasi bo'ladi.\nAgar kontent o'zicha to'liq ma'noli bo'lsa — `article`, sahifaning bir qismi bo'lsa — `section`.",
    },
    {
      q: "Brauzerda sahifa qanday render bo'ladi (qisqacha)?",
      lvl: "middle",
      a: "1) HTML parse → **DOM** daraxti. 2) CSS parse → **CSSOM**. 3) DOM + CSSOM → **Render tree**. 4) **Layout** (reflow) — har elementning o'lchami/pozitsiyasi hisoblanadi. 5) **Paint** — pikselga chiziladi.\nDOM yoki o'lcham o'zgarsa reflow, faqat rang o'zgarsa repaint sodir bo'ladi (reflow qimmatroq).",
    },
    {
      q: "Shadow DOM va Web Components qachon kerak?",
      lvl: "senior",
      a: "Shadow DOM — komponent ichki DOM/CSS ni **tashqaridan izolyatsiya** qiladi (style leak yo'q). Web Components (`customElements.define`) — brauzer native komponent yaratish.\nDesign system, uchinchi tomon widget, frameworkdan mustaqil qayta ishlatiladigan UI uchun. React/Vue bilan ham ishlatiladi, lekin SSR va event model farqlari bor.",
    },
    {
      q: "Content Security Policy (CSP) nima va qanday ishlaydi?",
      lvl: "senior",
      a: "CSP — brauzerga qaysi manbadan skript, stil, rasm yuklashga ruxsat berilishini **HTTP header** orqali belgilaydi.\nXSS hujumlarini kamaytiradi: `script-src 'self'`, inline skriptni cheklash. `nonce`/`hash` bilan inline ruxsat berish mumkin. Frontend senior uchun xavfsizlik arxitekturasining muhim qismi.",
    },
    {
      q: "prefetch, preload va preconnect farqi?",
      lvl: "senior",
      a: "`<link rel=\"preconnect\">` — serverga erta ulanish (DNS+TLS).\n`preload` — **joriy sahifa** uchun muhim resursni yuqori prioritet bilan yuklash.\n`prefetch` — **keyingi navigatsiya** ehtimoli bo'lgan resursni past prioritet bilan yuklash.\nNoto'g'ri ishlatilsa bandwidth isrof, to'g'ri ishlatilsa LCP/TTI yaxshilanadi.",
    },
    {
      q: "iframe sandbox atributi nima beradi?",
      lvl: "senior",
      a: "`sandbox` — iframe ichidagi kontentga qat'iy cheklov: skript, form, popup, same-origin va h.k.\nUchinchi tomon embed (to'lov, xarita) uchun xavfsizlik. `allow-scripts allow-same-origin` kabi tokenlar bilan kerakli ruxsat beriladi.",
    },
  ],
  css: [
    {
      q: "Box model nima?",
      lvl: "junior",
      a: "Har bir element to'rt qatlamdan iborat: **content → padding → border → margin**.\nElementning ko'rinadigan kengligi (default `content-box`'da) = width + padding + border. Bu hisob-kitobni soddalashtirish uchun `box-sizing: border-box` ishlatiladi.",
    },
    {
      q: "box-sizing: border-box nima qiladi?",
      lvl: "middle",
      a: "Default `content-box`'da `width` faqat content'ni o'lchaydi — padding va border ustiga qo'shiladi, natijada element kengayib ketadi.\n`border-box`'da `width` padding va border'ni **o'z ichiga oladi**, shuning uchun o'lcham bashorat qilinadigan bo'ladi.",
      code: "*, *::before, *::after {\n  box-sizing: border-box;\n}",
    },
    {
      q: "position turlarini ayting (static/relative/absolute/fixed/sticky).",
      lvl: "middle",
      a: "`static` — default, oqimda.\n`relative` — o'z joyidan offset, joyini band qiladi.\n`absolute` — eng yaqin `position` qo'yilgan ajdodga nisbatan, oqimdan chiqadi.\n`fixed` — viewport'ga nisbatan, scroll'da qotib turadi.\n`sticky` — relative va fixed aralashmasi: ma'lum scroll nuqtasiga yetguncha relative, keyin yopishib qoladi.",
    },
    {
      q: "Flexbox asoslari va asosiy xususiyatlari?",
      lvl: "middle",
      a: "Flexbox bir o'lchovli (qator yoki ustun) layout uchun. Container'ga `display:flex` beriladi.\nAsosiy: `flex-direction` (yo'nalish), `justify-content` (asosiy o'q bo'ylab), `align-items` (ko'ndalang o'q bo'ylab), `gap`, `flex-wrap`, `flex` (grow/shrink/basis).",
      code: ".row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n}",
    },
    {
      q: "Grid va Flexbox qachon qaysi biri?",
      lvl: "middle",
      a: "**Flexbox** — bir o'lchovli (faqat qator yoki faqat ustun), kontent o'lchamiga moslashuvchi joylashtirish uchun.\n**Grid** — ikki o'lchovli (qator + ustun bir vaqtda), butun layout/sahifa tuzilmasi uchun.\nKo'pincha birga ishlatiladi: umumiy karkas Grid, ichki elementlar Flex.",
    },
    {
      q: "CSS specificity qanday hisoblanadi?",
      lvl: "middle",
      a: "Kuch tartibi: **inline style > id > class/attribute/pseudo-class > element/pseudo-element**.\nMasalan `#nav .item a` > `.item a`. Teng bo'lsa keyin yozilgani g'olib (cascade).\n`!important` hammasini ustun qiladi, lekin undan qochish tavsiya etiladi — debug qiyinlashadi.",
    },
    {
      q: "display:none, visibility:hidden va opacity:0 farqi?",
      lvl: "junior",
      a: "`display:none` — element butunlay yo'qoladi, joyini ham band qilmaydi.\n`visibility:hidden` — ko'rinmaydi, lekin joyi band turadi.\n`opacity:0` — shaffof, joyi band va **bosish/event'lar ishlaydi** (foydalanuvchi ko'rmasa ham bosishi mumkin).",
    },
    {
      q: "px, em, rem va % birliklari farqi?",
      lvl: "middle",
      a: "`px` — qat'iy piksel.\n`em` — **ota** element font-size'iga nisbatan (ichma-ich ko'payib ketishi mumkin).\n`rem` — **root** (`<html>`) font-size'iga nisbatan, bashorat qilinadigan.\n`%` — ota element tegishli o'lchamiga nisbatan. Masshtablanadigan, accessible UI uchun `rem` afzal.",
    },
    {
      q: "Pseudo-class va pseudo-element farqi?",
      lvl: "middle",
      a: "**Pseudo-class** (`:hover`, `:focus`, `:nth-child`) — elementning holatini tanlaydi (bir tirnoq `:`).\n**Pseudo-element** (`::before`, `::after`, `::first-line`) — elementning bir qismini yoki yangi virtual qismini styling qiladi (ikki tirnoq `::`).",
    },
    {
      q: "z-index va stacking context nima?",
      lvl: "middle",
      a: "`z-index` elementlarning ustma-ust tartibini boshqaradi, lekin faqat **positioned** (static bo'lmagan) elementlarda ishlaydi.\nMuhim tuzoq: yangi **stacking context** (masalan `transform`, `opacity<1`, `position+z-index`) ichida `z-index` faqat o'sha kontekst doirasida ishlaydi — tashqaridagi elementdan baland bo'lolmaydi, raqami katta bo'lsa ham.",
    },
    {
      q: "CSS custom properties (o'zgaruvchilar) qanday ishlaydi?",
      lvl: "middle",
      a: "`--ism: qiymat` deb e'lon qilinadi va `var(--ism)` orqali ishlatiladi. Ular **kaskadlanadi va meros oladi**, runtime'da JS bilan o'zgartirsa bo'ladi (theme uchun ideal).",
      code: ":root { --brand: #5b5bd6; }\n.btn { background: var(--brand); }\n// JS: el.style.setProperty('--brand','#000')",
    },
    {
      q: "transition va animation farqi nimada?",
      lvl: "junior",
      a: "`transition` — holat o'zgarganda (masalan `:hover`) A→B oralig'ida silliq o'tish, trigger kerak.\n`animation` + `@keyframes` — bir nechta bosqichli, o'zi (avtomatik) ishlaydigan, takrorlanadigan murakkab harakatlar uchun.",
    },
    {
      q: "Margin collapsing (yig'ilib ketishi) nima?",
      lvl: "middle",
      a: "Ikki **vertikal** margin qo'shni bo'lsa, ular qo'shilmaydi — kattasi olinadi. Masalan biri `30px`, ikkinchisi `20px` bo'lsa, oralarida `30px` qoladi.\nFaqat vertikal marginlarda, oddiy oqimda sodir bo'ladi. `flex`/`grid` ichida yoki `padding`/`border` bilan to'silsa yuz bermaydi.",
    },
    {
      q: "Elementni gorizontal/vertikal markazga qanday qo'yasiz?",
      lvl: "junior",
      a: "Eng oson — Flexbox yoki Grid:",
      code: ".center {\n  display: flex;          /* yoki grid */\n  justify-content: center;\n  align-items: center;\n}\n/* grid uchun: place-items: center; */\n/* matn: text-align:center; */",
    },
    {
      q: "Mobil-first yondashuv va media query nima?",
      lvl: "junior",
      a: "Mobil-first — avval kichik ekran uchun stil yoziladi, keyin `min-width` media query'lar bilan kattaroq ekranga qo'shimcha qilinadi.\nBu yengilroq, sodda kodga olib keladi.",
      code: ".box { font-size: 14px; }\n@media (min-width: 768px) {\n  .box { font-size: 18px; }\n}",
    },
    {
      q: "CSS @layer va cascade layers nima uchun?",
      lvl: "senior",
      a: "`@layer` — stil qatlamlarini **aniq prioritet** bilan boshqaradi: `@layer reset, base, components, utilities`.\nUtility class va component CSS o'rtasidagi specificity jangini kamaytiradi. Tailwind v4 va zamonaviy arxitekturalarda muhim.",
    },
    {
      q: "Container queries (@container) nima beradi?",
      lvl: "senior",
      a: "Media query — **viewport** o'lchamiga qarab. Container query — **ota konteyner** o'lchamiga qarab.\nKartochka, sidebar widget kabi qayta ishlatiladigan komponentlar viewport emas, o'z joyiga moslashadi.",
      code: ".card-wrap { container-type: inline-size; }\n@container (min-width: 400px) {\n  .card { flex-direction: row; }\n}",
    },
    {
      q: ":has() selektori qanday imkon beradi?",
      lvl: "senior",
      a: "`:has()` — \"bolasiga ega element\"ni tanlaydi (parent selector muammosini hal qiladi).\nMasalan: `form:has(:invalid)` — ichida invalid input bo'lgan form. Oldin faqat JS bilan qilinadigan UI holatlar endi CSS'da.",
    },
    {
      q: "CSS containment va content-visibility qachon kerak?",
      lvl: "senior",
      a: "`contain: layout style paint` — element ichidagi o'zgarish tashqariga ta'sir qilmasligini brauzerga aytadi (reflow/paint scope).\n`content-visibility: auto` — ekranda ko'rinmaydigan qismlarni render qilmaslik. Uzun ro'yxatlar, feed sahifalar uchun performans.",
    },
    {
      q: "Subgrid nima va Grid'dan farqi?",
      lvl: "senior",
      a: "Oddiy Grid — faqat o'z qator/ustunlarini boshqaradi. **Subgrid** — ota grid'ning track'larini bolaga meros qilib beradi.\nMurakkab kartochka layout, jadval, dashboard'da qatorlar bo'ylab muvofiqlik uchun.",
    },
  ],
  js: [
    {
      q: "var, let va const farqi va hoisting nima?",
      lvl: "middle",
      a: "`var` — function-scoped, hoist bo'ladi va `undefined` bilan initsializatsiya bo'ladi.\n`let`/`const` — block-scoped, hoist bo'ladi lekin **TDZ** (Temporal Dead Zone) sabab e'londan oldin ishlatib bo'lmaydi.\n`const` qayta tayinlab bo'lmaydi (lekin obyekt ichi o'zgaradi). Hoisting — e'lonlar scope tepasiga \"ko'tarilishi\".",
    },
    {
      q: "== va === farqi?",
      lvl: "junior",
      a: "`==` — qiymatlarni solishtirishdan oldin tipni o'zgartiradi (type coercion): `0 == '' // true`.\n`===` — tip ham, qiymat ham bir xil bo'lishi shart, konversiya yo'q: `0 === '' // false`.\nDeyarli har doim `===` ishlatish tavsiya etiladi.",
    },
    {
      q: "Closure nima va qayerda ishlatiladi?",
      lvl: "middle",
      a: "Closure — funksiya o'zi yaratilgan scope'dagi o'zgaruvchilarga, funksiya ishini tugatgandan keyin ham, kirish huquqini saqlab qolishi.\nFoydasi: private holat, data hiding, factory funksiyalar.",
      code: "function counter(){\n  let c = 0;\n  return () => ++c;   // c ni 'eslab' qoladi\n}\nconst next = counter();\nnext(); // 1  next(); // 2",
    },
    {
      q: "this kalit so'zi nimaga bog'liq?",
      lvl: "middle",
      a: "`this` qiymati **qanday chaqirilganiga** bog'liq:\n• Oddiy funksiya — `undefined`/`window` (strict'da undefined).\n• Metod `obj.fn()` — `obj`.\n• `call`/`apply`/`bind` — qo'lda belgilangan.\n• Arrow funksiya — o'zinikiga ega emas, **tashqi** (leksik) `this`'ni oladi.\n• `new` bilan — yangi obyekt.",
    },
    {
      q: "Event loop, microtask va macrotask nima?",
      lvl: "middle",
      a: "JS bir oqimli. Call stack bo'shaganda Event Loop navbatdagi vazifani oladi.\n**Microtask** (Promise.then, queueMicrotask) — har macrotask'dan keyin **darrov** to'liq bajariladi.\n**Macrotask** (setTimeout, event) — keyingi tsiklda. Shuning uchun `Promise.then` `setTimeout(...,0)`'dan oldin ishlaydi.",
    },
    {
      q: "Promise va async/await munosabati?",
      lvl: "middle",
      a: "`Promise` — kelajakda tugaydigan amal natijasi (pending → fulfilled/rejected).\n`async/await` — promise ustidagi sintaktik shakar: kodni sinxrondek o'qishga qulay qiladi. `await` promise'ni \"kutadi\", xatolarni `try/catch` bilan tutiladi.",
      code: "async function load(){\n  try {\n    const r = await fetch('/api');\n    return await r.json();\n  } catch(e){ console.error(e); }\n}",
    },
    {
      q: "Arrow function va oddiy function farqi?",
      lvl: "middle",
      a: "Arrow funksiyaning **o'z `this`'i yo'q** — leksik (tashqi) `this`'ni oladi, shuning uchun callback'larda qulay.\nShuningdek arrow'da `arguments` obyekti yo'q, `new` bilan chaqirib bo'lmaydi (konstruktor emas), `prototype`'i yo'q.",
    },
    {
      q: "map, filter va reduce nima qiladi?",
      lvl: "middle",
      a: "`map` — har elementni o'zgartirib **yangi massiv** qaytaradi (uzunlik bir xil).\n`filter` — shartga mos elementlarni qoldiradi.\n`reduce` — massivni bitta qiymatga \"yig'adi\".\nUchalasi ham asl massivni o'zgartirmaydi (immutable).",
      code: "const n = [1,2,3,4];\nn.map(x=>x*2);        // [2,4,6,8]\nn.filter(x=>x%2===0);// [2,4]\nn.reduce((a,b)=>a+b,0)// 10",
    },
    {
      q: "null va undefined farqi?",
      lvl: "junior",
      a: "`undefined` — qiymat **berilmagan** (e'lon qilingan, ammo tayinlanmagan o'zgaruvchi, mavjud bo'lmagan property).\n`null` — **ataylab** \"bo'sh / yo'q\" deb qo'yilgan qiymat.\n`typeof undefined === 'undefined'`, lekin `typeof null === 'object'` (tarixiy bug).",
    },
    {
      q: "Prototype va prototypal inheritance nima?",
      lvl: "middle",
      a: "Har bir obyektning yashirin `[[Prototype]]` havolasi bor. Property topilmasa JS prototip zanjiri bo'ylab yuqoriga qidiradi.\nSinflar (`class`) ham aslida prototip ustidagi shakar — metodlar prototipda saqlanadi, har instansda nusxalanmaydi.",
    },
    {
      q: "Event bubbling, capturing va delegation nima?",
      lvl: "middle",
      a: "**Bubbling** — event maqsad elementdan yuqoriga (ota'larga) ko'tariladi (default).\n**Capturing** — tepadan pastga (`addEventListener(..., true)`).\n**Delegation** — bitta ota'ga listener qo'yib, ko'p bolalar event'ini boshqarish — performans va dinamik elementlar uchun foydali (`e.target`).",
    },
    {
      q: "Shallow copy va deep copy farqi?",
      lvl: "middle",
      a: "**Shallow** — faqat birinchi daraja nusxalanadi, ichki obyektlar **havola** bo'lib qoladi (`{...obj}`, `Object.assign`).\n**Deep** — ichki tuzilma to'liq nusxalanadi (`structuredClone(obj)` yoki ehtiyotkorlik bilan `JSON.parse(JSON.stringify())`).",
    },
    {
      q: "Debounce va throttle farqi?",
      lvl: "middle",
      a: "**Debounce** — voqea to'xtagandan keyin X ms o'tib bir marta ishga tushadi (search input uchun ideal).\n**Throttle** — har X ms da ko'pi bilan bir marta ishga tushadi (scroll, resize uchun).",
      code: "// debounce\nfunction debounce(fn, d){\n  let t;\n  return (...a)=>{ clearTimeout(t);\n    t=setTimeout(()=>fn(...a), d); };\n}",
    },
    {
      q: "Spread va rest operatorlari (...) farqi?",
      lvl: "junior",
      a: "Ikkalasi ham `...` lekin kontekst farqli.\n**Spread** — yoyadi: `[...arr]`, `{...obj}`, `fn(...args)`.\n**Rest** — yig'adi: `function(...args){}`, `const [a, ...qolgani] = arr`.",
      code: "const arr = [1,2,3];\nconst copy = [...arr, 4];   // spread\nfunction sum(...nums){}     // rest",
    },
    {
      q: "Destructuring nima?",
      lvl: "junior",
      a: "Massiv yoki obyektdan qiymatlarni qulay ajratib olish.",
      code: "const {name, age=18} = user; // default ham\nconst [first, second] = arr;\nfunction f({id}){ return id; } // param'da",
    },
    {
      q: "Truthy va falsy qiymatlar qaysilar?",
      lvl: "junior",
      a: "**Falsy**: `false`, `0`, `''` (bo'sh string), `null`, `undefined`, `NaN`, `0n`. Qolgan **hammasi truthy** — shu jumladan `'0'`, `[]`, `{}`, `'false'`.\nShuning uchun `if([])` true bo'ladi.",
    },
    {
      q: "setTimeout(fn, 0) darrov ishlaydimi?",
      lvl: "middle",
      a: "Yo'q. U callback'ni macrotask navbatiga qo'yadi va **joriy sinxron kod va microtask'lar tugagach** ishga tushadi. Shu sabab `console.log` lar oldin chiqib, `setTimeout` keyin chiqadi — minimal kechikish bilan, lekin 0 ms emas.",
    },
    {
      q: "Event loop: microtask vs macrotask tartibi?",
      lvl: "senior",
      a: "Sinxron kod → barcha microtask'lar (Promise, queueMicrotask) → bitta macrotask (setTimeout, I/O) → yana microtask'lar...\n`await` ham microtask. `requestAnimationFrame` alohida. Bu tartib race condition va \"qachon DOM yangilanadi\" savollariga javob beradi.",
    },
    {
      q: "WeakMap / WeakSet qachon ishlatiladi?",
      lvl: "senior",
      a: "Faqat **ob'ekt kalit** bilan; GC ob'ekt o'chsa yozuv ham yo'qoladi. DOM node'ga metadata, private cache, observer pattern'da memory leak oldini olish. `Map` dan farqi — kuchli reference emas, avtomatik tozalash.",
    },
    {
      q: "Proxy va Reflect nima uchun kerak?",
      lvl: "senior",
      a: "`Proxy` — ob'ekt operatsiyalarini (get/set/has) ushlash va o'zgartirish. Reactive framework'lar (Vue 3), validation, logging, virtual ob'ektlar.\n`Reflect` — bir xil operatsiyalarni standart API orqali chaqirish; Proxy trap'lar bilan juft ishlatiladi.",
    },
    {
      q: "Module federation / dynamic import arxitekturasi?",
      lvl: "senior",
      a: "`import()` — runtime'da chunk yuklash, code splitting. Micro-frontend'da remote modul URL'dan yuklanadi.\nSenior darajada: versiya mosligi, shared dependency (React singleton), fallback va xavfsizlik (CSP, integrity) muhim.",
    },
    {
      q: "AbortController va signal pattern?",
      lvl: "senior",
      a: "Bir `AbortSignal` bir nechta fetch/event listener'ga uzatiladi; `abort()` — barchasini bekor qiladi.\nKomponent unmount, qidiruv debounce, timeout birlashtirish uchun standart pattern. `addEventListener(..., { signal })` bilan tozalash oson.",
    },
  ],
  ts: [
    {
      q: "TypeScript nima va qanday foyda beradi?",
      lvl: "junior",
      a: "TS — JavaScript ustidagi statik tip qatlami; kompilyatsiyada xatolarni **kod ishga tushishidan oldin** tutadi.\nFoyda: avtomatik to'ldirish (autocomplete), aniq refactoring, hujjat sifatidagi tiplar, kamroq runtime xatolar. Brauzer TS'ni tushunmaydi — u JS'ga kompilyatsiya qilinadi.",
    },
    {
      q: "type va interface farqi?",
      lvl: "middle",
      a: "`interface` — asosan obyekt shakli uchun, **declaration merging** (qayta ochib kengaytirish) va `extends` qulay.\n`type` — kengroq: union, intersection, primitiv alias, tuple ham yozish mumkin.\nObyekt/klass shakli uchun `interface`, murakkab kompozitsiya uchun `type` tavsiya etiladi.",
    },
    {
      q: "any, unknown va never farqi?",
      lvl: "middle",
      a: "`any` — tip tekshiruvini **o'chiradi** (xavfli, qochish kerak).\n`unknown` — har narsani qabul qiladi, lekin ishlatishdan oldin tipini **tekshirish majbur** (xavfsiz any).\n`never` — hech qachon yuz bermaydigan qiymat (masalan doim throw qiladigan funksiya yoki tugab bo'lmaydigan union).",
    },
    {
      q: "Generics nima va nima uchun?",
      lvl: "middle",
      a: "Generic — tipni parametr sifatida olib, qayta ishlatiluvchi va tip-xavfsiz kod yozish.\nMasalan funksiya qanday tip kirsa, o'shani qaytaradi — `any` ishlatmasdan.",
      code: "function first<T>(arr: T[]): T {\n  return arr[0];\n}\nfirst([1,2,3]);   // T = number\nfirst(['a','b']); // T = string",
    },
    {
      q: "Union va intersection types farqi?",
      lvl: "middle",
      a: '**Union** (`A | B`) — "yoki": qiymat A yoki B bo\'lishi mumkin.\n**Intersection** (`A & B`) — "va": ikkala tipning barcha xususiyatlarini birlashtiradi.',
      code: "type Id = number | string;        // union\ntype P = Named & Aged;            // intersection",
    },
    {
      q: "Utility types (Partial, Pick, Omit, Record) nima qiladi?",
      lvl: "middle",
      a: "`Partial<T>` — barcha property'lar ixtiyoriy.\n`Required<T>` — barchasi majburiy.\n`Pick<T,K>` — faqat tanlangan kalitlar.\n`Omit<T,K>` — tanlanganlardan tashqari.\n`Record<K,V>` — kalit-qiymat obyekt tipi.",
      code: "type User = {id:number; name:string};\ntype Draft = Partial<User>;      // ikkalasi optional\ntype Just = Pick<User,'name'>;   // {name:string}",
    },
    {
      q: "Optional va readonly property nima?",
      lvl: "junior",
      a: "`?` — property ixtiyoriy bo'lishini bildiradi.\n`readonly` — yaratilgandan keyin o'zgartirib bo'lmaydigan maydon.",
      code: "interface User {\n  id: number;\n  readonly createdAt: Date;\n  nickname?: string; // ixtiyoriy\n}",
    },
    {
      q: "Type assertion (as) nima va xavfi?",
      lvl: "middle",
      a: "`value as Type` — kompilyatorga \"men tipni aniq bilaman\" deyish. Bu **runtime tekshiruv emas** — noto'g'ri ishlatilsa runtime xatosi yashirin qoladi.\nIloji boricha type guard (`typeof`, `in`) ishlatish xavfsizroq.",
    },
    {
      q: "strict rejimi (tsconfig) nimani yoqadi?",
      lvl: "middle",
      a: '`"strict": true` bir nechta qat\'iy tekshiruvni yoqadi: `strictNullChecks` (null/undefined alohida tekshiriladi), `noImplicitAny` (any taqiqlanadi), `strictFunctionTypes` va h.k.\nYangi loyihada `strict` yoqilgan holatda boshlash kuchli tavsiya etiladi.',
    },
    {
      q: "Type inference (xulosalash) nima?",
      lvl: "junior",
      a: "TS tipni o'zi aniqlaydi, har joyga qo'lda yozish shart emas. `let x = 5` → `x: number`.\nFunksiya qaytish tipi ham xulosalanadi. Aniqlik kerak joyda (public API) qo'lda yozish yaxshi amaliyot.",
    },
    {
      q: "Tuple nima?",
      lvl: "middle",
      a: "Tuple — **belgilangan uzunlik va har pozitsiyada aniq tip**ga ega massiv.",
      code: "let pair: [string, number] = ['age', 30];\n// React: const [val, set] = useState() — tuple",
    },
    {
      q: "Enum nima va alternativasi bormi?",
      lvl: "junior",
      a: "`enum` — nomlangan konstantalar to'plami.\nLekin u kompilyatsiyada qo'shimcha kod yaratadi; ko'p loyihalarda `as const` bilan union literal afzal ko'riladi.",
      code: "const Status = {Active:'active', Off:'off'} as const;\ntype Status = typeof Status[keyof typeof Status];",
    },
    {
      q: "Conditional types va infer nima?",
      lvl: "senior",
      a: "`T extends U ? X : Y` — tip shartli tanlash. `infer` — generic ichida tipni \"chiqarib olish\".\nMasalan: `ReturnType<T>` — funksiya qaytish tipini oladi. Utility type'lar shu asosda qurilgan.",
      code: "type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;",
    },
    {
      q: "Discriminated union va exhaustive check?",
      lvl: "senior",
      a: "Umumiy **literal maydon** (`kind`, `type`) bo'lgan union — switch/if orqali toraytirish (narrowing).\n`never` bilan default case — yangi variant qo'shilsa kompilyator xato beradi (exhaustive).",
      code: "type Shape =\n  | { kind: 'circle'; r: number }\n  | { kind: 'rect'; w: number; h: number };\n\nfunction area(s: Shape) {\n  switch (s.kind) {\n    case 'circle': return Math.PI * s.r ** 2;\n    case 'rect': return s.w * s.h;\n    default: const _x: never = s;\n  }\n}",
    },
    {
      q: "satisfies operator nima beradi?",
      lvl: "senior",
      a: "Qiymat aniq tip bilan tekshiriladi, lekin **infer qilingan tor tip saqlanadi**.\n`as` kabi kengaytirmaydi; `const` kabi maydonlarni yo'qotmaydi. Konfig obyektlar uchun ideal.",
      code: "const palette = {\n  red: [255, 0, 0],\n  green: '#00ff00',\n} as const satisfies Record<string, string | readonly number[]>;",
    },
    {
      q: "Module augmentation va declaration merging?",
      lvl: "senior",
      a: "Mavjud modul/namespace'ga tip qo'shish: `declare module 'lib' { interface Config { x: number } }`.\nInterface bir xil nom bilan birlashtiriladi (merging). Kutubxona kengaytirish va global tip patch uchun.",
    },
    {
      q: "Branded types va nominal typing?",
      lvl: "senior",
      a: "Structural typing'da `UserId` va `OrderId` ikkalasi ham `string` — aralashishi mumkin.\n**Brand** (`type UserId = string & { __brand: 'UserId' }`) — kompilyatsiya vaqtida ajratish, runtime'da yo'q.",
    },
  ],
  react: [
    {
      q: "Virtual DOM nima va qanday ishlaydi?",
      lvl: "middle",
      a: "Virtual DOM — haqiqiy DOM'ning yengil JS ko'rinishi. State o'zgarganda React yangi VDOM'ni eskisi bilan **solishtiradi (diffing)** va faqat o'zgargan qismni real DOM'ga qo'llaydi.\nBu to'g'ridan-to'g'ri DOM manipulyatsiyasidan ko'ra samaraliroq va deklarativ kod yozishga imkon beradi.",
    },
    {
      q: "useState qanday ishlaydi?",
      lvl: "junior",
      a: "`useState` komponentga lokal holat beradi: `[qiymat, setQiymat]` qaytaradi. `set` chaqirilsa komponent qayta render bo'ladi.\nMuhim: set asinxron; oldingi qiymatga bog'liq bo'lsa funksiya shaklini ishlat.",
      code: "const [count, setCount] = useState(0);\nsetCount(prev => prev + 1); // xavfsiz",
    },
    {
      q: "useEffect, dependency array va cleanup nima?",
      lvl: "middle",
      a: "`useEffect` — render'dan keyingi yon-effektlar (fetch, subscription, timer) uchun.\nDependency massivi effekt qachon qayta ishlashini boshqaradi: `[]` — faqat mount'da; `[x]` — x o'zgarsa.\nReturn qilingan funksiya **cleanup** — unmount yoki keyingi effektdan oldin ishlaydi.",
      code: "useEffect(()=>{\n  const id = setInterval(tick, 1000);\n  return () => clearInterval(id); // cleanup\n}, []);",
    },
    {
      q: "props va state farqi?",
      lvl: "junior",
      a: "`props` — ota komponentdan keladi, **o'zgartirib bo'lmaydi** (read-only), tashqaridan boshqariladi.\n`state` — komponentning ichki, o'zgaruvchan ma'lumoti, `useState` bilan boshqariladi va o'zgarsa render keltiradi.",
    },
    {
      q: "key prop nima uchun kerak?",
      lvl: "middle",
      a: "Ro'yxat render qilinganda React har elementni qaytadan aniqlash uchun barqaror `key` ishlatadi — qaysi element qo'shildi/o'chdi/o'zgardi.\nIndex'ni key qilish xavfli (tartib o'zgarsa bug). Doim **barqaror unique id** ishlat.",
    },
    {
      q: "Controlled va uncontrolled component farqi?",
      lvl: "middle",
      a: "**Controlled** — input qiymati React state'da saqlanadi (`value` + `onChange`), \"yagona haqiqat manbai\".\n**Uncontrolled** — qiymat DOM'da, `ref` orqali o'qiladi.\nKo'pincha controlled afzal — validatsiya va boshqaruv osonroq.",
    },
    {
      q: "useMemo va useCallback farqi?",
      lvl: "middle",
      a: "`useMemo` — **qiymatni** (og'ir hisob natijasini) keshlab qoladi.\n`useCallback` — **funksiyani** keshlab qoladi (referensiya barqarorligi uchun, masalan memo'langan bolaga props sifatida).\nIkkalasi ham dependency'lar o'zgarmasa qayta hisoblamaydi. Faqat kerak joyda — befoyda ishlatish overhead.",
    },
    {
      q: "useRef nima uchun ishlatiladi?",
      lvl: "middle",
      a: "`useRef` — render orasida saqlanadigan, **o'zgarsa ham qayta render qilmaydigan** qiymat (`.current`).\nIkki asosiy holat: DOM elementiga to'g'ridan-to'g'ri murojaat va render'ga ta'sir qilmaydigan mutable qiymat (masalan timer id).",
    },
    {
      q: "Context API qachon kerak?",
      lvl: "middle",
      a: "`Context` — props'ni ko'p qatlam orqali uzatish (prop drilling) muammosini hal qiladi: theme, til, auth kabi global ma'lumot uchun.\nLekin har Context o'zgarganda iste'mol qiluvchi barcha komponent render bo'ladi — tez-tez o'zgaradigan holat uchun ehtiyot bo'lish kerak.",
    },
    {
      q: "Hooklar qoidalari qanday?",
      lvl: "junior",
      a: "1) Hooklarni faqat **eng yuqori darajada** chaqir — sikl, shart yoki ichki funksiya ichida emas.\n2) Faqat React funksiya komponentlari yoki custom hook ichida chaqir.\nSabab: React hooklarni chaqirilish **tartibi** bo'yicha eslab qoladi.",
    },
    {
      q: "Komponent nima sabablardan qayta render bo'ladi?",
      lvl: "middle",
      a: "1) O'z state'i o'zgardi. 2) Oldi-keladigan props'i o'zgardi. 3) Ota komponent render bo'ldi (bola ham, props o'zgarmasa ham, default holatda render bo'ladi). 4) Iste'mol qilayotgan Context qiymati o'zgardi.\n`React.memo` props o'zgarmasa bolaning keraksiz render'ini to'sadi.",
    },
    {
      q: "Lifting state up nima?",
      lvl: "junior",
      a: "Ikki komponent bir xil holatni ishlatishi kerak bo'lsa, holatni ularning **umumiy ota**siga ko'tarib, props orqali pastga uzatish. Shunda yagona haqiqat manbai bo'ladi va ma'lumot sinxron qoladi.",
    },
    {
      q: "React.memo nima qiladi?",
      lvl: "middle",
      a: "`React.memo(Component)` — komponentni props'i o'zgarmaganida qayta render qilinishidan to'sadi (shallow taqqoslash).\nFaqat tez-tez render bo'ladigan yoki og'ir komponentlarda ma'noli. Funksiya/obyekt props bilan `useCallback`/`useMemo` ga ham e'tibor kerak, aks holda foydasi yo'qoladi.",
    },
    {
      q: "Custom hook nima va qachon yoziladi?",
      lvl: "middle",
      a: "Custom hook — `use` bilan boshlanadigan, hooklardan foydalanuvchi, **mantiqni qayta ishlatish** uchun funksiya. UI emas, logikani ajratadi.",
      code: "function useToggle(init=false){\n  const [on, setOn] = useState(init);\n  const toggle = () => setOn(v=>!v);\n  return [on, toggle];\n}",
    },
    {
      q: "Reconciliation nima?",
      lvl: "middle",
      a: "Reconciliation — React'ning yangi va eski element daraxtini solishtirib, DOM'da nimani yangilash kerakligini aniqlash jarayoni.\nU evristikadan foydalanadi: bir xil tipdagi elementni saqlaydi, tip o'zgarsa qaytadan quradi, ro'yxatda `key` orqali moslashtiradi.",
    },
    {
      q: "Fragment (<>...</>) nima uchun?",
      lvl: "junior",
      a: "Komponent bitta root element qaytarishi kerak. Fragment ortiqcha `<div>` qo'shmasdan bir nechta elementni guruhlash imkonini beradi — DOM toza qoladi.",
      code: "return (\n  <>\n    <th>Ism</th>\n    <th>Yosh</th>\n  </>\n);",
    },
    {
      q: "Concurrent React va useTransition qachon kerak?",
      lvl: "senior",
      a: "React 18+ render'ni **uzilishli** qiladi: foydalanuvchi input ustuvor, og'ir ro'yxat filtri `startTransition` ichida.\n`useTransition` — `isPending` bilan loading holati. UI javobchanligini saqlash uchun.",
      code: "const [isPending, startTransition] = useTransition();\nstartTransition(() => setFilter(value));",
    },
    {
      q: "useSyncExternalStore nima uchun?",
      lvl: "senior",
      a: "Tashqi store (Redux, Zustand, browser API) bilan **tear-free** sinxronlash. SSR'da snapshot mosligi muhim.\n`subscribe` + `getSnapshot` — React 18 concurrent render bilan xavfsiz.",
    },
    {
      q: "React Compiler / avtomatik memoizatsiya nima?",
      lvl: "senior",
      a: "Build vaqtida komponentlarni tahlil qilib keraksiz `useMemo`/`useCallback`/`memo` ni avtomatik qo'llash.\nSenior: hali ham mental model — qaysi state qaysi subtree'ni render qiladi — kerak.",
    },
    {
      q: "Error Boundary va Suspense chegaralari?",
      lvl: "senior",
      a: "Error Boundary — faqat **class** yoki `react-error-boundary`; render/event/async ichidagi xato ushlanmaydi.\nSuspense — lazy/data uchun fallback; server streaming bilan birga ishlatiladi. Granular boundary dizayn muhim.",
    },
    {
      q: "Fiber arxitekturasi qisqacha?",
      lvl: "senior",
      a: "Har komponent **Fiber node** — linked list (child/sibling/return). Render va commit fazalari ajratilgan.\nPriority, interruptible work, time slicing shu tuzilma ustida. Reconciliation va hook tartibi Fiber bilan bog'liq.",
    },
  ],
  vue: [
    {
      q: "Vue nima va reaktivlik asosi nimada?",
      lvl: "junior",
      a: "Vue — progressiv frontend framework. State o'zgarsa, unga bog'liq DOM **avtomatik** yangilanadi (reaktivlik).\nVue 3 reaktivlikni `Proxy` orqali amalga oshiradi — obyektga o'zgarish kuzatuvchisini o'rab oladi.",
    },
    {
      q: "ref va reactive farqi (Composition API)?",
      lvl: "middle",
      a: "`ref` — har qanday qiymat (primitiv ham) uchun; JS'da `.value` orqali kiriladi (template'da kerak emas).\n`reactive` — faqat obyekt/massiv uchun, `.value` kerak emas, lekin destructure qilinsa reaktivlik yo'qoladi.\nKo'pincha `ref` afzal — universal va barqaror.",
      code: "const count = ref(0);      // count.value++\nconst state = reactive({n:0}); // state.n++",
    },
    {
      q: "computed, methods va watch farqi?",
      lvl: "middle",
      a: "`computed` — bog'liqliklari o'zgarsagina qayta hisoblanadigan **keshlangan** qiymat (hosila ma'lumot uchun).\n`methods` — har render/chaqiruvda ishlaydi, keshlanmaydi.\n`watch` — qiymat o'zgarishini kuzatib **yon-effekt** (fetch, log) bajaradi.",
    },
    {
      q: "v-if va v-show farqi?",
      lvl: "junior",
      a: "`v-if` — elementni DOM'dan butunlay qo'shadi/o'chiradi (haqiqiy yaratish/buzish), kamdan-kam o'zgaradigan holatga arzon.\n`v-show` — element doim DOM'da, faqat `display:none` bilan yashiriladi — tez-tez almashadigan holatga arzon.",
    },
    {
      q: "v-for va :key nima uchun?",
      lvl: "junior",
      a: "`v-for` ro'yxat render qiladi. `:key` har elementga barqaror identifikator beradi — Vue elementlarni samarali yangilashi va tartib o'zgarishini to'g'ri boshqarishi uchun.",
      code: '<li v-for="u in users" :key="u.id">\n  {{ u.name }}\n</li>',
    },
    {
      q: "props va emit orqali aloqa qanday bo'ladi?",
      lvl: "middle",
      a: 'Ota → bola: **props** orqali ma\'lumot pastga uzatiladi (read-only).\nBola → ota: **emit** orqali event yuqoriga yuboriladi. "Props down, events up" tamoyili.',
      code: "// bola\nconst emit = defineEmits(['update']);\nemit('update', newValue);\n// ota: <Child @update=\"onUpdate\" />",
    },
    {
      q: "Vue lifecycle hooklari qaysilar?",
      lvl: "middle",
      a: "Asosiylari (Composition API): `onMounted` (DOM tayyor, fetch shu yerda), `onUpdated` (qayta render'dan keyin), `onUnmounted` (tozalash — listener/timer o'chirish).\nSetup funksiyasining o'zi `beforeCreate`/`created` o'rnini bosadi.",
    },
    {
      q: "v-model qanday ishlaydi?",
      lvl: "middle",
      a: "`v-model` — ikki tomonlama bog'lanish (two-way binding). Aslida `:value` (yoki `modelValue`) + `@input`/`update:modelValue` ning qisqartmasi.\nCustom komponentda `defineModel()` yoki `modelValue` prop + `update:modelValue` emit orqali amalga oshiriladi.",
    },
    {
      q: "Slots nima uchun kerak?",
      lvl: "middle",
      a: "Slot — komponentga **tashqaridan kontent joylashtirish** mexanizmi (markup'ni inject qilish).\n`<slot>` default kontentni, nomli slotlar bir nechta joyni, scoped slotlar esa bola ma'lumotini ota'ga uzatishni beradi.",
      code: '<!-- Card.vue -->\n<div class="card"><slot /></div>\n<!-- ishlatish -->\n<Card>Ichidagi kontent</Card>',
    },
    {
      q: "Options API va Composition API farqi?",
      lvl: "middle",
      a: "**Options API** — kod `data`, `methods`, `computed` kabi bo'limlarga bo'linadi (boshlovchilarga oson).\n**Composition API** (`setup`/`<script setup>`) — bir vazifaga oid mantiqni bir joyga to'playdi, qayta ishlatish (composable) va TS bilan yaxshiroq ishlaydi. Katta loyihalarda afzal.",
    },
    {
      q: "Pinia / store nima uchun?",
      lvl: "middle",
      a: "Pinia — Vue'ning rasmiy holat boshqaruvchisi (Vuex o'rnini bosgan). Komponentlar orasidagi global holatni markazlashtiradi: `state`, `getters`, `actions`.\nKomponentlar orasida ko'p ulashiladigan ma'lumot (user, savatcha) uchun ishlatiladi.",
    },
    {
      q: "Reactivity: Proxy vs defineProperty (Vue 2 vs 3)?",
      lvl: "senior",
      a: "Vue 2 — `Object.defineProperty`: yangi property qo'shish, massiv indeksi cheklangan.\nVue 3 — `Proxy`: butun obyekt ushlash, Map/Set, delete qo'shish. Performance va TS integratsiyasi yaxshiroq.",
    },
    {
      q: "effectScope va composable lifecycle?",
      lvl: "senior",
      a: "`effectScope()` — bir nechta watcher/effect'ni guruhlab, scope.stop() bilan **birga tozalash**.\nKutubxona composable'larida memory leak oldini olish; test va dynamic plugin uchun muhim.",
      code: "const scope = effectScope();\nscope.run(() => { /* watchers */ });\nscope.stop();",
    },
    {
      q: "Teleport, Suspense va async setup?",
      lvl: "senior",
      a: "**Teleport** — DOM'ni boshqa joyga render (modal, tooltip).\n**Suspense** — async komponent/setup uchun fallback. `<script setup async>` — ma'lumot kelguncha parent Suspense kutadi.",
    },
    {
      q: "Provide/inject vs Pinia qachon tanlanadi?",
      lvl: "senior",
      a: "Provide/inject — **daraxt ichidagi** dependency injection, plugin/theme uchun yengil.\nPinia — global, devtools, SSR, modullar. Tez-teq o'zgaradigan global state Pinia'da; faqat subtree uchun provide/inject.",
    },
    {
      q: "Vue performance: v-memo, shallowRef, markRaw?",
      lvl: "senior",
      a: "`v-memo` — shart bajarilmasa subtree skip (React.memo o'xshash).\n`shallowRef`/`shallowReactive` — chuqur kuzatmaslik, katta obyektlar.\n`markRaw` — reaktiv qilmaslik (uchinchi tomon instance).",
    },
  ],
  next: [
    {
      q: "Next.js nima va React ustiga nima qo'shadi?",
      lvl: "junior",
      a: "Next.js — React'ga asoslangan full-stack framework. Qo'shadigan asosiy narsalar: server-side rendering (SSR/SSG), fayl asosidagi routing, API/route handlers, rasm optimizatsiyasi, kod bo'lish (code splitting) — odatda sozlamasiz.",
    },
    {
      q: "SSR, SSG, CSR va ISR farqi?",
      lvl: "middle",
      a: "**CSR** — sahifa brauzerda JS bilan quriladi (SPA).\n**SSR** — har so'rovda serverda HTML quriladi (dinamik, doim yangi).\n**SSG** — build paytida oldindan HTML quriladi (eng tez, kamdan-kam o'zgaradi).\n**ISR** — SSG, lekin sahifa fonida vaqti-vaqti bilan qayta quriladi (yangilik + tezlik).",
    },
    {
      q: "App Router va Pages Router farqi?",
      lvl: "middle",
      a: "**Pages Router** (`pages/`) — eski; `getServerSideProps`/`getStaticProps` orqali data.\n**App Router** (`app/`) — yangi (default); **Server Components**, ichki layoutlar, streaming, `async`/`await` to'g'ridan-to'g'ri komponentda. Yangi loyihalar uchun App Router tavsiya etiladi.",
    },
    {
      q: "Server Components va Client Components farqi?",
      lvl: "middle",
      a: "**Server Component** (App Router'da default) — faqat serverda render bo'ladi, brauzerga JS yubormaydi, to'g'ridan-to'g'ri DB/secret'ga kira oladi. `useState`/`onClick` ishlamaydi.\n**Client Component** — fayl tepasiga `'use client'` qo'yiladi; interaktivlik, hooklar, event'lar shu yerda.",
      code: "'use client';\nimport { useState } from 'react';",
    },
    {
      q: "Fayl asosidagi routing qanday ishlaydi?",
      lvl: "junior",
      a: "Papka tuzilmasi URL'ga aylantiriladi. App Router'da har route papkasida `page.tsx` sahifa bo'ladi.\n`app/page.tsx` → `/`, `app/blog/page.tsx` → `/blog`. `layout.tsx` umumiy o'ramni beradi.",
    },
    {
      q: "Dynamic route qanday yaratiladi?",
      lvl: "middle",
      a: "Kvadrat qavs bilan: `app/blog/[slug]/page.tsx` → `/blog/biror-narsa`. Parametr `params` orqali keladi.",
      code: "// app/blog/[slug]/page.tsx\nexport default function Page({params}) {\n  return <h1>{params.slug}</h1>;\n}\n// [...all] — catch-all",
    },
    {
      q: "Route Handler (API) nima?",
      lvl: "middle",
      a: "App Router'da `route.ts` fayli backend endpoint yaratadi (`GET`, `POST` va h.k. eksport qilinadi). Pages Router'da bu `pages/api/`.\nServer-side mantiq, tashqi API'ga so'rov, secret bilan ishlash uchun.",
      code: "// app/api/users/route.ts\nexport async function GET(){\n  return Response.json({ ok: true });\n}",
    },
    {
      q: "next/image komponenti nima beradi?",
      lvl: "junior",
      a: "`<Image>` rasmlarni avtomatik optimizatsiya qiladi: kerakli o'lcham, zamonaviy format (WebP), lazy-loading va layout shift (CLS) oldini olish. Oddiy `<img>`'dan ko'ra performans yaxshiroq.",
    },
    {
      q: "App Router'da metadata/SEO qanday qo'yiladi?",
      lvl: "middle",
      a: "`page.tsx` yoki `layout.tsx`'dan `metadata` obyekti eksport qilinadi yoki dinamik `generateMetadata` funksiyasi ishlatiladi.",
      code: "export const metadata = {\n  title: 'Bosh sahifa',\n  description: 'Tavsif...',\n};",
    },
    {
      q: "Hydration nima?",
      lvl: "middle",
      a: "Hydration — serverdan kelgan statik HTML'ga brauzerda React \"jon kiritishi\": event listener'lar biriktiriladi va sahifa interaktiv bo'ladi.\nServer va client mos kelmasa \"hydration mismatch\" xatosi chiqadi (masalan render'da `Date.now()` ishlatilsa).",
    },
    {
      q: "next/link oddiy <a> dan nimasi bilan farq qiladi?",
      lvl: "junior",
      a: "`<Link>` client-side navigatsiya beradi — sahifa to'liq qayta yuklanmaydi (SPA his), kerakli kodni oldindan **prefetch** qiladi. Oddiy `<a>` esa har safar to'liq sahifani qayta yuklaydi.",
    },
    {
      q: "App Router'da data fetching va caching qanday?",
      lvl: "middle",
      a: "Server Component'da to'g'ridan-to'g'ri `await fetch(...)` ishlatiladi. Next `fetch` natijasini default keshlaydi.\nBoshqarish: `{ cache: 'no-store' }` — keshlemaslik; `{ next: { revalidate: 60 } }` — har 60s'da yangilash (ISR'ga o'xshash).",
      code: "const res = await fetch(url, {\n  next: { revalidate: 60 }\n});",
    },
    {
      q: "Partial Prerendering (PPR) nima?",
      lvl: "senior",
      a: "Sahifaning statik qismi darhol yuboriladi, dinamik \"shell\" ichidagi bo'laklar **stream** bilan to'ldiriladi.\nStatic + personalized kontent bir sahifada — CDN tezligi + dinamik bloklar.",
    },
    {
      q: "Server Actions va xavfsizlik?",
      lvl: "senior",
      a: "`'use server'` funksiyalar — klientdan server funksiyasini chaqirish (form, mutation).\nSenior: CSRF token, auth tekshiruv, input validatsiya serverda majburiy; hech narsani client'ga ishonmaslik.",
      code: "'use server';\nexport async function createPost(formData) {\n  const session = await auth();\n  if (!session) throw new Error('Unauthorized');\n  // ...\n}",
    },
    {
      q: "Middleware va Edge runtime qachon?",
      lvl: "senior",
      a: "`middleware.ts` — so'rov **route'ga yetishdan oldin** (redirect, auth, geo, A/B).\nEdge — Node API'lar cheklangan, past latency. JWT tekshiruv, rewrite uchun; og'ir DB ishlari Node'da.",
    },
    {
      q: "next/cache: unstable_cache, revalidateTag, revalidatePath?",
      lvl: "senior",
      a: "Fetch'dan tashqari DB/so'rov natijasini keshlash: `unstable_cache(fn, keys, { tags })`.\n`revalidateTag('products')` — teg bo'yicha invalidatsiya; `revalidatePath` — route keshini yangilash. On-demand ISR pattern.",
    },
    {
      q: "Streaming SSR va loading.tsx/error.tsx?",
      lvl: "senior",
      a: "Suspense boundary'lar bilan HTML **qismma-qism** yuboriladi — TTFB yaxshi, og'ir blok kechikadi.\n`loading.tsx` — route darajasida fallback; `error.tsx` — segment xato UI (client component). Granular UX.",
    },
  ],
  reactnative: [
    {
      q: "React Native nima va React'dan farqi?",
      lvl: "junior",
      a: "React Native — React sintaksisi bilan **mobil ilova** (iOS/Android) yaratish framework'i. Brauzer DOM emas, `View`, `Text`, `Image` kabi **native komponentlar** ishlatiladi.\nReact web uchun, React Native mobil uchun. Mantiq (hooklar, state) o'xshash, lekin render qatlamlari va styling API farq qiladi.",
    },
    {
      q: "View, Text va ScrollView qachon ishlatiladi?",
      lvl: "junior",
      a: "`View` — `<div>` o'rniga konteyner (layout).\n`Text` — barcha matn **shu ichida** bo'lishi shart (to'g'ridan-to'g'ri View ichida matn yozib bo'lmaydi).\n`ScrollView` — kontent ekrandan oshganda scroll qilish uchun. Uzun ro'yxatlar uchun `FlatList` afzal (virtualizatsiya).",
      code: "import { View, Text, ScrollView } from 'react-native';\n\nexport default function Screen() {\n  return (\n    <ScrollView>\n      <View style={{ padding: 16 }}>\n        <Text>Salom, mobil!</Text>\n      </View>\n    </ScrollView>\n  );\n}",
    },
    {
      q: "React Native'da styling qanday ishlaydi?",
      lvl: "junior",
      a: "CSS fayl emas — **JavaScript obyekt** (`StyleSheet.create`). Flexbox default layout. `px`/`rem` yo'q — raqamlar **density-independent pixel** (dp).\n`StyleSheet.create` — validatsiya va performans uchun tavsiya etiladi.",
      code: "import { StyleSheet, View, Text } from 'react-native';\n\nconst styles = StyleSheet.create({\n  box: {\n    flex: 1,\n    justifyContent: 'center',\n    alignItems: 'center',\n    backgroundColor: '#fff',\n  },\n  title: { fontSize: 18, fontWeight: '600' },\n});",
    },
    {
      q: "FlatList va ScrollView farqi?",
      lvl: "middle",
      a: "`ScrollView` — barcha bolalar bir vaqtda render bo'ladi (kichik kontent uchun).\n`FlatList` — faqat ekrandagi elementlarni render qiladi (**virtualizatsiya**), katta ro'yxatlar uchun tezroq va xotira tejaydi.\n`keyExtractor`, `renderItem`, `ListEmptyComponent` — asosiy prop'lar.",
      code: "<FlatList\n  data={users}\n  keyExtractor={(item) => item.id}\n  renderItem={({ item }) => (\n    <Text>{item.name}</Text>\n  )}\n/>",
    },
    {
      q: "Expo va bare React Native workflow farqi?",
      lvl: "middle",
      a: "**Expo** — tez boshlash, managed workflow, ko'p API tayyor (kamera, push). Native modul qo'shish cheklangan (Expo Go).\n**Bare (CLI)** — to'liq native loyiha (`ios/`, `android/`), istalgan native modul, CI/CD murakkabroq.\nKo'p jamoalar Expo + **development build** bilan boshlaydi.",
    },
    {
      q: "Platform-specific kod qanday yoziladi?",
      lvl: "middle",
      a: "Bir faylda `Platform.OS === 'ios'` yoki `Platform.select()`.\nAlohida fayllar: `Button.ios.tsx` va `Button.android.tsx` — Metro avtomatik to'g'ri faylni tanlaydi.",
      code: "import { Platform, StyleSheet } from 'react-native';\n\nconst styles = StyleSheet.create({\n  btn: {\n    padding: 12,\n    ...Platform.select({\n      ios: { shadowOpacity: 0.2 },\n      android: { elevation: 4 },\n    }),\n  },\n});",
    },
    {
      q: "React Navigation asoslari?",
      lvl: "middle",
      a: "RN'da routing uchun eng keng tarqalgan kutubxona — **React Navigation**. Stack, Tab, Drawer navigatorlar.\nHar ekran komponent, `navigation.navigate('Profile', { id: 1 })` orqali o'tiladi.",
      code: "import { NavigationContainer } from '@react-navigation/native';\nimport { createNativeStackNavigator } from '@react-navigation/native-stack';\n\nconst Stack = createNativeStackNavigator();\n\nexport default function App() {\n  return (\n    <NavigationContainer>\n      <Stack.Navigator>\n        <Stack.Screen name=\"Home\" component={HomeScreen} />\n        <Stack.Screen name=\"Details\" component={DetailsScreen} />\n      </Stack.Navigator>\n    </NavigationContainer>\n  );\n}",
    },
    {
      q: "TouchableOpacity, Pressable va Button farqi?",
      lvl: "junior",
      a: "`Button` — cheklangan styling, tez prototip uchun.\n`TouchableOpacity` — bosilganda opacity o'zgaradi (klassik).\n`Pressable` — zamonaviy, `pressed` holati, hitSlop, accessibility yaxshiroq. Yangi kodda `Pressable` afzal.",
    },
    {
      q: "SafeAreaView nima uchun kerak?",
      lvl: "junior",
      a: "iPhone notch, status bar va pastki home indicator hududidan kontent chiqib ketmasligi uchun **xavfsiz zona** ichida joylashtiradi.\n`react-native-safe-area-context` dagi `SafeAreaView` yoki `useSafeAreaInsets()` keng ishlatiladi.",
    },
    {
      q: "KeyboardAvoidingView qachon kerak?",
      lvl: "middle",
      a: "Input ochilganda klaviatura kontentni yopib qo'ymasligi uchun layout'ni siljitadi.\n`behavior` iOS'da `padding`, Android'da `height` yoki `undefined` sinab ko'rish kerak — platforma farqlari bor.",
      code: "<KeyboardAvoidingView\n  behavior={Platform.OS === 'ios' ? 'padding' : undefined}\n  style={{ flex: 1 }}\n>\n  <TextInput placeholder=\"Email\" />\n</KeyboardAvoidingView>",
    },
    {
      q: "AsyncStorage nima?",
      lvl: "middle",
      a: "Mobil ilovada kichik ma'lumotlarni (token, theme, sozlamalar) **lokal** saqlash. Web'dagi `localStorage` ga o'xshash, lekin asinxron API.\nMaxfiy ma'lumotlar uchun `expo-secure-store` yoki Keychain/Keystore afzal.",
      code: "import AsyncStorage from '@react-native-async-storage/async-storage';\n\nawait AsyncStorage.setItem('token', value);\nconst token = await AsyncStorage.getItem('token');",
    },
    {
      q: "useEffect React Native'da qanday ishlatiladi?",
      lvl: "middle",
      a: "Web React bilan bir xil — fetch, subscription, timer. Qo'shimcha: `AppState` (foreground/background), `Dimensions` o'zgarishi, `BackHandler` (Android back tugmasi) kuzatish.\nUnmount'da listener va timerlarni **cleanup** qilish muhim.",
      code: "useEffect(() => {\n  const sub = AppState.addEventListener('change', (state) => {\n    if (state === 'active') refetch();\n  });\n  return () => sub.remove();\n}, []);",
    },
    {
      q: "Hermes engine nima?",
      lvl: "middle",
      a: "Hermes — React Native uchun optimallashtirilgan **JavaScript engine** (bytecode, tezroq cold start, kamroq xotira).\nAndroid'da default, iOS'da ham yoqish mumkin. Production build'da foyda beradi.",
    },
    {
      q: "Bridge va New Architecture (Fabric, TurboModules) nima?",
      lvl: "middle",
      a: "Eski **Bridge** — JS va native o'rtasida JSON serializatsiya (sekin bo'lishi mumkin).\n**New Architecture** — JSI orqali to'g'ridan-to'g'ri chaqiruv: **Fabric** (render), **TurboModules** (native modullar). Sync va tezroq UI yangilanish.",
    },
    {
      q: "Image komponenti va optimizatsiya?",
      lvl: "middle",
      a: "`Image` — `source={{ uri }}` bilan tarmoqdan yuklaydi. Katta rasmlar uchun o'lchamni oldindan bilish, `resizeMode`, cache kutubxonalari (`react-native-fast-image` yoki Expo Image).\nLayout shift oldini olish uchun width/height berish yaxshi amaliyot.",
    },
    {
      q: "StyleSheet vs inline style — qaysi biri?",
      lvl: "junior",
      a: "Inline `{ flex: 1 }` tez prototip uchun. Production'da `StyleSheet.create` — referensiya barqaror, validatsiya, biroz performans.\nDinamik ranglar uchun `[styles.btn, isActive && styles.active]` pattern ishlatiladi.",
    },
    {
      q: "Native module va JSI integratsiyasi?",
      lvl: "senior",
      a: "Murakkab platforma API (Bluetooth, custom camera) — **Turbo Module** + C++/Swift/Kotlin.\nJSI — JS'dan to'g'ridan-to'g'ri native ob'ekt (Bridge'siz). Sync chaqiruv, performans, lekin thread xavfsizligi muhim.",
    },
    {
      q: "Reanimated va UI thread animatsiyasi?",
      lvl: "senior",
      a: "**react-native-reanimated** — worklet'lar UI thread'da ishlaydi, JS thread bloklanmaydi.\nGesture Handler bilan birga — 60fps scroll/parallax. `useSharedValue`, `withTiming` — senior mobil intervyu mavzusi.",
    },
    {
      q: "Flipper, Metro bundler va release optimizatsiya?",
      lvl: "senior",
      a: "Metro — RN bundler (transform, HMR). Release: Hermes bytecode, ProGuard/R8, asset shrink.\nProfiling: Flipper/React DevTools, Systrace. Bundle size va startup time KPI.",
    },
    {
      q: "Deep linking va universal links?",
      lvl: "senior",
      a: "Custom scheme (`myapp://`) va HTTPS universal/app links — push notification, email'dan ekranga o'tish.\nReact Navigation `linking` config, iOS Associated Domains, Android intent-filter — platforma sozlama kerak.",
    },
    {
      q: "Offline-first va sync strategiyasi?",
      lvl: "senior",
      a: "Lokal DB (WatermelonDB, SQLite) + queue mutation + conflict resolution.\nNetInfo holati, optimistic UI, retry. Senior: eventual consistency va foydalanuvchi tajribasi dizayni.",
    },
  ],
  code: [
    {
      q: "Closure: hisoblagich (counter) funksiyasini yozing",
      lvl: "middle",
      a: "Funksiya ichidagi `count` tashqaridan ko'rinmaydi, lekin qaytgan funksiya uni \"eslab\" qoladi — bu closure.\nIntervyuda: private holat, factory pattern misoli sifatida so'raladi.",
      code: "function createCounter(start = 0) {\n  let count = start;\n\n  return {\n    increment() { return ++count; },\n    decrement() { return --count; },\n    getValue() { return count; },\n  };\n}\n\nconst counter = createCounter(10);\ncounter.increment(); // 11\ncounter.getValue();  // 11",
    },
    {
      q: "Debounce funksiyasini yozing",
      lvl: "middle",
      a: "Foydalanuvchi yozishni to'xtatgandan keyin funksiya **bir marta** ishga tushadi. Search input, resize uchun ideal.\nAsosiy g'oya: har chaqiruvda oldingi timerni bekor qilish.",
      code: "function debounce(fn, delay = 300) {\n  let timerId;\n\n  return function (...args) {\n    clearTimeout(timerId);\n    timerId = setTimeout(() => fn.apply(this, args), delay);\n  };\n}\n\n// ishlatish\nconst search = debounce((q) => fetch(`/api?q=${q}`), 400);\ninput.addEventListener('input', (e) => search(e.target.value));",
    },
    {
      q: "Throttle funksiyasini yozing",
      lvl: "middle",
      a: "Funksiya har `delay` ms da **ko'pi bilan bir marta** ishlaydi. Scroll, mousemove uchun.\nDebounce'dan farqi: voqea davom etsa ham vaqt-o'vaqt ishga tushadi.",
      code: "function throttle(fn, delay = 200) {\n  let last = 0;\n\n  return function (...args) {\n    const now = Date.now();\n    if (now - last >= delay) {\n      last = now;\n      fn.apply(this, args);\n    }\n  };\n}\n\nwindow.addEventListener('scroll', throttle(onScroll, 150));",
    },
    {
      q: "Ichma-ich massivni tekislash (flatten) funksiyasini yozing",
      lvl: "middle",
      a: "Rekursiv yoki `reduce` + `concat` bilan. Cheksiz chuqurlik uchun rekursiya.\n`Array.flat(Infinity)` bilasiz, lekin intervyuda qo'lda yozish so'raladi.",
      code: "function flatten(arr) {\n  return arr.reduce((acc, item) => {\n    return acc.concat(\n      Array.isArray(item) ? flatten(item) : item\n    );\n  }, []);\n}\n\nflatten([1, [2, [3, 4]], 5]); // [1, 2, 3, 4, 5]",
    },
    {
      q: "Array.prototype.map ni qo'lda implement qiling",
      lvl: "middle",
      a: "Yangi massiv qaytaradi, asl massiv o'zgarmaydi. `thisArg` ixtiyoriy — callback ichidagi `this` uchun.",
      code: "function myMap(array, callback, thisArg) {\n  const result = [];\n  for (let i = 0; i < array.length; i++) {\n    if (i in array) {\n      result.push(callback.call(thisArg, array[i], i, array));\n    }\n  }\n  return result;\n}\n\nmyMap([1, 2, 3], (x) => x * 2); // [2, 4, 6]",
    },
    {
      q: "Curry funksiyasini yozing",
      lvl: "middle",
      a: "Ko'p argumentli funksiyani ketma-ket bir argumentli chaqiruvlarga aylantiradi.\nMasalan: `sum(1)(2)(3)` → 6.",
      code: "function curry(fn) {\n  return function curried(...args) {\n    if (args.length >= fn.length) {\n      return fn.apply(this, args);\n    }\n    return (...next) => curried(...args, ...next);\n  };\n}\n\nconst sum = curry((a, b, c) => a + b + c);\nsum(1)(2)(3); // 6\nsum(1, 2)(3); // 6",
    },
    {
      q: "Memoize (keshlash) funksiyasini yozing",
      lvl: "middle",
      a: "Bir xil argumentlar bilan qayta chaqirilganda natijani keshdan qaytaradi. Og'ir hisoblar uchun foydali.\nEslatma: obyekt argumentlar referensiya bo'yicha farq qiladi.",
      code: "function memoize(fn) {\n  const cache = new Map();\n\n  return function (...args) {\n    const key = JSON.stringify(args);\n    if (cache.has(key)) return cache.get(key);\n\n    const result = fn.apply(this, args);\n    cache.set(key, result);\n    return result;\n  };\n}\n\nconst slowSquare = memoize((n) => n * n);",
    },
    {
      q: "Promise-based sleep funksiyasini yozing",
      lvl: "junior",
      a: "`async/await` bilan kechikish qo'shish uchun ishlatiladi. Test, animatsiya ketma-ketligi, retry logikasi.",
      code: "function sleep(ms) {\n  return new Promise((resolve) => setTimeout(resolve, ms));\n}\n\nasync function demo() {\n  console.log('start');\n  await sleep(1000);\n  console.log('1 soniya o\'tdi');\n}",
    },
    {
      q: "Ikki sonning yig'indisi target ga teng indekslarni toping (Two Sum)",
      lvl: "middle",
      a: "Har element uchun `target - current` ni Map'da qidiring — O(n) vaqt.\nIntervyudagi eng klassik massiv masalalaridan biri.",
      code: "function twoSum(nums, target) {\n  const seen = new Map(); // qiymat -> indeks\n\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) {\n      return [seen.get(need), i];\n    }\n    seen.set(nums[i], i);\n  }\n  return null;\n}\n\ntwoSum([2, 7, 11, 15], 9); // [0, 1]",
    },
    {
      q: "Palindrom tekshiruvchi funksiya yozing",
      lvl: "junior",
      a: "Boshidan va oxiridan harflarni solishtiring. Bo'shliq va registrni e'tiborsiz qoldirish versiyasi ham so'ralishi mumkin.",
      code: "function isPalindrome(str) {\n  const s = str.toLowerCase().replace(/[^a-z0-9]/g, '');\n  let left = 0;\n  let right = s.length - 1;\n\n  while (left < right) {\n    if (s[left] !== s[right]) return false;\n    left++;\n    right--;\n  }\n  return true;\n}\n\nisPalindrome('A man a plan a canal Panama'); // true",
    },
    {
      q: "Funksiya.bind ni qo'lda implement qiling (myBind)",
      lvl: "middle",
      a: "`this` ni bog'lash va qisman argument berish (partial application).\nAsosiy: `Function.prototype.call` orqali chaqirish.",
      code: "function myBind(fn, thisArg, ...boundArgs) {\n  return function (...args) {\n    return fn.apply(thisArg, [...boundArgs, ...args]);\n  };\n}\n\nconst user = { name: 'Ali' };\nfunction greet(greeting) {\n  return `${greeting}, ${this.name}`;\n}\nconst bound = myBind(greet, user, 'Salom');\nbound(); // 'Salom, Ali'",
    },
    {
      q: "compose va pipe funksiyalarini yozing",
      lvl: "middle",
      a: "`compose(f, g)(x)` → `f(g(x))` — o'ngdan chapga.\n`pipe` — chapdan o'ngga. Functional programming intervyularida tez-tez chiqadi.",
      code: "const compose = (...fns) => (x) =>\n  fns.reduceRight((acc, fn) => fn(acc), x);\n\nconst pipe = (...fns) => (x) =>\n  fns.reduce((acc, fn) => fn(acc), x);\n\nconst double = (n) => n * 2;\nconst inc = (n) => n + 1;\n\ncompose(double, inc)(3); // (3+1)*2 = 8\npipe(inc, double)(3);    // (3+1)*2 = 8",
    },
    {
      q: "Oddiy EventEmitter klassini yozing",
      lvl: "middle",
      a: "Pub/sub pattern: `on`, `off`, `emit`. Node.js va frontend'da event-driven arxitektura uchun asos.",
      code: "class EventEmitter {\n  #events = {};\n\n  on(event, handler) {\n    (this.#events[event] ||= []).push(handler);\n    return () => this.off(event, handler);\n  }\n\n  off(event, handler) {\n    this.#events[event] = (this.#events[event] || [])\n      .filter((h) => h !== handler);\n  }\n\n  emit(event, ...args) {\n    (this.#events[event] || []).forEach((h) => h(...args));\n  }\n}",
    },
    {
      q: "Massivdagi takrorlanuvchi elementni toping",
      lvl: "junior",
      a: "Set yordamida O(n). `[1,3,2,3,4]` → `3`.\nIndeks kerak bo'lsa Map ham ishlatiladi.",
      code: "function findDuplicate(nums) {\n  const seen = new Set();\n  for (const n of nums) {\n    if (seen.has(n)) return n;\n    seen.add(n);\n  }\n  return null;\n}\n\nfindDuplicate([1, 3, 2, 3, 4]); // 3",
    },
    {
      q: "Deep clone funksiyasini yozing (JSON'siz)",
      lvl: "middle",
      a: "Rekursiv nusxalash: massiv, oddiy obyekt, Date. `structuredClone()` zamonaviy alternativa.\nJSON usuli Date, Map, funksiyalarni yo'qotadi — cheklovni aytish kerak.",
      code: "function deepClone(value) {\n  if (value === null || typeof value !== 'object') return value;\n  if (value instanceof Date) return new Date(value);\n  if (Array.isArray(value)) return value.map(deepClone);\n\n  return Object.fromEntries(\n    Object.entries(value).map(([k, v]) => [k, deepClone(v)])\n  );\n}",
    },
    {
      q: "Anagram tekshiruvchi funksiya yozing",
      lvl: "junior",
      a: "Harflar chastotasi bir xil bo'lishi kerak. Sort yoki harf sanog'i (Map) bilan.",
      code: "function isAnagram(a, b) {\n  const norm = (s) => s.toLowerCase().replace(/\\s/g, '');\n  const x = norm(a);\n  const y = norm(b);\n  if (x.length !== y.length) return false;\n\n  const count = (s) => [...s].sort().join('');\n  return count(x) === count(y);\n}\n\nisAnagram('listen', 'silent'); // true",
    },
    {
      q: "Fetch retry (qayta urinish) funksiyasini yozing",
      lvl: "middle",
      a: "Tarmoq xatolarida bir necha marta urinish — exponential backoff bilan.\nProduction API client'larda standart pattern.",
      code: "async function fetchWithRetry(url, options = {}, retries = 3) {\n  for (let i = 0; i < retries; i++) {\n    try {\n      const res = await fetch(url, options);\n      if (!res.ok) throw new Error(res.statusText);\n      return res;\n    } catch (err) {\n      if (i === retries - 1) throw err;\n      await new Promise((r) => setTimeout(r, 2 ** i * 300));\n    }\n  }\n}",
    },
    {
      q: "Capitalize (har bir so'z bosh harfi) funksiyasini yozing",
      lvl: "junior",
      a: "String manipulyatsiya — split, map, join. Frontend intervyularida oddiy, lekin tez-tez beriladi.",
      code: "function capitalizeWords(str) {\n  return str\n    .trim()\n    .split(/\\s+/)\n    .map((word) => word[0].toUpperCase() + word.slice(1).toLowerCase())\n    .join(' ');\n}\n\ncapitalizeWords('frontend intervyu tayyorgarlik');\n// 'Frontend Intervyu Tayyorgarlik'",
    },
    {
      q: "LRU Cache implement qiling",
      lvl: "senior",
      a: "Least Recently Used — cheklangan hajmda kesh; eng kam ishlatilgan element o'chiriladi.\nMap + doubly linked list yoki Map tartibi bilan O(1) get/set. System design + kod intervyusi.",
      code: "class LRUCache {\n  constructor(capacity) {\n    this.cap = capacity;\n    this.map = new Map();\n  }\n  get(key) {\n    if (!this.map.has(key)) return -1;\n    const val = this.map.get(key);\n    this.map.delete(key);\n    this.map.set(key, val);\n    return val;\n  }\n  put(key, value) {\n    if (this.map.has(key)) this.map.delete(key);\n    this.map.set(key, value);\n    if (this.map.size > this.cap) {\n      const oldest = this.map.keys().next().value;\n      this.map.delete(oldest);\n    }\n  }\n}",
    },
    {
      q: "Promise.all vs Promise.allSettled vs Promise.race?",
      lvl: "senior",
      a: "`all` — biri reject bo'lsa hammasi bekor.\n`allSettled` — har biri `{status, value/reason}`; qisman muvaffaqiyat.\n`race` — birinchi tugagan (yutgan yoki yutqazgan). Timeout pattern: `Promise.race([fetch, sleep(5000)])`.",
    },
    {
      q: "Task queue (async) implement qiling",
      lvl: "senior",
      a: "Parallelizm chegarasi bilan navbat: bir vaqtda N ta vazifa.\nFrontend'da upload batch, rate-limited API chaqiruvlar uchun.",
      code: "async function runQueue(tasks, concurrency = 2) {\n  const results = [];\n  let i = 0;\n\n  async function worker() {\n    while (i < tasks.length) {\n      const idx = i++;\n      results[idx] = await tasks[idx]();\n    }\n  }\n\n  await Promise.all(\n    Array.from({ length: concurrency }, worker)\n  );\n  return results;\n}",
    },
    {
      q: "Binary search implement qiling",
      lvl: "senior",
      a: "Tartiblangan massivda O(log n). Frontend'da sorted list, pagination boundary, performance savollarida ham chiqadi.",
      code: "function binarySearch(arr, target) {\n  let lo = 0;\n  let hi = arr.length - 1;\n\n  while (lo <= hi) {\n    const mid = (lo + hi) >> 1;\n    if (arr[mid] === target) return mid;\n    if (arr[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}",
    },
    {
      q: "DOM event delegation implement qiling",
      lvl: "senior",
      a: "Ko'p element o'rniga bitta ota listener — dynamic ro'yxatlar uchun.\n`event.target` closest bilan aniqlash. Memory va performance afzalligi.",
      code: "listEl.addEventListener('click', (e) => {\n  const item = e.target.closest('[data-id]');\n  if (!item || !listEl.contains(item)) return;\n  handleSelect(item.dataset.id);\n});",
    },
    {
      q: "Observable / RxJS-style stream (oddiy) yozing",
      lvl: "senior",
      a: "Subscribe/unsubscribe, push qiymat. Event stream, WebSocket wrapper, reactive UI pattern.\nSenior: unsubscribe memory leak, cold vs hot stream farqi.",
      code: "function createObservable(subscribeFn) {\n  return {\n    subscribe(observer) {\n      return subscribeFn({\n        next: observer.next,\n        error: observer.error,\n        complete: observer.complete,\n      });\n    },\n  };\n}",
    },
  ],
};

/* ====================== HOLAT ====================== */
let current = "html";
let level = "all";
let query = "";
let view = "list";
let known = {}; // {questionKey: true}
let cardIndex = 0;
let cardRevealed = false;
let tabsReady = false;
let searchTimer = null;

const STORAGE_KEY = "fe_intervyu_known";

const $ = (id) => document.getElementById(id);

function clearEl(el) {
  while (el.firstChild) el.removeChild(el.firstChild);
}

const hasStorage =
  typeof window !== "undefined" &&
  window.storage &&
  typeof window.storage.get === "function";

function loadKnownSync() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

async function loadKnown() {
  const local = loadKnownSync();
  if (!hasStorage) return local;
  try {
    const r = await Promise.race([
      window.storage.get(STORAGE_KEY, false),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("storage timeout")), 1500),
      ),
    ]);
    if (r && r.value) return JSON.parse(r.value);
  } catch (e) {}
  return local;
}

async function saveKnown() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(known));
  } catch (e) {}
  if (!hasStorage) return;
  try {
    await window.storage.set(STORAGE_KEY, JSON.stringify(known), false);
  } catch (e) {}
}
function keyOf(topic, i) {
  return topic + ":" + i;
}

/* ====================== RENDER YORDAMCHILARI ====================== */
function esc(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
function inline(text) {
  let s = esc(text);
  s = s.replace(/`([^`]+)`/g, (m, p) => "<code>" + p + "</code>");
  s = s.replace(
    /\*\*([^*]+)\*\*/g,
    (m, p) => "<strong>" + p + "</strong>",
  );
  return s;
}
function answerHTML(item) {
  let html = "";
  item.a.split("\n").forEach((line) => {
    if (line.trim()) html += "<p>" + inline(line) + "</p>";
  });
  if (item.code) {
    html += "<pre><code>" + esc(item.code) + "</code></pre>";
  }
  return html;
}
function filtered() {
  const list = DATA[current] || [];
  const q = query.trim().toLowerCase();
  return list
    .map((it, i) => ({ it, i }))
    .filter(({ it }) => {
      if (level !== "all" && it.lvl !== level) return false;
      if (
        q &&
        !(
          it.q.toLowerCase().includes(q) || it.a.toLowerCase().includes(q)
        )
      )
        return false;
      return true;
    });
}

function switchTopic(id) {
  if (!DATA[id]) return;
  current = id;
  query = "";
  const searchEl = $("search");
  if (searchEl) searchEl.value = "";
  cardIndex = 0;
  cardRevealed = false;
  updateHeader();
  updateTabs();
  renderProgress();
  renderContent();
}

function initTabs() {
  if (tabsReady) return;
  const tabs = $("tabs");
  TOPICS.forEach((t) => {
    const total = (DATA[t.id] || []).length;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tab";
    b.setAttribute("data-topic", t.id);
    b.style.setProperty("--tc", t.color);

    const dot = document.createElement("span");
    dot.className = "dot";
    dot.style.background = t.color;

    const label = document.createElement("span");
    label.className = "tab-label";
    label.textContent = t.label;

    const cnt = document.createElement("span");
    cnt.className = "cnt";
    cnt.textContent = String(total);

    b.appendChild(dot);
    b.appendChild(label);
    b.appendChild(document.createTextNode(" "));
    b.appendChild(cnt);

    const topicId = t.id;
    b.addEventListener("click", (e) => {
      e.preventDefault();
      switchTopic(topicId);
    });

    tabs.appendChild(b);
  });

  tabsReady = true;
}

function updateTabs() {
  initTabs();
  $("tabs").querySelectorAll(".tab[data-topic]").forEach((b) => {
    b.classList.toggle("active", b.getAttribute("data-topic") === current);
  });
}

/* ====================== PROGRESS ====================== */
function renderProgress() {
  const list = DATA[current] || [];
  const total = list.length;
  let cnt = 0;
  list.forEach((_, i) => {
    if (known[keyOf(current, i)]) cnt++;
  });
  $("knownCount").textContent = cnt;
  $("totalCount").textContent = total;
  const pct = total ? Math.round((cnt / total) * 100) : 0;
  $("barFill").style.width = pct + "%";
}

function knowBtnHTML(isKnown) {
  return (
    '<button type="button" class="know-btn' +
    (isKnown ? " on" : "") +
    '">' +
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg>' +
    '<span class="know-label">' +
    (isKnown ? "Bilaman" : "Bilaman deb belgilash") +
    "</span></button>"
  );
}

function bindKnowBtn(btn, k, card) {
  btn.onclick = (e) => {
    e.stopPropagation();
    if (known[k]) delete known[k];
    else known[k] = true;
    saveKnown();
    const on = !!known[k];
    card.classList.toggle("known", on);
    btn.classList.toggle("on", on);
    btn.querySelector(".know-label").textContent = on
      ? "Bilaman"
      : "Bilaman deb belgilash";
    renderProgress();
  };
}

function fillAnswer(ans, it, k, card) {
  ans.innerHTML = answerHTML(it) + knowBtnHTML(!!known[k]);
  bindKnowBtn(ans.querySelector(".know-btn"), k, card);
}

/* ====================== LIST VIEW ====================== */
function renderList() {
  const root = $("listView");
  clearEl(root);
  const items = filtered();
  if (!items.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent =
      "Bu filtr bo'yicha savol topilmadi. Qidiruv yoki darajani o'zgartiring.";
    root.appendChild(empty);
    return;
  }
  const color = (TOPICS.find((t) => t.id === current) || {}).color;
  items.forEach(({ it, i }) => {
    const k = keyOf(current, i);
    const isKnown = !!known[k];
    const card = document.createElement("div");
    card.className = "card" + (isKnown ? " known" : "");
    card.style.setProperty("--tc", color);

    const head = document.createElement("div");
    head.className = "card-head";

    const qmark = document.createElement("span");
    qmark.className = "qmark";
    qmark.textContent = String(i + 1).padStart(2, "0");

    const qtext = document.createElement("span");
    qtext.className = "qtext";
    qtext.textContent = it.q;

    const qmeta = document.createElement("span");
    qmeta.className = "qmeta";
    qmeta.innerHTML =
      '<span class="lvl ' +
      it.lvl +
      '">' +
      it.lvl +
      '</span><svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>';

    head.appendChild(qmark);
    head.appendChild(qtext);
    head.appendChild(qmeta);

    const ans = document.createElement("div");
    ans.className = "answer";

    head.onclick = () => {
      const opening = !card.classList.contains("open");
      card.classList.toggle("open");
      if (opening && !ans.dataset.loaded) {
        fillAnswer(ans, it, k, card);
        ans.dataset.loaded = "1";
      }
    };

    card.appendChild(head);
    card.appendChild(ans);
    root.appendChild(card);
  });
}

/* ====================== CARD (FLASHCARD) VIEW ====================== */
function renderCard() {
  const root = $("cardView");
  clearEl(root);
  const items = filtered();
  if (!items.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = "Bu filtr bo'yicha savol topilmadi.";
    root.appendChild(empty);
    return;
  }
  if (cardIndex >= items.length) cardIndex = 0;
  const { it, i } = items[cardIndex];
  const k = keyOf(current, i);
  const isKnown = !!known[k];
  const color = (TOPICS.find((t) => t.id === current) || {}).color;

  const counter = document.createElement("div");
  counter.className = "flash-counter";
  counter.textContent = cardIndex + 1 + " / " + items.length;
  root.appendChild(counter);

  const card = document.createElement("div");
  card.className = "flash-card" + (isKnown ? " known" : "");
  card.style.setProperty("--tc", color);

  const meta = document.createElement("div");
  meta.className = "flash-meta";
  meta.innerHTML =
    '<span class="lvl ' + it.lvl + '">' + it.lvl + "</span>";
  card.appendChild(meta);

  const qEl = document.createElement("div");
  qEl.className = "flash-q";
  qEl.style.marginTop = "8px";
  qEl.textContent = it.q;
  card.appendChild(qEl);

  const ans = document.createElement("div");
  ans.className = "flash-ans" + (cardRevealed ? " show" : "");
  if (cardRevealed) {
    ans.innerHTML = answerHTML(it);
  }
  card.appendChild(ans);

  if (!cardRevealed) {
    const revealBtn = document.createElement("button");
    revealBtn.type = "button";
    revealBtn.className = "reveal-btn";
    revealBtn.textContent = "Javobni ko'rsatish";
    revealBtn.addEventListener("click", () => {
      cardRevealed = true;
      renderCard();
    });
    card.appendChild(revealBtn);
  }

  root.appendChild(card);

  const nav = document.createElement("div");
  nav.className = "flash-nav";

  const prevBtn = document.createElement("button");
  prevBtn.type = "button";
  prevBtn.id = "prevBtn";
  prevBtn.textContent = "← Oldingi";
  prevBtn.disabled = cardIndex === 0;
  prevBtn.addEventListener("click", () => {
    if (cardIndex > 0) {
      cardIndex--;
      cardRevealed = false;
      renderCard();
    }
  });

  const markBtn = document.createElement("button");
  markBtn.type = "button";
  markBtn.id = "markBtn";
  markBtn.className = "mark" + (isKnown ? " on" : "");
  markBtn.textContent = isKnown ? "✓ Bilaman" : "Bilaman";
  markBtn.addEventListener("click", () => {
    if (known[k]) delete known[k];
    else known[k] = true;
    saveKnown();
    renderCard();
    renderProgress();
  });

  const nextBtn = document.createElement("button");
  nextBtn.type = "button";
  nextBtn.id = "nextBtn";
  nextBtn.textContent = "Keyingi →";
  nextBtn.disabled = cardIndex === items.length - 1;
  nextBtn.addEventListener("click", () => {
    if (cardIndex < items.length - 1) {
      cardIndex++;
      cardRevealed = false;
      renderCard();
    }
  });

  nav.appendChild(prevBtn);
  nav.appendChild(markBtn);
  nav.appendChild(nextBtn);
  root.appendChild(nav);
}

function updateHeader() {
  const t = TOPICS.find((x) => x.id === current);
  if (!t) return;
  $("topicTitle").textContent = t.label;
  $("topicDesc").textContent = t.desc;
  document.documentElement.style.setProperty("--tc-active", t.color);
}

function renderContent() {
  if (view === "list") {
    $("listView").style.display = "";
    $("cardView").style.display = "none";
    renderList();
  } else {
    $("listView").style.display = "none";
    $("cardView").style.display = "";
    renderCard();
  }
}

/* ====================== UMUMIY ====================== */
function renderAll() {
  updateHeader();
  updateTabs();
  renderProgress();
  renderContent();
}
function setView(v) {
  if (view === v) return;
  view = v;
  $("vList").classList.toggle("active", v === "list");
  $("vCard").classList.toggle("active", v === "card");
  cardRevealed = false;
  renderContent();
}
function setLevel(l, el) {
  level = l;
  document
    .querySelectorAll(".chip")
    .forEach((c) => c.classList.remove("active"));
  el.classList.add("active");
  cardIndex = 0;
  cardRevealed = false;
  renderProgress();
  renderContent();
}

function initApp() {
  window.setView = setView;
  window.setLevel = setLevel;
  window.switchTopic = switchTopic;

  const searchEl = $("search");
  if (searchEl) {
    searchEl.addEventListener("input", (e) => {
      query = e.target.value;
      cardIndex = 0;
      cardRevealed = false;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(renderContent, 180);
    });
  }

  let n = 0;
  Object.values(DATA).forEach((a) => (n += a.length));
  $("totalSub").textContent = "// " + n + " ta savol · junior · middle · senior";

  known = loadKnownSync();
  renderAll();

  loadKnown().then((data) => {
    if (data && Object.keys(data).length) {
      known = data;
      renderProgress();
      renderContent();
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
