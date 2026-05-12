const nfMenuToggle = document.getElementById("nfMenuToggle");
const nfNavLinks = document.getElementById("nfNavLinks");
const nfHeader = document.querySelector(".nf-header");
const nfYear = document.getElementById("nfYear");

if (nfYear) {
  nfYear.textContent = new Date().getFullYear();
}

/* Mobile Menu Toggle */
nfMenuToggle.addEventListener("click", () => {
  nfMenuToggle.classList.toggle("nf-open");
  nfNavLinks.classList.toggle("nf-show");
});

/* Close Mobile Menu After Link Click */
document.querySelectorAll(".nf-nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    nfMenuToggle.classList.remove("nf-open");
    nfNavLinks.classList.remove("nf-show");
  });
});

/* Header Shadow On Scroll */
window.addEventListener("scroll", () => {
  if (window.scrollY > 20) {
    nfHeader.classList.add("nf-scrolled");
  } else {
    nfHeader.classList.remove("nf-scrolled");
  }
});

/* Smooth Scroll For Internal Links */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (event) {
    const targetId = this.getAttribute("href");

    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      event.preventDefault();

      const headerHeight = nfHeader.offsetHeight;
      const targetPosition =
        targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

/* Reveal Animation On Scroll */
const revealElements = document.querySelectorAll(".nf-reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("nf-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

/* Active Nav Link On Scroll */
const sections = document.querySelectorAll("section[id], footer[id]");
const navItems = document.querySelectorAll(".nf-nav-links a");

window.addEventListener("scroll", () => {
  let currentSection = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;

    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navItems.forEach((item) => {
    item.classList.remove("nf-active");

    if (item.getAttribute("href") === `#${currentSection}`) {
      item.classList.add("nf-active");
    }
  });
});