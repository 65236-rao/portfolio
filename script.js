// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function closeMenu() {
  menuToggle.classList.remove("active");
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  document.body.classList.toggle("menu-open", isOpen);
});

document.querySelectorAll(".nav-link, .footer-links a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks.classList.contains("open")) {
    closeMenu();
    menuToggle.focus();
  }
});

document.addEventListener("click", (event) => {
  if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) {
    closeMenu();
  }
});

// Header style and active section highlighting
const header = document.querySelector(".site-header");
const navItems = document.querySelectorAll(".nav-link");

function updateNavigation() {
  header.classList.toggle("scrolled", window.scrollY > 24);

  let currentId = "home";
  navItems.forEach((link) => {
    const section = document.querySelector(link.getAttribute("href"));
    if (section && window.scrollY >= section.offsetTop - 150) currentId = section.id;
  });

  navItems.forEach((link) => {
    const isCurrent = link.getAttribute("href") === `#${currentId}`;
    link.classList.toggle("active", isCurrent);
    if (isCurrent) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("scroll", updateNavigation, { passive: true });
updateNavigation();

// Scroll reveal
const revealElements = document.querySelectorAll(".reveal");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reducedMotion || !("IntersectionObserver" in window)) {
  revealElements.forEach((element) => element.classList.add("visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
}

// Professional title typing animation
const typingElement = document.querySelector(".typing-text");
const typingText = "Student & Web Developer";
let typingIndex = 0;

function typeTitle() {
  if (reducedMotion) {
    typingElement.textContent = typingText;
    return;
  }
  typingElement.textContent = typingText.slice(0, typingIndex);
  typingIndex += 1;
  if (typingIndex <= typingText.length) {
    setTimeout(typeTitle, 72);
  }
}
setTimeout(typeTitle, 350);

// Profile photo fallback: never substitutes a random image
const profilePhoto = document.getElementById("profile-photo");
const profileFallback = document.getElementById("profile-fallback");
profilePhoto.addEventListener("error", () => {
  profilePhoto.hidden = true;
  profileFallback.hidden = false;
});

// Contact form validation. No backend is configured, so it only validates locally.
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

function setFieldError(fieldId, message) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(`${fieldId}-error`);
  field.classList.toggle("invalid", Boolean(message));
  field.setAttribute("aria-invalid", String(Boolean(message)));
  field.setAttribute("aria-describedby", `${fieldId}-error`);
  error.textContent = message;
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "";

  const values = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    subject: document.getElementById("subject").value.trim(),
    message: document.getElementById("message").value.trim()
  };

  setFieldError("name", values.name ? "" : "Please enter your name.");
  setFieldError("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) ? "" : "Please enter a valid email address.");
  setFieldError("subject", values.subject ? "" : "Please enter a subject.");
  setFieldError("message", values.message ? "" : "Please enter a message.");

  if (Object.values(values).every((value) => value) &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    formStatus.textContent = "Form looks good. Connect a real email or backend service to enable sending.";
  } else {
    const firstInvalid = contactForm.querySelector(".invalid");
    if (firstInvalid) firstInvalid.focus();
  }
});

document.getElementById("current-year").textContent = new Date().getFullYear();
