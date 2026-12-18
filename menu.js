/* ========================================
   SHYKII 冬 — SYSTEM MENU
======================================== */

(() => {

    /* ========================================
       01. INITIALIZATION
    ======================================== */

    const header = document.querySelector("header");

    if (!header) return;

    // Prevent duplicate menu initialization
    if (document.getElementById("system-menu")) return;


    /* ========================================
       02. MENU PAGES
    ======================================== */

    const pages = [

        {
            name: "Home",
            japanese: "ホーム",
            icon: "fa-house",
            url: "index.html"
        },

        {
            name: "Player Profile",
            japanese: "プロフィール",
            icon: "fa-user",
            url: "about.html"
        },

        {
            name: "Skill Archive",
            japanese: "スキル",
            icon: "fa-bolt",
            url: "skills.html"
        },

        {
            name: "Projects",
            japanese: "作品集",
            icon: "fa-code",
            url: "projects.html"
        },

        {
            name: "Soundtrack",
            japanese: "音楽",
            icon: "fa-music",
            url: "music.html"
        },

        {
            name: "Socials",
            japanese: "交流",
            icon: "fa-globe",
            url: "socials.html"
        },

        {
            name: "Patch Notes",
            japanese: "更新履歴",
            icon: "fa-clock-rotate-left",
            url: "patchnotes.html"
        }

    ];


    /* ========================================
       03. CREATE MENU DIALOG
    ======================================== */

    const menu = document.createElement("dialog");

    menu.id = "system-menu";
    menu.className = "system-menu";

    menu.setAttribute("aria-labelledby", "menu-title");

    // Keep original navigation if dialog is unsupported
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
       05. GENERATE NAVIGATION LINKS
    ======================================== */

    const menuLinks = pages.map(page => `

        <a href="${page.url}">

            <i class="fa-solid ${page.icon}"
               aria-hidden="true"></i>

            <div>

                <strong>${page.name}</strong>

                <small>${page.japanese}</small>

            </div>

            <span class="menu-arrow" aria-hidden="true">
                ›
            </span>

        </a>

    `).join("");


    /* ========================================
       06. SYSTEM MENU STRUCTURE
    ======================================== */

    menu.innerHTML = `

        <div class="system-panel">

            <!-- Menu Heading -->

            <div class="system-heading">

                <div>

                    <span class="system-japanese">
                        メインメニュー
                    </span>

                    <h2 id="menu-title">
                        SYSTEM MENU
                    </h2>

                </div>

                <button
                    class="system-close"
                    aria-label="Close menu"
                    type="button"
                >
                    ×
                </button>

            </div>


            <!-- Navigation Links -->

            <nav class="system-links"
                 aria-label="Main navigation">

                ${menuLinks}

            </nav>


            <!-- Menu Footer -->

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

    const closeButton = menu.querySelector(".system-close");

    const links = menu.querySelectorAll(".system-links a");


    /* ========================================
       08. HIGHLIGHT CURRENT PAGE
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
       09. OPEN SYSTEM MENU
    ======================================== */

    function openMenu() {

        if (menu.open) return;

        menu.showModal();

        menuButton.setAttribute("aria-expanded", "true");

        document.body.classList.add("menu-open");

        closeButton.focus();

    }


    /* ========================================
       10. CLOSE SYSTEM MENU
    ======================================== */

    function closeMenu() {

        if (!menu.open) return;

        menu.close();

    }


    /* ========================================
       11. MENU BUTTON EVENTS
    ======================================== */

    menuButton.addEventListener("click", openMenu);

    closeButton.addEventListener("click", closeMenu);


    /* ========================================
       12. RESTORE PAGE STATE
    ======================================== */

    menu.addEventListener("close", () => {

        document.body.classList.remove("menu-open");

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.focus();

    });


    /* ========================================
       13. CLOSE WHEN CLICKING OUTSIDE
    ======================================== */

    menu.addEventListener("click", event => {

        if (event.target === menu) {

            closeMenu();

        }

    });


    /* ========================================
       14. CLOSE WHEN SELECTING A PAGE
    ======================================== */

    links.forEach(link => {

        link.addEventListener("click", event => {

            // Preserve Ctrl + Click and similar shortcuts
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
       15. ENABLE SYSTEM NAVIGATION
    ======================================== */

    header.classList.add("system-enabled");

})();