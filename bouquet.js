// ✏️ Les lys, de l'arrière vers l'avant : [x, y, taille, couleur, inclinaison]
const LYS = [
  [200, 92,.62,"blanc", 4], [128,122,.6,"rose",-22], [272,118,.6,"peche",20],
  [88,190,.6,"blanc",-34], [312,188,.6,"rose",32], [170,162,.7,"peche",-8],
  [246,180,.68,"blanc",14], [126,234,.68,"rose",-20], [286,248,.64,"peche",24],
  [200,226,.78,"rose",3], [162,290,.62,"blanc",-12], [244,292,.64,"blanc",10]
];
const NS = "http://www.w3.org/2000/svg";
const plantes = document.getElementById("plantes");
function creer(tag, attrs, parent = plantes) {
  const el = document.createElementNS(NS, tag);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  parent.append(el);
  return el;
}
const anime = (d, parent) => creer("g", { class: "monte", style: `--d:${d}s` }, parent);
const feuille = (x, y, angle, t, d) => creer("path", { class: "feuille",
  d: "M0 0C26-18 30-70 2-118C-18-72-20-28 0 0Z", transform: `translate(${x} ${y}) rotate(${angle}) scale(${t})` }, anime(d));

function lancer() {
  plantes.textContent = "";
  // papier arrière
  creer("path", { d: "M200 462L40 205L92 215L96 120L158 140L200 55L246 136L312 112L308 214L362 198Z",
    fill: "#ffc2d6", stroke: "#fff", "stroke-width": 5, "stroke-linejoin": "round" }, anime(0));
  // feuillage dense, pour qu'il n'y ait aucun vide
  [[-72,1],[-52,1.45],[-34,1.6],[-18,2],[0,2.3],[18,1.95],[34,1.65],[52,1.4],[72,1],[-9,1.4],[10,1.5],[-42,1],[44,1]]
    .forEach(([a, t], i) => feuille(200, 340, a, t, 0.2 + i * 0.05));
  LYS.forEach(([x, y]) => creer("path", { class: "tige", d: `M200 420Q200 ${y + 90} ${x} ${y}` }, anime(0.3)));

  LYS.forEach(([x, y, t, couleur, angle], n) => {
    const tete = creer("g", { transform: `translate(${x} ${y}) rotate(${angle}) scale(${t} ${t * 0.92})` });
    [60,180,300,0,120,240].forEach((a, i) => {
      const place = creer("g", { transform: `rotate(${a})` }, tete);
      const ferme = -(a > 180 ? a - 360 : a) * 0.88;
      const p = creer("g", { class: "petale", style: `--d:${0.9 + n * 0.22 + i * 0.08}s;--f:${ferme}deg` }, place);
      const forme = creer("g", { transform: `scale(${i < 3 ? 0.9 : 1.15} 1)` }, p);
      creer("path", { class: "forme", fill: `url(#${couleur})`,
        d: "M0 0C-12-16-40-46-28-76C-20-94-6-96 1-112C8-96 22-94 29-76C40-46 12-16 0 0Z" }, forme);
      creer("path", { class: "veine", d: "M0-10Q3-55 1-98" }, forme);
      [[-7,-28],[7,-37],[-9,-46]].forEach(([cx, cy]) => creer("circle", { cx, cy, r: 2.2, fill: "#c13d72" }, forme));
    });
    const coeur = anime(2 + n * 0.22, tete);
    [-55,-25,5,35,65].forEach(a => {
      const g = creer("g", { transform: `rotate(${a})` }, coeur);
      creer("path", { d: "M0 0Q-6-28 4-52", fill: "none", stroke: "#b9cc6c", "stroke-width": 2.5 }, g);
      creer("ellipse", { cx: 4, cy: -54, rx: 7, ry: 4, fill: "#d9772f" }, g);
    });
  });

  // papier avant, tiges et nœud
  [172,186,200,214,228].forEach((x, i) =>
    creer("path", { class: "tige", d: `M200 420Q${200 + (x - 200) * 0.3} 450 ${x} ${482 - Math.abs(i - 2) * 4}` }, anime(0.4)));
  const devant = anime(0.6);
  creer("path", { d: "M72 262Q140 305 214 345L200 448L176 420Z", fill: "#ffd3e1", stroke: "#fff", "stroke-width": 4 }, devant);
  creer("path", { d: "M330 258Q250 300 150 372L200 448L228 418Z", fill: "#ffb3cb", stroke: "#fff", "stroke-width": 4 }, devant);
  creer("path", { d: "M200 420C140 385 130 450 195 428C260 450 260 385 200 420ZM192 428L164 488L182 482L188 495L204 430ZM206 428L236 486L218 482L212 495L196 430Z",
    fill: "#f0689a", stroke: "#d9568a", "stroke-width": 2 }, devant);
  creer("circle", { cx: 200, cy: 422, r: 10, fill: "#ff8fb3" }, devant);
}

// cœurs qui montent (déjà présents dans la version en une seule page)
if (!document.getElementById("coeurs")) {
  const zone = document.body.appendChild(document.createElement("div"));
  zone.id = "coeurs";
  for (let i = 0; i < 14; i++) {
    const c = zone.appendChild(document.createElement("i"));
    c.textContent = "♥";
    c.style.cssText = `left:${Math.random() * 100}vw;font-size:${12 + Math.random() * 16}px;animation-duration:${9 + Math.random() * 9}s;animation-delay:${-Math.random() * 15}s`;
  }
}
lancer();
