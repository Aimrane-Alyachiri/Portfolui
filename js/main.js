/* ==========================================================================
   PORTFOLIO — ALYACHIRI AIMRANE
   Interactions : navbar, menu mobile, typewriter, scroll reveal, formulaire
   ========================================================================== */

"use strict";

/* ---------- Navbar : fond au scroll ---------- */
const navbar = document.getElementById("navbar");
const backToTop = document.getElementById("backToTop");

function onScroll() {
  const scrolled = window.scrollY > 40;
  navbar.classList.toggle("scrolled", scrolled);
  backToTop.classList.toggle("visible", window.scrollY > 500);
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Back to top ---------- */
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ---------- Menu mobile ---------- */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
  hamburger.classList.remove("open");
  navLinks.classList.remove("open");
  hamburger.setAttribute("aria-expanded", "false");
}

hamburger.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  hamburger.classList.toggle("open", isOpen);
  hamburger.setAttribute("aria-expanded", String(isOpen));
});

// Fermer le menu après un clic sur un lien (mobile)
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

/* ---------- Typewriter : titre du hero ---------- */
const roles = [
  "AI Engineer Student",
  "Machine Learning Enthusiast",
  "Data Science Explorer",
  "Generative AI Builder",
];
const typewriterEl = document.getElementById("typewriter");
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function type() {
  const current = roles[roleIndex];

  if (!deleting) {
    typewriterEl.textContent = current.slice(0, ++charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(type, 2200);
      return;
    }
    setTimeout(type, 70);
  } else {
    typewriterEl.textContent = current.slice(0, --charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(type, 350);
      return;
    }
    setTimeout(type, 35);
  }
}

type();

/* ---------- Scroll reveal ---------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ---------- Lien actif au scroll (spy) ---------- */
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-link:not(.nav-cta)");

const spyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navAnchors.forEach((a) => {
          a.classList.toggle(
            "active",
            a.getAttribute("href") === `#${entry.target.id}`
          );
        });
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);

sections.forEach((section) => spyObserver.observe(section));

/* ---------- Formulaire de contact (mailto) ---------- */
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("Merci de remplir le nom, l'email et le message.");
    return;
  }

  const mailBody = encodeURIComponent(
    `Nom : ${name}\nEmail : ${email}\n\n${message}`
  );
  const mailSubject = encodeURIComponent(
    subject ? subject : `[Portfolio] Message de ${name}`
  );

  window.location.href = `mailto:votre-email@exemple.com?subject=${mailSubject}&body=${mailBody}`;
});
