/* ========================================
   SYSTEM MENU
======================================== */

(() => {
    const header = document.querySelector("header");

    if (!header) return;

    /* Create menu button */

    const menuButton = document.createElement("button");

    menuButton.className = "system-menu-button";
    menuButton.type = "button";

    menuButton.setAttribute("aria-haspopup", "dialog");
    menuButton.setAttribute("aria-controls", "system-menu");
    menuButton.setAttribute("aria-expanded", "false");

    menuButton.innerHTML = `
        <span class="menu-symbol">☰</span>
        <span>MENU</span>
    `;

    header.appendChild(menuButton);

    /* Create system menu */

    const menu = document.createElement("dialog");

    menu.id = "system-menu";
    menu.className = "system-menu";

    menu.setAttribute("aria-labelledby", "menu-title");

    menu.innerHTML = `
        <div class="system-panel">

            <div class="system-heading">

                <div>
                    <span class="system-japanese">
                        メインメニュー
                    </span>

                    <h2 id="menu-title">SYSTEM MENU</h2>
                </div>

                <button
                    class="system-close"
                    aria-label="Close menu"
                    type="button"
                >
                    ×
                </button>

            </div>

            <nav class="system-links"
                 aria-label="Main navigation">

                <a href="index.html">
                    <i class="fa-solid fa-house"></i>
                    <div>
                        <strong>Home</strong>
                        <small>ホーム</small>
                    </div>
                    <span class="menu-arrow">›</span>
                </a>

                <a href="about.html">
                    <i class="fa-solid fa-user"></i>
                    <div>
                        <strong>Player Profile</strong>
                        <small>プロフィール</small>
                    </div>
                    <span class="menu-arrow">›</span>
                </a>

                <a href="skills.html">
                    <i class="fa-solid fa-bolt"></i>
                    <div>
                        <strong>Skill Archive</strong>
                        <small>スキル</small>
                    </div>
                    <span class="menu-arrow">›</span>
                </a>

                <a href="projects.html">
                    <i class="fa-solid fa-code"></i>
                    <div>
                        <strong>Projects</strong>
                        <small>作品集</small>
                    </div>
                    <span class="menu-arrow">›</span>
                </a>

                <a href="music.html">
                    <i class="fa-solid fa-music"></i>
                    <div>
                        <strong>Soundtrack</strong>
                        <small>音楽</small>
                    </div>
                    <span class="menu-arrow">›</span>
                </a>

                <a href="socials.html">
                    <i class="fa-solid fa-globe"></i>
                    <div>
                        <strong>Socials</strong>
                        <small>交流</small>
                    </div>
                    <span class="menu-arrow">›</span>
                </a>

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

    const closeButton = menu.querySelector(".system-close");
    const links = menu.querySelectorAll(".system-links a");

    /* Highlight current page */

    const currentPage =
        window.location.pathname.split("/").pop()
        || "index.html";

    links.forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }

        link.addEventListener("click", () => {
            menu.close();
        });
    });

    /* Open menu */

    menuButton.addEventListener("click", () => {
        menu.showModal();

        menuButton.setAttribute("aria-expanded", "true");
        document.body.classList.add("menu-open");

        closeButton.focus();
    });

    /* Close menu */

    closeButton.addEventListener("click", () => {
        menu.close();
    });

    menu.addEventListener("close", () => {
        document.body.classList.remove("menu-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.focus();
    });

    /* Close when clicking outside */

    menu.addEventListener("click", event => {
        if (event.target === menu) {
            menu.close();
        }
    });

    /* Enable new navigation */

    header.classList.add("system-enabled");

})();