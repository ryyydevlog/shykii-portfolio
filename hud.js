/* ========================================
   SHYKII 冬 — PERSISTENT HUD
======================================== */

(() => {

    /* ========================================
       01. INITIALIZATION
    ======================================== */

    if (document.getElementById("world-hud")) return;

    const systemMenu = document.getElementById("system-menu");

    const menuButton = document.querySelector(
        ".system-menu-button"
    );

    const header = document.querySelector("header");

    if (!systemMenu || !menuButton || !header) return;


    /* ========================================
       02. GET EXISTING FLOOR LINKS
    ======================================== */

    const menuLinks = [

        ...systemMenu.querySelectorAll(".system-links a")

    ];

    if (!menuLinks.length) return;


    /* Current floor */

    const currentPage =

        window.location.pathname.split("/").pop()

        || "index.html";


    const currentIndex = menuLinks.findIndex(link => {

        return link.getAttribute("href") === currentPage;

    });


    const currentFloor = String(

        Math.max(currentIndex, 0) + 1

    ).padStart(2, "0");


    /* ========================================
       03. CREATE HUD CONTAINER
    ======================================== */

    const hud = document.createElement("aside");

    hud.id = "world-hud";

    hud.className = "world-hud";

    hud.setAttribute("aria-label", "World navigation HUD");


    /* ========================================
       04. GENERATE FLOOR ICONS
    ======================================== */

    const floorLinks = menuLinks.map((link, index) => {

        const floorNumber = String(index + 1)
            .padStart(2, "0");

        const name =
            link.querySelector(".floor-information strong")
                ?.textContent.trim()
            || link.getAttribute("href");

        const icon =
            link.querySelector("i")?.className
            || "fa-solid fa-circle";

        const url = link.getAttribute("href");

        const active = url === currentPage;


        return `

            <a
                class="hud-link ${active ? "active" : ""}"

                href="${url}"

                title="Floor ${floorNumber} — ${name}"

                aria-label="Floor ${floorNumber} — ${name}"

                ${active ? 'aria-current="page"' : ""}
            >

                <i class="${icon}"
                   aria-hidden="true"></i>

            </a>

        `;

    }).join("");


    /* ========================================
       05. HUD STRUCTURE
    ======================================== */

    hud.innerHTML = `

        <div class="hud-current-floor">

            <span>FLOOR</span>

            <strong>${currentFloor}</strong>

        </div>


        <div class="hud-divider"></div>


        <nav class="hud-links"
             aria-label="Quick floor navigation">

            ${floorLinks}

        </nav>


        <div class="hud-divider"></div>


        <button
            type="button"
            class="hud-link hud-settings"
            title="Appearance settings"
            aria-label="Open appearance settings"
        >

            <i class="fa-solid fa-palette"
               aria-hidden="true"></i>

        </button>

    `;


    document.body.appendChild(hud);


    /* ========================================
       06. APPEARANCE SHORTCUT
    ======================================== */

    const settingsButton = hud.querySelector(
        ".hud-settings"
    );

    settingsButton.addEventListener("click", () => {

        if (!systemMenu.open) {

            menuButton.click();

        }

        requestAnimationFrame(() => {

            const appearancePanel = document.getElementById(
                "appearance-panel"
            );

            if (!appearancePanel || !systemMenu.open) return;

            appearancePanel.scrollIntoView({

                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "instant" : "smooth",

                block: "nearest"

            });

            const selectedTheme = appearancePanel.querySelector(
                ".appearance-option.selected"
            );

            selectedTheme?.focus({ preventScroll: true });

        });

    });


    /* ========================================
       07. MOBILE FLOOR INDICATOR
    ======================================== */

    const mobileIndicator = document.createElement("span");

    mobileIndicator.className = "hud-mobile-floor";

    mobileIndicator.textContent = `FLOOR ${currentFloor}`;

    header.insertBefore(

        mobileIndicator,

        menuButton

    );

})();