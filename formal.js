/* ==================================================
   SHYKII PORTFOLIO
   VERSION 3.0.0

   GLOBAL INTERFACE SYSTEM
   ================================================== */

(() => {

    "use strict";

    const root = document.documentElement;

    const STORAGE_KEY = "shykii-formal-theme";

    const systemTheme = window.matchMedia(
        "(prefers-color-scheme: dark)"
    );

    const mobileScreen = window.matchMedia(
        "(max-width: 1024px)"
    );


    /* =========================================
       01. THEME PREFERENCES
       ========================================= */

    function getSavedTheme() {

        try {

            const theme = localStorage.getItem(STORAGE_KEY);

            return ["dark", "light"].includes(theme)
                ? theme
                : null;

        } catch {

            return null;

        }

    }


    function getSystemTheme() {

        return systemTheme.matches
            ? "dark"
            : "light";

    }


    function saveTheme(theme) {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                theme
            );

        } catch {

            // Continue without persistent storage.

        }

    }


    /* Apply theme before rendering the page. */

    root.dataset.theme =
        getSavedTheme() || getSystemTheme();


    /* =========================================
       02. INITIALIZE INTERFACE
       ========================================= */

    document.addEventListener("DOMContentLoaded", () => {

        const themeToggle =
            document.getElementById("theme-toggle");

        const navbar =
            document.querySelector(".navbar");

        const navLinks =
            document.querySelector(".nav-links");

        const main =
            document.querySelector("main");


        /* =====================================
           03. THEME BUTTON
           ===================================== */

        function updateThemeButton() {

            if (!themeToggle) return;

            const isDark =
                root.dataset.theme === "dark";

            themeToggle.textContent =
                isDark ? "☀" : "☾";

            themeToggle.setAttribute(

                "aria-label",

                isDark
                    ? "Switch to light theme"
                    : "Switch to dark theme"

            );

            themeToggle.title =
                isDark
                    ? "Switch to light theme"
                    : "Switch to dark theme";

        }


        function applyTheme(theme) {

            if (!["dark", "light"].includes(theme)) {

                theme = getSystemTheme();

            }

            root.dataset.theme = theme;

            updateThemeButton();

        }


        if (themeToggle) {

            themeToggle.addEventListener("click", () => {

                const nextTheme =

                    root.dataset.theme === "dark"
                        ? "light"
                        : "dark";

                applyTheme(nextTheme);

                saveTheme(nextTheme);

            });

        }


        /* Synchronize appearance across tabs. */

        window.addEventListener("storage", (event) => {

            if (
                event.key === STORAGE_KEY ||
                event.key === null
            ) {

                applyTheme(
                    getSavedTheme() || getSystemTheme()
                );

            }

        });


        /* Follow system changes without a saved preference. */

        systemTheme.addEventListener("change", () => {

            if (!getSavedTheme()) {

                applyTheme(getSystemTheme());

            }

        });


        /* =====================================
           04. MOBILE NAVIGATION
           ===================================== */

        if (navbar && navLinks) {

            navLinks.id =
                navLinks.id || "main-navigation";

            const menuToggle =
                document.createElement("button");

            menuToggle.type = "button";

            menuToggle.className =
                "mobile-menu-toggle";

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.setAttribute(
                "aria-controls",
                navLinks.id
            );


            const openIcon = `

                <svg viewBox="0 0 24 24"
                     fill="none"
                     stroke="currentColor"
                     stroke-width="1.8"
                     stroke-linecap="round"
                     aria-hidden="true">

                    <path d="M4 6h16"/>
                    <path d="M4 12h16"/>
                    <path d="M4 18h16"/>

                </svg>

            `;


            const closeIcon = `

                <svg viewBox="0 0 24 24"
                     fill="none"
                     stroke="currentColor"
                     stroke-width="1.8"
                     stroke-linecap="round"
                     aria-hidden="true">

                    <path d="M6 6l12 12"/>
                    <path d="M18 6L6 18"/>

                </svg>

            `;


            menuToggle.innerHTML = openIcon;

            navbar.appendChild(menuToggle);

            navbar.dataset.mobileReady = "true";


            function setMenu(open) {

                navLinks.classList.toggle(
                    "is-open",
                    open
                );

                menuToggle.setAttribute(
                    "aria-expanded",
                    String(open)
                );

                menuToggle.setAttribute(

                    "aria-label",

                    open
                        ? "Close navigation menu"
                        : "Open navigation menu"

                );

                menuToggle.innerHTML =

                    open ? closeIcon : openIcon;

            }


            menuToggle.addEventListener("click", () => {

                const isOpen =

                    navLinks.classList.contains("is-open");

                setMenu(!isOpen);

            });


            /* Close when a navigation link is selected. */

            navLinks.querySelectorAll("a").forEach(link => {

                link.addEventListener("click", () => {

                    setMenu(false);

                });

            });


            /* Close when clicking outside the navbar. */

            document.addEventListener("click", (event) => {

                if (!navbar.contains(event.target)) {

                    setMenu(false);

                }

            });


            /* Keyboard accessibility. */

            document.addEventListener("keydown", (event) => {

                if (
                    event.key === "Escape" &&
                    navLinks.classList.contains("is-open")
                ) {

                    setMenu(false);

                    menuToggle.focus();

                }

            });


            /* Reset after switching to desktop. */

            mobileScreen.addEventListener("change", () => {

                setMenu(false);

            });

        }


        /* =====================================
           05. ACCESSIBILITY SKIP LINK
           ===================================== */

        if (main && !document.querySelector(".skip-link")) {

            if (!main.id) {

                main.id = "main-content";

            }

            main.setAttribute("tabindex", "-1");

            const skipLink =
                document.createElement("a");

            skipLink.className = "skip-link";

            skipLink.href = `#${main.id}`;

            skipLink.textContent =
                "Skip to main content";

            document.body.prepend(skipLink);

        }


        /* =====================================
           06. INITIAL STATE
           ===================================== */

        updateThemeButton();

    });

})();

/* ==================================================
   AUTOMATIC ACTIVE NAVIGATION
   ================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    const links = document.querySelectorAll(".nav-links a");

    links.forEach(link => {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {

            link.setAttribute("aria-current", "page");

        } else {

            link.removeAttribute("aria-current");

        }

    });

});