// =========================================================
// robot.js · Étape 8 : le bras robotique industriel en 3D
// Three.js est importé directement depuis un CDN (pas d'installation).
// =========================================================
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.150.1/build/three.module.js";

const canvas = document.querySelector("#robot");
const hero = document.querySelector(".hero");

// ---------------------------------------------------------
// 1. LE MOTEUR DE RENDU, LA SCÈNE ET LA CAMÉRA
// ---------------------------------------------------------
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // net, sans surcharger les écrans 4K
renderer.shadowMap.enabled = true;                             // ombres portées
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.toneMapping = THREE.ACESFilmicToneMapping;            // rendu « cinéma »
renderer.toneMappingExposure = 1.15;

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x07090d, 6.5, 13);                  // le sol se fond dans le noir au loin

const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);

// ---------------------------------------------------------
// 2. LA LUMIÈRE
// ---------------------------------------------------------
scene.add(new THREE.HemisphereLight(0xbfd8ff, 0x05070a, 0.35)); // lumière d'ambiance ciel/sol

const key = new THREE.DirectionalLight(0xffffff, 1.7);          // lumière principale (soleil)
key.position.set(4, 7, 5);
key.castShadow = true;
key.shadow.mapSize.set(1024, 1024);
Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 20 });
scene.add(key);

const rim = new THREE.DirectionalLight(0x00e5a0, 0.9);          // contre-jour vert (couleur du site)
rim.position.set(-5, 3, -4);
scene.add(rim);

const warm = new THREE.PointLight(0xff6b2c, 0.9, 10);           // touche orange
warm.position.set(3, 1.2, -3);
scene.add(warm);

// ---------------------------------------------------------
// 3. PETITS OUTILS POUR CONSTRUIRE LE ROBOT
// ---------------------------------------------------------
const H = Math.PI / 2; // 90° en radians

// Crée un matériau (couleur, aspect métal 0→1, rugosité 0→1, lueur)
const mat = (color, metalness, roughness, emissive = 0x000000) =>
  new THREE.MeshStandardMaterial({ color, metalness, roughness, emissive });

const yellow = mat(0xf2c200, 0.25, 0.36); // peinture jaune industrielle
const dark   = mat(0x2a2f36, 0.6, 0.35);  // moteurs / articulations
const black  = mat(0x111418, 0.4, 0.6);   // socle
const chrome = mat(0xd0d7de, 1, 0.18);    // pièces métalliques

// Crée une pièce 3D et l'accroche à son « parent »
function piece(geometry, material, parent, position = [0, 0, 0], rotation = [0, 0, 0]) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.position.set(...position);
  mesh.rotation.set(...rotation);
  parent.add(mesh);
  return mesh;
}

// Crée une ARTICULATION : un groupe invisible qui tourne et emporte tout ce qu'il contient
function joint(parent, position) {
  const group = new THREE.Group();
  group.position.set(...position);
  parent.add(group);
  return group;
}

// ---------------------------------------------------------
// 4. LE DÉCOR : SOL, GRILLE, CERCLE
// ---------------------------------------------------------
const floor = piece(new THREE.CircleGeometry(3.4, 64), mat(0x05070a, 0.1, 1), scene, [0, 0, 0], [-H, 0, 0]);
floor.castShadow = false;

const grid = new THREE.GridHelper(7, 28, 0x00e5a0, 0x1a2630);
grid.material.transparent = true;
grid.material.opacity = 0.22;
grid.position.y = 0.002;
scene.add(grid);

const ring = new THREE.Mesh(
  new THREE.RingGeometry(2.05, 2.08, 128),
  new THREE.MeshBasicMaterial({ color: 0x00e5a0, transparent: true, opacity: 0.6 })
);
ring.rotation.x = -H;
ring.position.y = 0.004;
scene.add(ring);

// ---------------------------------------------------------
// 5. LE BRAS 6 AXES : une chaîne d'articulations imbriquées
//    socle → J1 (rotation) → J2 (épaule) → J3 (coude) → J4 → J5 (poignet) → pince
//    Comme sur un vrai robot : tourner J2 fait bouger tout ce qui est après.
// ---------------------------------------------------------
piece(new THREE.CylinderGeometry(0.62, 0.7, 0.22, 48), black, scene, [0, 0.11, 0]); // socle
piece(new THREE.CylinderGeometry(0.5, 0.5, 0.06, 48), dark, scene, [0, 0.25, 0]);

// J1 : rotation autour de l'axe vertical
const j1 = joint(scene, [0, 0.28, 0]);
piece(new THREE.CylinderGeometry(0.42, 0.48, 0.34, 48), yellow, j1, [0, 0.17, 0]);
piece(new THREE.CylinderGeometry(0.15, 0.15, 0.28, 32), dark, j1, [-0.36, 0.22, 0], [0, 0, H]);

