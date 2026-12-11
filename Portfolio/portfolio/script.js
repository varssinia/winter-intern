const themeBtn = document.getElementById("themeBtn");
const themeIcon = themeBtn.querySelector(".theme-icon");
const savedTheme = localStorage.getItem("portfolio-theme");

function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark", isDark);
    themeIcon.textContent = isDark ? "☀" : "☾";
    themeBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

applyTheme(savedTheme);

themeBtn.addEventListener("click", function() {
    const isDark = document.body.classList.toggle("dark");
    const theme = isDark ? "dark" : "light";
    localStorage.setItem("portfolio-theme", theme);
    applyTheme(theme);
});

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    formMessage.className = "";

    if (!name || !email || !message) {
        formMessage.textContent = "Please fill in all fields.";
        formMessage.classList.add("error");
        return;
    }

    if (!emailInput.checkValidity()) {
        formMessage.textContent = "Please enter a valid email address.";
        formMessage.classList.add("error");
        emailInput.focus();
        return;
    }

    formMessage.textContent = `Thank you, ${name}! Your message is ready for sending.`;
    formMessage.classList.add("success");
    contactForm.reset();
});

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => revealObserver.observe(element));
} else {
    revealElements.forEach((element) => element.classList.add("visible"));
}

const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section");

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                navLinks.forEach((link) => {
                    link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
                });
            }
        });
    }, { rootMargin: "-35% 0px -55% 0px" });

    sections.forEach((section) => sectionObserver.observe(section));
}
