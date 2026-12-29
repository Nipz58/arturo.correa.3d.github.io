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
  if (t.video) links.append(el("a", { href: t.video, textContent: "Video" }));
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

$("#cover").append(work(TRABAJOS[0], true));
$("#grid").append(...TRABAJOS.slice(1).map((t) => work(t)));

function setLang() {
  document.documentElement.lang = lang;
  document.title = lang === "es" ? "Arturo Correa, generalista 3D" : "Arturo Correa, 3D generalist";
  fixed.forEach((f) => { f.n.textContent = f[lang]; });
  relabel.forEach((f) => f());
  $(".lang").textContent = lang === "es" ? "English" : "Español";
  $(".lang").lang = lang === "es" ? "en" : "es";
  $("#xp").replaceChildren(...EXPERIENCIA.map((x) =>
    el("div", {}, el("dt", { textContent: x.fecha[lang] }), el("dd", {}, el("h3", { textContent: x.titulo }), el("p", { textContent: x.texto[lang] })))));
}
$(".lang").onclick = () => { lang = lang === "es" ? "en" : "es"; setLang(); };
setLang();
