// Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show");

  const icon = menuToggle.querySelector("i");
  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-xmark");
});

// Close mobile menu when clicking a link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");

    const icon = menuToggle.querySelector("i");
    icon.classList.add("fa-bars");
    icon.classList.remove("fa-xmark");
  });
});

// Header shadow on scroll
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Smooth active link update
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  let currentSection = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
});

// Reveal animation using Intersection Observer
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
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

// Contact Form Validation
// const contactForm = document.getElementById("contactForm");
// const formStatus = document.getElementById("formStatus");

// contactForm.addEventListener("submit", (event) => {
//   event.preventDefault();

//   const name = document.getElementById("name");
//   const email = document.getElementById("email");
//   const phone = document.getElementById("phone");
//   const subject = document.getElementById("subject");
//   const message = document.getElementById("message");

//   const fields = [name, email, phone, subject, message];

//   let isValid = true;

//   fields.forEach((field) => {
//     const parent = field.closest(".input-group");

//     if (field.value.trim() === "") {
//       parent.classList.add("input-error");
//       isValid = false;
//     } else {
//       parent.classList.remove("input-error");
//     }
//   });

//   const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//   if (email.value.trim() !== "" && !emailPattern.test(email.value.trim())) {
//     email.closest(".input-group").classList.add("input-error");
//     isValid = false;
//   }

//   if (!isValid) {
//     formStatus.textContent = "Please fill all fields correctly before submitting.";
//     formStatus.className = "form-status error";
//     return;
//   }

//   formStatus.textContent = "Thank you! Your message has been submitted successfully.";
//   formStatus.className = "form-status success";

//   contactForm.reset();

//   setTimeout(() => {
//     formStatus.textContent = "";
//     formStatus.className = "form-status";
//   }, 4000);
// });