// J2 : l'épaule + le bras inférieur
const j2 = joint(j1, [0, 0.52, 0]);
piece(new THREE.CylinderGeometry(0.26, 0.26, 0.62, 40), dark, j2, [0, 0, 0], [H, 0, 0]);
piece(new THREE.CylinderGeometry(0.17, 0.17, 0.2, 32), black, j2, [0, 0, 0.4], [H, 0, 0]);
piece(new THREE.BoxGeometry(0.3, 1.3, 0.34), yellow, j2, [0, 0.65, 0]);

// J3 : le coude + l'avant-bras
const j3 = joint(j2, [0, 1.3, 0]);
piece(new THREE.CylinderGeometry(0.22, 0.22, 0.52, 40), dark, j3, [0, 0, 0], [H, 0, 0]);
piece(new THREE.BoxGeometry(1.05, 0.24, 0.28), yellow, j3, [0.55, 0, 0]);
piece(new THREE.BoxGeometry(0.38, 0.38, 0.36), yellow, j3, [-0.12, 0.04, 0]);
piece(new THREE.CylinderGeometry(0.13, 0.13, 0.22, 32), dark, j3, [-0.38, 0.04, 0], [0, 0, H]);

// J4 et J5 : le poignet
const j4 = joint(j3, [1.08, 0, 0]);
piece(new THREE.CylinderGeometry(0.15, 0.15, 0.16, 32), yellow, j4, [0, 0, 0], [0, 0, H]);
const j5 = joint(j4, [0.12, 0, 0]);
piece(new THREE.CylinderGeometry(0.12, 0.12, 0.3, 32), dark, j5, [0, 0, 0], [H, 0, 0]);
piece(new THREE.CylinderGeometry(0.09, 0.09, 0.12, 32), chrome, j5, [0.12, 0, 0], [0, 0, H]);

// La pince et ses deux doigts
const gripper = joint(j5, [0.2, 0, 0]);
piece(new THREE.BoxGeometry(0.08, 0.26, 0.16), black, gripper, [0.04, 0, 0]);
const fingerA = piece(new THREE.BoxGeometry(0.16, 0.035, 0.1), chrome, gripper, [0.16, 0.16, 0]);
const fingerB = piece(new THREE.BoxGeometry(0.16, 0.035, 0.1), chrome, gripper, [0.16, -0.16, 0]);

// Le TCP (Tool Center Point) : le point de travail, entre les doigts
const tcp = new THREE.Object3D();
tcp.position.set(0.16, 0, 0);
gripper.add(tcp);

// ---------------------------------------------------------
// 6. LES ZONES DE PRISE / DÉPOSE ET LA PIÈCE À DÉPLACER
// ---------------------------------------------------------
const R = 1.45;            // distance des zones par rapport au robot
const ZONE_A = 0.95;       // angle de la zone A (radians)
const ZONE_B = -0.95;      // angle de la zone B
const LOW = 0.11;          // hauteur de prise (centre de la pièce)
const HIGH = 0.75;         // hauteur de passage, au-dessus des obstacles

const zone = (angle, glow) =>
  piece(new THREE.CylinderGeometry(0.3, 0.3, 0.03, 40), mat(0x0b1014, 0.3, 0.7, glow),
        scene, [R * Math.cos(angle), 0.015, -R * Math.sin(angle)]);
zone(ZONE_A, 0x003322); // zone verte
zone(ZONE_B, 0x331405); // zone orange

const part = piece(new THREE.BoxGeometry(0.16, 0.16, 0.16), mat(0xff6b2c, 0.2, 0.4, 0x3a1204),
                   scene, [R * Math.cos(ZONE_A), LOW, -R * Math.sin(ZONE_A)]);
part.rotation.y = ZONE_A;

// ---------------------------------------------------------
// 7. LA CINÉMATIQUE INVERSE (IK)
//    On donne la position voulue de la pince → on calcule les angles des articulations.
//    Bras à 2 segments (L1, L2) dans un plan vertical + loi des cosinus.
// ---------------------------------------------------------
const L1 = 1.3;       // épaule → coude
const L2 = 1.2;       // coude → poignet
const TOOL = 0.36;    // poignet → TCP
const SHOULDER = 0.8; // hauteur de l'épaule

// Renvoie les angles [J1, J2, J3, J5, ouverture pince] pour atteindre (distance r, hauteur y)
function ik(angle, r, y, open) {
  const wx = r;                       // le poignet est au-dessus du TCP (pince verticale)
  const wy = y + TOOL - SHOULDER;
  const d = Math.min(Math.hypot(wx, wy), L1 + L2 - 0.01);

  // loi des cosinus : angle du bras inférieur (a1) et de l'avant-bras (a2), coude en haut
  const a1 = Math.atan2(wy, wx) + Math.acos((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d));
  const a2 = a1 - (Math.PI - Math.acos((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2)));

  const q2 = a1 - H;
  const q3 = a2 - q2;
  const q5 = -H - a2;                 // garde la pince toujours pointée vers le bas
  return [angle, q2, q3, q5, open];
}

