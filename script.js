
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

// Mobile Navigation
menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

// Profile Photo
const photo = document.getElementById("profilePhoto");
const placeholder = document.getElementById("portraitPlaceholder");

function showPhoto() {
    photo.style.display = "block";
    placeholder.style.display = "none";
}

function showPlaceholder() {
    photo.style.display = "none";
    placeholder.style.display = "flex";
}

photo.addEventListener("load", showPhoto);
photo.addEventListener("error", showPlaceholder);

// Check if image has already loaded
if (photo.complete) {
    if (photo.naturalWidth > 0) {
        showPhoto();
    } else {
        showPlaceholder();
    }
}

// Dynamic Copyright Year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Active Navigation on Scroll
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${entry.target.id}`
                );
            });
        }
    });
}, {
    rootMargin: "-35% 0px -55% 0px"
});

sections.forEach(section => observer.observe(section));
