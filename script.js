// ==========================
// LOADING SCREEN
// ==========================

window.addEventListener("load", () => {
    const loader = document.querySelector(".loader");

    if (loader) {
        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 500);
    }
});

// ==========================
// DARK MODE
// ==========================

const themeBtn = document.getElementById("themeToggle");

if (themeBtn) {
    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        const mode =
            document.body.classList.contains("dark-mode")
                ? "dark"
                : "light";

        localStorage.setItem("theme", mode);
    });
}

window.addEventListener("DOMContentLoaded", () => {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }
});

// ==========================
// THEME COLOR CHANGER
// ==========================

function setThemeColor(color) {
    document.documentElement.style
        .setProperty("--primary", color);

    localStorage.setItem("themeColor", color);
}

window.addEventListener("DOMContentLoaded", () => {

    const color =
        localStorage.getItem("themeColor");

    if (color) {
        document.documentElement
            .style
            .setProperty("--primary", color);
    }
});

// ==========================
// TYPING EFFECT
// ==========================

const typingElement =
    document.getElementById("typing");

if (typingElement) {

    const texts = [
        "Web Developer",
        "Python Programmer",
        "CSE Student",
        "Frontend Designer",
        "Tech Enthusiast"
    ];

    let textIndex = 0;
    let charIndex = 0;

    function typeEffect() {

        if (charIndex <
            texts[textIndex].length) {

            typingElement.textContent +=
                texts[textIndex].charAt(charIndex);

            charIndex++;

            setTimeout(typeEffect, 100);

        } else {

            setTimeout(deleteEffect, 1500);
        }
    }

    function deleteEffect() {

        if (charIndex > 0) {

            typingElement.textContent =
                texts[textIndex].substring(
                    0,
                    charIndex - 1
                );

            charIndex--;

            setTimeout(deleteEffect, 50);

        } else {

            textIndex =
                (textIndex + 1) %
                texts.length;

            setTimeout(typeEffect, 300);
        }
    }

    typeEffect();
}

// ==========================
// BACK TO TOP BUTTON
// ==========================

const topBtn =
    document.querySelector(".top-btn");

window.addEventListener("scroll", () => {

    if (!topBtn) return;

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";
    }
});

if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// ==========================
// PROJECT SEARCH
// ==========================

const searchInput =
    document.getElementById("projectSearch");

if (searchInput) {

    searchInput.addEventListener("keyup", () => {

        const value =
            searchInput.value.toLowerCase();

        document
            .querySelectorAll(".project-card")
            .forEach(card => {

                const text =
                    card.innerText.toLowerCase();

                card.style.display =
                    text.includes(value)
                        ? "block"
                        : "none";
            });
    });
}

// ==========================
// PROJECT FILTER
// ==========================

const filterButtons =
    document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const category =
            button.dataset.filter;

        document
            .querySelectorAll(".project-card")
            .forEach(card => {

                if (
                    category === "all" ||
                    card.dataset.category === category
                ) {

                    card.style.display = "block";

                } else {

                    card.style.display = "none";
                }
            });
    });
});

// ==========================
// VISITOR COUNTER
// ==========================

window.addEventListener("DOMContentLoaded", () => {

    let visits =
        localStorage.getItem("visits");

    visits = visits
        ? parseInt(visits)
        : 0;

    visits++;

    localStorage.setItem(
        "visits",
        visits
    );

    const counter =
        document.getElementById("visitorCount");

    if (counter) {
        counter.textContent = visits;
    }
});

// ==========================
// MOBILE MENU
// ==========================

const menuBtn =
    document.getElementById("menuBtn");

const navLinks =
    document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");
    });
}

// ==========================
// ACTIVE NAV LINK
// ==========================

const links =
    document.querySelectorAll(".nav-links a");

links.forEach(link => {

    link.addEventListener("click", () => {

        links.forEach(item =>
            item.classList.remove("active"));

        link.classList.add("active");
    });
});

// ==========================
// CURRENT YEAR FOOTER
// ==========================

const year =
    document.getElementById("year");

if (year) {

    year.textContent =
        new Date().getFullYear();
}

// ==========================
// AOS ANIMATION
// ==========================

if (typeof AOS !== "undefined") {

    AOS.init({
        duration: 1000,
        once: true
    });
}