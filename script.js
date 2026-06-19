// ===== Navigation Scroll Effect =====
const navbar = document.getElementById("navbar");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const navLinkItems = document.querySelectorAll(".nav-links a");

function updateNavbar() {
  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}

window.addEventListener("scroll", updateNavbar, { passive: true });
updateNavbar();

// ===== Mobile Menu Toggle =====
navToggle.addEventListener("click", () => {
  navToggle.classList.toggle("open");
  navLinks.classList.toggle("open");
});

navLinkItems.forEach((link) => {
  link.addEventListener("click", () => {
    navToggle.classList.remove("open");
    navLinks.classList.remove("open");
  });
});

// ===== Active Nav Link Highlight =====
const sections = document.querySelectorAll("section[id]");

function updateActiveLink() {
  let current = "";
  sections.forEach((section) => {
    const top = section.offsetTop - 120;
    const bottom = top + section.offsetHeight;
    if (window.scrollY >= top && window.scrollY < bottom) {
      current = section.getAttribute("id");
    }
  });
  navLinkItems.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", updateActiveLink, { passive: true });
updateActiveLink();

// ===== Reservation Form =====
const reservationForm = document.getElementById("reservationForm");
const toast = document.getElementById("reservationToast");

const dateInput = document.getElementById("date");
if (dateInput) {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  dateInput.min = yyyy + "-" + mm + "-" + dd;
}

reservationForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const guests = document.getElementById("guests").value;
  if (!name || !phone || !date || !time || !guests) {
    alert("请填写所有必填字段");
    return;
  }
  toast.classList.add("show");
  reservationForm.reset();
  setTimeout(() => {
    toast.classList.remove("show");
  }, 4000);
});

// ===== Smooth Reveal Animation on Scroll =====
const revealElements = document.querySelectorAll(
  ".about-grid, .menu-card, .testimonial-card, .philosophy-item, .gallery-item"
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
);

revealElements.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  revealObserver.observe(el);
});

document.querySelectorAll(".menu-card").forEach((card, i) => {
  card.style.transitionDelay = i * 0.08 + "s";
});

document.querySelectorAll(".testimonial-card").forEach((card, i) => {
  card.style.transitionDelay = i * 0.1 + "s";
});

document.querySelectorAll(".philosophy-item").forEach((item, i) => {
  item.style.transitionDelay = i * 0.08 + "s";
});

document.querySelectorAll(".gallery-item").forEach((item, i) => {
  item.style.transitionDelay = i * 0.05 + "s";
});

// ===== Parallax Hero on Mouse Move =====
const heroBg = document.querySelector(".hero-bg");
document.querySelector(".hero")?.addEventListener("mousemove", (e) => {
  const x = ((e.clientX / window.innerWidth) - 0.5) * 6;
  const y = ((e.clientY / window.innerHeight) - 0.5) * 6;
  heroBg.style.transform = "scale(1.08) translate(" + x + "px, " + y + "px)";
});
document.querySelector(".hero")?.addEventListener("mouseleave", () => {
  heroBg.style.transform = "scale(1.08)";
});

// ===== Keyboard Escape closes mobile menu =====
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navLinks.classList.contains("open")) {
    navToggle.classList.remove("open");
    navLinks.classList.remove("open");
  }
});
