// =========================================================
// main.js · Étape 7 : le viseur qui suit la souris
// =========================================================

// 1. On récupère les éléments HTML dont on a besoin
const hero = document.querySelector(".hero");
const reticle = document.querySelector(".reticle");
const label = document.querySelector(".reticle__label");

// 2. Deux positions : celle de la souris (cible) et celle du viseur (actuelle)
let target = { x: 0, y: 0 };
let current = { x: 0, y: 0 };

// 3. Quand la souris bouge dans l'accueil, on met à jour la cible
hero.addEventListener("mousemove", (event) => {
  const zone = hero.getBoundingClientRect();   // position de l'accueil dans la page
  target.x = event.clientX - zone.left;         // X de la souris DANS l'accueil
  target.y = event.clientY - zone.top;          // Y de la souris DANS l'accueil
  reticle.classList.add("is-on");               // on affiche le viseur
});

// 4. Quand la souris sort de l'accueil, on cache le viseur
hero.addEventListener("mouseleave", () => {
  reticle.classList.remove("is-on");
});

// 5. La boucle d'animation : environ 60 fois par seconde,
//    le viseur parcourt 15 % de la distance qui le sépare de la souris.
//    Résultat : il « glisse » vers elle, comme un bras robot qui la suit.
function animate() {
  current.x += (target.x - current.x) * 0.15;
  current.y += (target.y - current.y) * 0.15;

  reticle.style.transform = `translate(${current.x}px, ${current.y}px)`;
  label.textContent = `X ${Math.round(current.x)} · Y ${Math.round(current.y)}`;

  requestAnimationFrame(animate);   // on redemande l'image suivante
}
animate();
// =========================================================
// Étape 9 : animations au défilement (GSAP + ScrollTrigger)
// =========================================================
gsap.registerPlugin(ScrollTrigger);

// gsap.matchMedia : ces animations ne s'activent QUE si
// l'utilisateur n'a pas demandé à réduire les animations
const mm = gsap.matchMedia();

mm.add("(prefers-reduced-motion: no-preference)", () => {

  // --- A. Les éléments .reveal apparaissent en montant, les uns après les autres ---
  gsap.set(".reveal", { opacity: 0, y: 60 });   // état de départ : invisibles, 60 px plus bas

  ScrollTrigger.batch(".reveal", {
    start: "top 88%",       // quand le haut de l'élément atteint 88 % de la hauteur de l'écran
    once: true,             // une seule fois
    onEnter: (elements) => {
      gsap.to(elements, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",  // départ rapide, arrivée en douceur
        stagger: 0.12,       // 0,12 s d'écart entre chaque élément
        onStart: () => elements.forEach((el) => (el.style.transition = "none")),
        onComplete: () => gsap.set(elements, { clearProps: "transform,transition" }) // rend le survol CSS
      });
    }
  });

  // --- B. Le texte de l'accueil s'efface et monte quand on descend ---
  gsap.to(".hero__content", {
    y: -120,
    opacity: 0,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true            // l'animation suit exactement la molette, dans les deux sens
    }
  });

  // --- C. La ligne du parcours se remplit au fil du défilement ---
  gsap.to(".timeline", {
    "--progress": 1,
    ease: "none",
    scrollTrigger: {
      trigger: ".timeline",
      start: "top 70%",
      end: "bottom 60%",
      scrub: true
    }
  });
});