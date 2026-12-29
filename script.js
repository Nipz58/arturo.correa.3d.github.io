const $ = (s, r = document) => r.querySelector(s);
const el = (tag, props = {}, ...kids) => {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
};

// El inglés está en index.html; el español, en los atributos data-es.
const fixed = [...document.querySelectorAll("[data-es]")].map((n) => ({ n, en: n.textContent, es: n.dataset.es }));
let lang = new URLSearchParams(location.search).get("lang") === "es" ? "es" : "en";
const relabel = [];

const viewer = $("#viewer");
viewer.addEventListener("click", () => viewer.close());
function view(img, title) {
  const big = $("img", viewer);
  big.src = img.src;
  big.alt = title;
  viewer.showModal();
}

function work(t, first) {
  const imgs = t.imagenes.map((im, i) =>
    el("img", { loading: first ? "eager" : "lazy", src: im.src, alt: i && !t.mosaico ? "" : t.titulo, className: i && !t.mosaico ? "" : "on" }));
  const shot = (list) => {
    const b = el("button", { type: "button", className: "shot" }, ...list);
    b.onclick = () => view(list.find((n) => n.classList.contains("on")), t.titulo);
    relabel.push(() => b.setAttribute("aria-label", (lang === "es" ? "Ampliar " : "Enlarge ") + t.titulo));
    return b;
  };
  const shots = el("div", { className: "shots" }, ...(t.mosaico ? imgs.map((n) => shot([n])) : [shot(imgs)]));
  if (t.mosaico) shots.style.setProperty("--n", imgs.length);

  const text = el("div", {}, el("h3", { textContent: t.titulo }));
  if (t.credito) {
    const p = el("p");
    relabel.push(() => { p.textContent = t.credito[lang]; });
    text.append(p);
  }
  const links = el("p", { className: "links" }, el("a", { href: "https://www.artstation.com/artwork/" + t.artstation, textContent: "ArtStation" }));
  if (t.video) links.append(el("a", { href: t.video, className: "play", textContent: "Video" }));
  text.append(links);
  const caption = el("div", { className: "caption" }, text);

  if (!t.mosaico && imgs.length > 1) {
    let turns = 0;
    const next = el("button", { type: "button", className: "next" });
    const name = () => {
      const now = t.imagenes[turns % imgs.length].nombre[lang];
      next.textContent = now;
      next.setAttribute("aria-label", `${now}. ${lang === "es" ? "Ver otro render de" : "Show another render of"} ${t.titulo}`);
    };
    next.onclick = () => {
      turns++;
      imgs.forEach((n, i) => n.classList.toggle("on", i === turns % imgs.length));
      next.style.setProperty("--turn", turns);
      name();
    };
    relabel.push(name);
    caption.append(next);
  }

  const card = el("article", { className: "work" }, shots, caption);
  card.style.setProperty("--span", t.ancho);
  card.style.setProperty("--ratio", t.proporcion);
  if (t.foco) card.style.setProperty("--foco", t.foco);
  return card;
}

$("#grid").append(...TRABAJOS.map((t, i) => work(t, i === 0)));

function setLang() {
  document.documentElement.lang = lang;
  document.title = lang === "es" ? "Arturo Correa, artista 3D" : "Arturo Correa, 3D Artist";
  fixed.forEach((f) => { f.n.textContent = f[lang]; });
  relabel.forEach((f) => f());
  $(".lang").textContent = lang === "es" ? "English" : "Español";
  $(".lang").lang = lang === "es" ? "en" : "es";
  $("#xp").replaceChildren(...EXPERIENCIA.map((x) =>
    el("div", {}, el("dt", { textContent: x.fecha[lang] }), el("dd", {}, el("h3", { textContent: x.titulo }), el("p", { textContent: x.texto[lang] })))));
}
// Los enlaces a otras webs se abren en una pestaña nueva.
document.querySelectorAll('a[href^="https://"]').forEach((a) => { a.target = "_blank"; a.rel = "noopener"; });
$(".lang").onclick = () => { lang = lang === "es" ? "en" : "es"; setLang(); };
setLang();

// Al bajar, el nombre de la intro sube y encoge hasta encajar en la barra, y el menú marca la sección actual.
const big = $("h1");
const small = $(".id strong");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const navLinks = [...document.querySelectorAll("nav a")];
const sections = navLinks.map((a) => $(a.hash));
let from, to;
function measure() {
  big.style.transform = "none";
  const b = big.getBoundingClientRect();
  const s = small.getBoundingClientRect();
  from = { x: b.left, y: b.top + scrollY, h: b.height };
  to = { x: s.left, y: s.top, h: s.height };
  follow();
}
function follow() {
  const p = Math.min(1, Math.max(0, scrollY / (from.y - to.y)));
  document.documentElement.classList.toggle("docked", p === 1);
  if (!still.matches) big.style.transform = `translateX(${(to.x - from.x) * p}px) scale(${1 + (to.h / from.h - 1) * p})`;
  const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  const now = end ? sections.length - 1 : sections.findLastIndex((n) => n.getBoundingClientRect().top < innerHeight * 0.4);
  navLinks.forEach((a, i) => (i === now ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
}
addEventListener("scroll", follow, { passive: true });
addEventListener("resize", measure);
document.fonts.ready.then(measure);
measure();
