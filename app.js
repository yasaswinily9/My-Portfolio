// Hamburger menu toggle
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  hamburger.classList.toggle("active");
});

// Active Nav Highlight on Scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";
  let top = window.scrollY;
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 152;
    if (top >= sectionTop) {
      current = section.getAttribute("id");
    }
  });
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// Contact form validation (basic)
const contactForm = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");
contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  formMsg.textContent =
    "Thank you for reaching out, " + contactForm.name.value + "!";
  contactForm.reset();
  setTimeout(() => {
    formMsg.textContent = "";
  }, 4000);
});