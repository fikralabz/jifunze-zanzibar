// JIFUNZE ZANZIBAR - WEBSITE JAVASCRIPT

// Mobile navigation menu
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        mainNav.classList.toggle("show");

        const isOpen = mainNav.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    // Close the menu after selecting a page
    const navLinks = mainNav.querySelectorAll("a");

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}
