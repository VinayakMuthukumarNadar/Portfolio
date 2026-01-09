/* ===============================
   PORTFOLIO SCRIPT.JS
   Author: Vinayak Muthukumar
================================ */

/* ----------- NAVBAR TOGGLE ----------- */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
const navItems = document.querySelectorAll(".nav-links a");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  hamburger.classList.toggle("active");
});

/* Close menu when clicking a link (mobile) */
navItems.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    hamburger.classList.remove("active");
  });
});

/* ----------- DARK MODE TOGGLE ----------- */
const darkToggle = document.getElementById("darkToggle");

/* Load saved theme */
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  darkToggle.classList.replace("fa-moon", "fa-sun");
}

/* Toggle theme */
darkToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    darkToggle.classList.replace("fa-moon", "fa-sun");
    localStorage.setItem("theme", "dark");
  } else {
    darkToggle.classList.replace("fa-sun", "fa-moon");
    localStorage.setItem("theme", "light");
  }
});

/* ----------- SMOOTH SCROLL ----------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

/* ----------- SCROLL REVEAL ANIMATIONS ----------- */
const revealElements = document.querySelectorAll(".reveal, .fade-in, .zoom-in");

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;

  revealElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 120;

    if (elementTop < windowHeight - revealPoint) {
      el.classList.add("active");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

/* ----------- NAVBAR SHADOW ON SCROLL ----------- */
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");

  if (window.scrollY > 50) {
    navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,0.2)";
  } else {
    navbar.style.boxShadow = "none";
  }
});

/* ----------- PREVENT DOUBLE TAP ZOOM (MOBILE) ----------- */
let lastTouchEnd = 0;
document.addEventListener("touchend", event => {
  const now = new Date().getTime();
  if (now - lastTouchEnd <= 300) {
    event.preventDefault();
  }
  lastTouchEnd = now;
}, false);
