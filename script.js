// 1. Put the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Mobile menu: open/close when the hamburger button is clicked
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open"); // add or remove "open"
  menuBtn.classList.toggle("open", isOpen);
  menuBtn.setAttribute("aria-expanded", isOpen);    // for screen readers
});

// Close the menu after a link is tapped
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", false);
  });
});

// 3. Scroll animation: when a .reveal section enters the screen, add "visible"
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // animate only once
      }
    });
  },
  { threshold: 0.15 } // trigger when 15% of the section is visible
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
