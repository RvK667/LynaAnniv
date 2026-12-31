// ✏️ Les textes sous les photos, dans l'ordre
const LEGENDES = [
  "C’est grave la première photo que j’ai prise de toi",
  "Là, c’est grave quand j’étais venu te passer la bague là (le tout premier cadeau que je t’ai fait, dingue)",
  "La première fois que j’ai vu tes seins quoi, truc de fou (mskn tsio)",
  "Là, c’était notre première Saint-Valentin ensemble, trop bien quoi",
  "Et là, c’est juste nous en mode trop cute #CoupleGoal"
];
// ✏️ Vos photos
const PHOTOS = [1, 2, 3, 4, 5].map(n => `images/photo${n}.jpg`);
const FIN = 5.6; // longueur totale du parcours (intro = 0 à 1)

const $ = id => document.getElementById(id);
const clamp = v => Math.max(0, Math.min(1, v));

const photos = PHOTOS.map((p, i) => {
  const el = document.createElement("div");
  el.className = "photo";
  el.style.zIndex = i;
  el.textContent = "♥ " + p.split("/").pop(); // visible si l'image manque
  const img = new Image();
  img.alt = `Souvenir ${i + 1}`;
  img.onerror = () => img.remove();
  img.src = p;
  el.append(img);
  $("window").append(el);
  return el;
});

let pos = 0, cible = 0, mx = 0, my = 0;
const avancer = d => cible = Math.max(0, Math.min(FIN, cible + d));

function render() {
  pos += (cible - pos) * 0.09; // fluidité

  const entree = clamp((pos - 0.25) / 0.65);
  $("intro").style.transform = `translateX(${-clamp(pos / 0.8) * 100}vw)`;
  $("intro").style.opacity = 1 - clamp(pos / 0.6);

  // Le cadre reste au centre : seule une légère inclinaison change
  $("polaroid").style.opacity = entree;
  $("polaroid").style.transform =
    `rotateY(${Math.sin(pos * Math.PI) * 6 + mx * 5}deg) rotateX(${-my * 5}deg) rotateZ(${Math.sin(pos * 1.7) * 2}deg)`;

  photos.forEach((el, i) => {
    // r : 0 = cachée, 1 = entièrement développée
    const r = i === 0 ? entree : clamp((pos - i - 0.1) / 0.8);
    const e = 1 - Math.pow(1 - r, 2);
    el.style.opacity = clamp(r * 4);
    el.style.clipPath = `inset(0 0 0 ${(1 - e) * 100}%)`;
    el.style.transform = `translateX(${(1 - e) * 18}%) scale(${1.12 - 0.12 * e}) rotate(${(1 - e) * 4}deg)`;
    el.style.filter = `sepia(${1 - e}) brightness(${1 + (1 - e) * 0.8}) contrast(${0.6 + 0.4 * e})`;
  });

  const n = Math.max(0, Math.min(4, Math.floor(pos - 0.5)));
  $("caption").textContent = LEGENDES[n];
  $("caption").style.opacity = pos < 1.5 ? entree : pos > 4.8 ? 1 : clamp(Math.abs(pos - Math.floor(pos) - 0.5) * 4);
  $("count").textContent = `${n + 1} / 5`;
  $("count").style.opacity = entree;
  $("bar").style.transform = `scaleX(${clamp(pos / FIN)})`;

  const b = clamp((pos - 5.05) / 0.4);
  const s = $("surprise").style;
  s.opacity = b;
  s.visibility = b ? "visible" : "hidden";
  s.transform = `translate(-50%, ${(1 - b) * 30}px)`;

  requestAnimationFrame(render);
}
render();

addEventListener("pointermove", e => {
  if (e.pointerType !== "mouse") return;
  mx = e.clientX / innerWidth - 0.5;
  my = e.clientY / innerHeight - 0.5;
});

// Molette, glissement du doigt (dans tous les sens), flèches du clavier et boutons
addEventListener("wheel", e => avancer((e.deltaY + e.deltaX) * (e.deltaMode ? 16 : 1) / 700), { passive: true });
let tx = 0, ty = 0;
addEventListener("touchstart", e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
addEventListener("touchmove", e => {
  const { clientX: x, clientY: y } = e.touches[0];
  avancer((tx - x + ty - y) / 220);
  tx = x; ty = y;
}, { passive: true });
// un bouton = une photo
const pas = sens => cible = Math.max(0, Math.min(FIN, sens > 0 ? (cible >= 5 ? FIN : Math.floor(cible + 1.01)) : Math.ceil(cible - 1.01)));
$("suivant").onclick = () => pas(1);
$("precedent").onclick = () => pas(-1);
addEventListener("keydown", e => {
  if (["ArrowRight", "ArrowDown"].includes(e.key)) pas(1);
  if (["ArrowLeft", "ArrowUp"].includes(e.key)) pas(-1);
});

// Petits cœurs qui montent
for (let i = 0; i < 16; i++) {
  const c = document.createElement("i");
  c.textContent = "♥";
  c.style.cssText = `left:${Math.random() * 100}vw;font-size:${12 + Math.random() * 18}px;animation-duration:${9 + Math.random() * 9}s;animation-delay:${-Math.random() * 15}s`;
  $("coeurs").append(c);
}
