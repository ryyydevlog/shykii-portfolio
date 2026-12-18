/* ========================================
   SHYKII 冬 — WORLD NAVIGATION
======================================== */

(() => {

    /* ========================================
       01. INITIALIZATION
    ======================================== */

    const header = document.querySelector("header");

    if (!header) return;

    if (document.getElementById("system-menu")) return;


    /* ========================================
       02. WORLD FLOORS
    ======================================== */

    const pages = [

        {
            floor: "01",
            name: "Starting Town",
            japanese: "ホーム · Home",
            icon: "fa-house",
            url: "index.html"
        },

        {
            floor: "02",
            name: "Player Profile",
            japanese: "プロフィール · About",
            icon: "fa-user",
            url: "about.html"
        },

        {
            floor: "03",
            name: "Training Grounds",
            japanese: "スキル · Skills",
            icon: "fa-bolt",
            url: "skills.html"
        },

        {
            floor: "04",
            name: "Creator's Workshop",
            japanese: "作品集 · Projects",
            icon: "fa-code",
            url: "projects.html"
        },

        {
            floor: "05",
            name: "Sound Sanctuary",
            japanese: "音楽 · Music",
            icon: "fa-music",
            url: "music.html"
        },

        {
            floor: "06",
            name: "Communication Hub",
            japanese: "交流 · Socials",
            icon: "fa-globe",
            url: "socials.html"
        },

        {
            floor: "07",
            name: "System Archive",
            japanese: "更新履歴 · Patch Notes",
            icon: "fa-clock-rotate-left",
            url: "patchnotes.html"
        },

        {
            floor: "08",
            name: "Present World",
            japanese: "現在 · Now",
            icon: "fa-clock",
            url: "now.html"
        }

    ];


    /* ========================================
       03. CREATE MENU DIALOG
    ======================================== */

    const menu = document.createElement("dialog");

    menu.id = "system-menu";

    menu.className = "system-menu";

    menu.setAttribute("aria-labelledby", "menu-title");

    if (typeof menu.showModal !== "function") return;


    /* ========================================
       04. CREATE MENU BUTTON
    ======================================== */

    const menuButton = document.createElement("button");

    menuButton.className = "system-menu-button";

    menuButton.type = "button";

    menuButton.setAttribute("aria-haspopup", "dialog");

    menuButton.setAttribute("aria-controls", "system-menu");

    menuButton.setAttribute("aria-expanded", "false");

    menuButton.innerHTML = `

        <span class="menu-symbol" aria-hidden="true">
            ☰
        </span>

        <span>MENU</span>

    `;

    header.appendChild(menuButton);


    /* ========================================
       05. GENERATE FLOOR LINKS
    ======================================== */

    const menuLinks = pages.map(page => `

        <a href="${page.url}">

            <span class="floor-number">

                <span>FLOOR</span>

                <strong>${page.floor}</strong>

            </span>

            <i class="fa-solid ${page.icon}"
               aria-hidden="true"></i>

            <div class="floor-information">

                <strong>${page.name}</strong>

                <small>${page.japanese}</small>

            </div>

            <span class="menu-arrow" aria-hidden="true">
                ›
            </span>

        </a>

    `).join("");


    /* ========================================
       06. MENU STRUCTURE
    ======================================== */

    menu.innerHTML = `

        <div class="system-panel">

            <div class="system-heading">

                <div>

                    <span class="system-japanese">
                        階層移動
                    </span>

                    <h2 id="menu-title">
                        FLOOR DIRECTORY
                    </h2>

                </div>

                <button class="system-close"
                        type="button"
                        aria-label="Close menu">
                    ×
                </button>

            </div>


            <nav class="system-links"
                 aria-label="World navigation">

                ${menuLinks}

            </nav>


            <div class="system-footer">

                <span>

                    <span class="system-status"></span>

                    SYSTEM ONLINE

                </span>

                <span>shykii 冬</span>

            </div>

        </div>

    `;

    document.body.appendChild(menu);


    /* ========================================
       07. MENU ELEMENTS
    ======================================== */

    const closeButton =
        menu.querySelector(".system-close");

    const links =
        menu.querySelectorAll(".system-links a");


    /* ========================================
       08. CURRENT FLOOR
    ======================================== */

    const currentPage =

        window.location.pathname.split("/").pop()

        || "index.html";


    links.forEach(link => {

        if (link.getAttribute("href") === currentPage) {

            link.classList.add("active");

            link.setAttribute("aria-current", "page");

        }

    });


    /* ========================================
       09. OPEN AND CLOSE MENU
    ======================================== */

    function openMenu() {

        if (menu.open) return;

        menu.showModal();

        document.body.classList.add("menu-open");

        menuButton.setAttribute("aria-expanded", "true");

        closeButton.focus();

    }


    function closeMenu() {

        if (menu.open) {

            menu.close();

        }

    }


    menuButton.addEventListener("click", openMenu);

    closeButton.addEventListener("click", closeMenu);


    /* ========================================
       10. RESTORE PAGE STATE
    ======================================== */

    menu.addEventListener("close", () => {

        document.body.classList.remove("menu-open");

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.focus();

    });


    /* ========================================
       11. OUTSIDE CLICK
    ======================================== */

    menu.addEventListener("click", event => {

        if (event.target === menu) {

            closeMenu();

        }

    });


    /* ========================================
       12. FLOOR SELECTION
    ======================================== */

    links.forEach(link => {

        link.addEventListener("click", event => {

            if (
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey ||
                event.altKey
            ) return;

            closeMenu();

        });

    });


    /* ========================================
       13. ENABLE SYSTEM MENU
    ======================================== */

    header.classList.add("system-enabled");

})();