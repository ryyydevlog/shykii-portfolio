/* ========================================
   SHYKII 冬 — APPEARANCE SYSTEM
======================================== */

(() => {

    /* Prevent duplicate initialization */

    if (window.shykiiThemeInitialized) return;

    window.shykiiThemeInitialized = true;

    const root = document.documentElement;

    const storageKey = "shykii-theme";


    /* ========================================
       01. THEME CONFIGURATION
    ======================================== */

    const themes = {

        original: {

            name: "Crimson Knight",

            description: "Original system theme",

            preview: [
                "#101010",
                "#f5f2ef",
                "#ef6669"
            ],

            colors: {}
        },


        rose: {

            name: "Rose Dawn",

            description: "Soft and elegant aesthetic",

            preview: [
                "#f8f1ef",
                "#49343c",
                "#ad506b"
            ],

            colors: {

                "--bg": "#f8f1ef",

                "--ivory": "#49343c",

                "--red": "#963b59",

                "--muted": "#70545f",

                "--panel": "#fffafa",

                "--surface": "#f0e3e7",

                "--border": "#dec9d0",

                "--theme-hover": "#f3dce4",

                "--theme-backdrop": "rgba(73, 52, 60, 0.45)"

            }

        },


        midnight: {

            name: "Midnight Bloom",

            description: "Dark lavender aesthetic",

            preview: [
                "#171421",
                "#eee5f7",
                "#c9a4e8"
            ],

            colors: {

                "--bg": "#171421",

                "--ivory": "#eee5f7",

                "--red": "#c9a4e8",

                "--muted": "#aa9bbd",

                "--panel": "#201b2c",

                "--surface": "#292238",

                "--border": "#40334f",

                "--theme-hover": "#342743",

                "--theme-backdrop": "rgba(10, 8, 17, 0.75)"

            }

        }

    };


    /* ========================================
       02. APPLY THEME
    ======================================== */

    function applyTheme(themeId, save = true) {

        if (!Object.hasOwn(themes, themeId)) {

            themeId = "original";

        }

        const theme = themes[themeId];


        /* Remove previous theme variables */

        Object.values(themes).forEach(item => {

            Object.keys(item.colors).forEach(property => {

                root.style.removeProperty(property);

            });

        });


        /* Apply selected theme variables */

        Object.entries(theme.colors).forEach(
            ([property, value]) => {

                root.style.setProperty(property, value);

            }
        );


        /* Set theme identifier */

        root.dataset.theme = themeId;

        root.style.colorScheme =
            themeId === "rose" ? "light" : "dark";


        /* Save selected theme */

        if (save) {

            try {

                localStorage.setItem(storageKey, themeId);

            } catch (error) {

                // Theme works even without browser storage.

            }

        }


        /* Highlight selected theme */

        document.querySelectorAll(".appearance-option")
            .forEach(button => {

                const selected =
                    button.dataset.themeOption === themeId;

                button.classList.toggle("selected", selected);

                button.setAttribute(
                    "aria-pressed",
                    selected
                );

            });

    }


    /* ========================================
       03. RESTORE SAVED THEME
    ======================================== */

    let savedTheme = "original";

    try {

        savedTheme =
            localStorage.getItem(storageKey)
            || "original";

    } catch (error) {

        // Original theme remains the default.

    }

    applyTheme(savedTheme, false);


    /* ========================================
       04. CREATE THEME OPTIONS
    ======================================== */

    function createOption(id, theme) {

        return `

            <button
                class="appearance-option"
                data-theme-option="${id}"
                type="button"
                aria-pressed="false"
            >

                <span class="appearance-preview"
                      style="
                          --preview-bg: ${theme.preview[0]};
                          --preview-text: ${theme.preview[1]};
                          --preview-accent: ${theme.preview[2]};
                      "
                      aria-hidden="true">

                    <span class="preview-top"></span>

                    <span class="preview-line"></span>

                    <span class="preview-card"></span>

                </span>


                <span class="appearance-information">

                    <strong>${theme.name}</strong>

                    <small>${theme.description}</small>

                </span>


                <span class="appearance-check"
                      aria-hidden="true">

                    ✓

                </span>

            </button>

        `;

    }


    /* ========================================
       05. CREATE APPEARANCE PANEL
    ======================================== */

    function createAppearancePanel() {

        if (document.getElementById("appearance-panel")) {

            return;

        }

        const panel = document.createElement("section");

        panel.id = "appearance-panel";

        panel.className = "appearance-panel";


        panel.innerHTML = `

            <div class="appearance-heading">

                <i class="fa-solid fa-palette"
                   aria-hidden="true"></i>

                <div>

                    <h3>Appearance</h3>

                    <small>外観設定</small>

                </div>

            </div>


            <div class="appearance-options">

                ${Object.entries(themes).map(
                    ([id, theme]) => createOption(id, theme)
                ).join("")}

            </div>

        `;


        /* Insert inside System Menu */

        const menuFooter = document.querySelector(
            ".system-footer"
        );

        if (menuFooter) {

            menuFooter.before(panel);

        } else {

            const footer = document.querySelector("footer");

            if (footer) {

                footer.appendChild(panel);

            } else {

                document.body.appendChild(panel);

            }

        }


        /* Handle theme selection */

        panel.addEventListener("click", event => {

            const button = event.target.closest(
                ".appearance-option"
            );

            if (!button) return;

            applyTheme(button.dataset.themeOption);

        });


        /* Set current selection */

        applyTheme(
            root.dataset.theme || "original",
            false
        );

    }


    /* ========================================
       06. SYNCHRONIZE BROWSER TABS
    ======================================== */

    window.addEventListener("storage", event => {

        if (event.key === storageKey) {

            applyTheme(
                event.newValue || "original",
                false
            );

        }

    });


    /* ========================================
       07. INITIALIZATION
    ======================================== */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            createAppearancePanel
        );

    } else {

        createAppearancePanel();

    }

})();