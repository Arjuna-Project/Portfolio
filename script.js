/* --- ROTATING ROLE TEXT (smooth fade/slide) --- */
const phrases = [
  "ERP Applications",
  "Workflow Automation",
  "FastAPI Backends",
  "Web Applications",
];
const rotatorWord = document.querySelector(".rotator-word");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (rotatorWord && !reduceMotion) {
  let index = 0;
  setInterval(() => {
    rotatorWord.classList.add("out");
    setTimeout(() => {
      index = (index + 1) % phrases.length;
      rotatorWord.textContent = phrases[index];
      rotatorWord.classList.remove("out");
      rotatorWord.classList.add("in");
      requestAnimationFrame(() =>
        requestAnimationFrame(() => rotatorWord.classList.remove("in"))
      );
    }, 450);
  }, 2600);
}

/* --- SCROLL REVEAL ANIMATION --- */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("show");
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
);
document
  .querySelectorAll(".hidden-up, .hidden-left, .hidden-right")
  .forEach((el) => observer.observe(el));

/* --- HEADER: shrink on scroll --- */
const header = document.querySelector("header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* --- NAV: highlight the section in view --- */
const navLinks = [...document.querySelectorAll(".nav-links a")];
const sections = navLinks
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) =>
        a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id)
      );
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((sec) => sectionObserver.observe(sec));

/* --- PROJECT CARDS: hover overlay with Code / Live buttons --- */
document.querySelectorAll(".project-card").forEach((card) => {
  const wrapper = card.querySelector(".project-img-wrapper");
  const links = card.querySelectorAll(".project-links a");
  if (!wrapper || !links.length) return;
  const overlay = document.createElement("div");
  overlay.className = "project-overlay";
  links.forEach((link) => {
    const btn = link.cloneNode(true);
    btn.className = "overlay-btn";
    btn.setAttribute("tabindex", "-1");
    overlay.appendChild(btn);
  });
  wrapper.appendChild(overlay);
});

/* --- CURSOR GLOW on cards --- */
if (window.matchMedia("(hover: hover)").matches) {
  document
    .querySelectorAll(".glass-card, .ag-card, .skill-tile, .social-tile")
    .forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
}
