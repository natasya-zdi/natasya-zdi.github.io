
// ========================================
// NATASYA ZAIDI — E-PORTFOLIO
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const backToTop = document.getElementById("back-to-top");
    const links = document.querySelectorAll("#nav-links a");
    const sections = document.querySelectorAll("main section[id]");

    // MOBILE NAVIGATION

    function closeMenu() {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    }

    if (menuToggle && navLinks) {

        menuToggle.setAttribute("aria-controls", "nav-links");

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.textContent = isOpen ? "✕" : "☰";

        });

        links.forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", event => {

            if (
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }

        });

        document.addEventListener("keydown", event => {

            if (
                event.key === "Escape" &&
                navLinks.classList.contains("open")
            ) {
                closeMenu();
                menuToggle.focus();
            }

        });

        window.addEventListener("resize", () => {

            if (window.innerWidth > 1000) {
                closeMenu();
            }

        });

    }

    // ACTIVE NAVIGATION

    const sectionGroups = {
        "selected-career": "career",
        "future": "career",
        "experience": "projects",
        "resume": "evidence",
        "references": "reflection",
        "contact": "reflection"
    };

    function updateActiveNavigation() {

        let currentSection = "home";

        sections.forEach(section => {

            if (section.getBoundingClientRect().top <= 150) {
                currentSection = section.id;
            }

        });

        const activeSection =
            sectionGroups[currentSection] || currentSection;

        links.forEach(link => {

            const isActive =
                link.getAttribute("href") === "#" + activeSection;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }

        });

    }

    // BACK TO TOP BUTTON

    function updateBackToTop() {

        if (backToTop) {

            backToTop.classList.toggle(
                "show",
                window.scrollY > 500
            );

        }

    }

    if (backToTop) {

        backToTop.addEventListener("click", () => {

            const reducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            window.scrollTo({
                top: 0,
                behavior: reducedMotion ? "instant" : "smooth"
            });

        });

    }

    // SCROLL EVENTS

    let ticking = false;

    window.addEventListener("scroll", () => {

        if (!ticking) {

            window.requestAnimationFrame(() => {

                updateActiveNavigation();
                updateBackToTop();

                ticking = false;

            });

            ticking = true;

        }

    }, { passive: true });

    // INITIALISE WEBSITE

    updateActiveNavigation();
    updateBackToTop();

});