// ---------------------------------------------------------
// 8. LA TRAJECTOIRE : une suite de poses (comme un programme TP sur FANUC)
// ---------------------------------------------------------
function cycle(from, to) {
  return [
    { pose: ik(from, R, HIGH, 1), duration: 1.2 },                 // approche au-dessus de A
    { pose: ik(from, R, LOW, 1), duration: 0.8 },                  // descente
    { pose: ik(from, R, LOW, 0), duration: 0.45, action: "grab" }, // fermeture de la pince
    { pose: ik(from, R, HIGH, 0), duration: 0.7 },                 // remontée
    { pose: ik(to, R, HIGH, 0), duration: 1.7 },                   // transfert vers B
    { pose: ik(to, R, LOW, 0), duration: 0.8 },                    // descente
    { pose: ik(to, R, LOW, 1), duration: 0.45, action: "release" },// ouverture
    { pose: ik(to, R, HIGH, 1), duration: 0.7 },                   // dégagement
    { pose: ik(0, 1.0, 1.0, 1), duration: 1.1 },                   // position de repos
  ];
}
const program = [...cycle(ZONE_A, ZONE_B), ...cycle(ZONE_B, ZONE_A)]; // aller puis retour
const totalTime = program.reduce((sum, step) => sum + step.duration, 0);

// Pour chaque mouvement : la pièce est-elle tenue par la pince ?
let holding = false;
const carried = program.map((step) => {
  if (step.action === "release") holding = false;
  const value = holding;
  if (step.action === "grab") holding = true;
  return value;
});

const smooth = (x) => x * x * (3 - 2 * x); // accélération / décélération douce
const tcpPosition = new THREE.Vector3();

function applyPose(q) {
  j1.rotation.y = q[0];
  j2.rotation.z = q[1];
  j3.rotation.z = q[2];
  j5.rotation.z = q[3];
  const gap = 0.0975 + q[4] * 0.07; // écartement des doigts
  fingerA.position.y = gap;
  fingerB.position.y = -gap;
}

function updateRobot(time) {
  let t = time % totalTime;
  let i = 0;
  while (t > program[i].duration) { t -= program[i].duration; i++; } // quel mouvement est en cours ?

  const from = program[(i + program.length - 1) % program.length].pose;
  const to = program[i].pose;
  const k = smooth(t / program[i].duration);
  applyPose(from.map((value, n) => value + (to[n] - value) * k)); // interpolation articulaire

  if (carried[i]) {                     // la pièce suit la pince
    scene.updateMatrixWorld();
    tcp.getWorldPosition(tcpPosition);
    part.position.copy(tcpPosition);
    part.rotation.y = j1.rotation.y;
  }
}

// ---------------------------------------------------------
// 9. TAILLE DE L'IMAGE + CADRAGE
// ---------------------------------------------------------
function resize() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  // sur grand écran, on décale le robot à droite pour laisser la place au texte
  if (w > 900) camera.setViewOffset(w, h, -w * 0.2, 0, w, h);
  else camera.clearViewOffset();
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(canvas);
resize();

// ---------------------------------------------------------
// 10. LA SOURIS FAIT TOURNER LA CAMÉRA
// ---------------------------------------------------------
const mouse = { x: 0, y: 0 };
const cam = { x: 0, y: 0 };
hero.addEventListener("mousemove", (e) => {
  const zoneHero = hero.getBoundingClientRect();
  mouse.x = (e.clientX - zoneHero.left) / zoneHero.width - 0.5; // de -0.5 à 0.5
  mouse.y = (e.clientY - zoneHero.top) / zoneHero.height - 0.5;
});
hero.addEventListener("mouseleave", () => { mouse.x = 0; mouse.y = 0; });
// 0 en haut de page → 1 quand l'accueil est sorti de l'écran
let scrollK = 0;
window.addEventListener("scroll", () => {
  scrollK = Math.min(window.scrollY / hero.offsetHeight, 1);
});
// On n'anime que si l'accueil est visible (économise la batterie)
let visible = true;
new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(canvas);

// ---------------------------------------------------------
// 11. LA BOUCLE D'ANIMATION
// ---------------------------------------------------------
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clock = new THREE.Clock();

function loop() {
  const time = clock.getElapsedTime();
  if (visible) {
    updateRobot(reduceMotion ? 2.5 : time);

    cam.x += (mouse.x - cam.x) * 0.05;  // la caméra suit la souris en douceur
    cam.y += (mouse.y - cam.y) * 0.05;
    const angle = 0.6 + (reduceMotion ? 0 : time * 0.12) + cam.x * 0.7; // + lente rotation auto
    const distance = 7.2 + scrollK * 2.5;   // la caméra recule quand on descend
    camera.position.set(
  Math.sin(angle) * distance,
  3.0 - cam.y * 1.2 + scrollK * 2,      // et prend de la hauteur
  Math.cos(angle) * distance
);  
    camera.lookAt(0, 0.95, 0);

    renderer.render(scene, camera);
  }
  if (!reduceMotion) requestAnimationFrame(loop);
}
loop();