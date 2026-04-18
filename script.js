const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const navAnchorLinks = document.querySelectorAll('.nav-links a[href^="#"]');
const revealElements = document.querySelectorAll("[data-reveal]");

let isMenuOpen = false;

function getHeaderHeight() {
  const header = document.querySelector("header");
  return header ? header.offsetHeight : 0;
}

function setMenuState(open) {
  if (!menuBtn || !navLinks) return;

  isMenuOpen = open;
  navLinks.classList.toggle("show", open);
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  menuBtn.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  menuBtn.innerHTML = open ? "✕" : "☰";

  if (window.innerWidth <= 900) {
    document.body.style.overflow = open ? "hidden" : "";
  } else {
    document.body.style.overflow = "";
  }
}

function openMenu() {
  setMenuState(true);
}

function closeMenu() {
  setMenuState(false);
}

function toggleMenu() {
  setMenuState(!isMenuOpen);
}

function smoothScrollToTarget(targetId) {
  const target = document.querySelector(targetId);
  if (!target) return;

  const headerHeight = getHeaderHeight();
  const extraGap = 14;
  const targetPosition =
    target.getBoundingClientRect().top + window.pageYOffset - headerHeight - extraGap;

  window.scrollTo({
    top: Math.max(targetPosition, 0),
    behavior: "smooth",
  });
}

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    toggleMenu();
  });

  navLinks.addEventListener("click", function (e) {
    e.stopPropagation();
  });

  navAnchorLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");

      if (!targetId || !targetId.startsWith("#")) return;

      e.preventDefault();

      if (window.innerWidth <= 900) {
        closeMenu();
        setTimeout(() => {
          smoothScrollToTarget(targetId);
        }, 220);
      } else {
        smoothScrollToTarget(targetId);
      }
    });
  });

  document.addEventListener("click", function (e) {
    if (
      isMenuOpen &&
      !navLinks.contains(e.target) &&
      !menuBtn.contains(e.target)
    ) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isMenuOpen) {
      closeMenu();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 900) {
      closeMenu();
      document.body.style.overflow = "";
    }
  });
}

/* Reveal animation */
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add("visible"));
}