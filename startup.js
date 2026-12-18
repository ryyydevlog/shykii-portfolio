/* ========================================
   SYSTEM INITIALIZATION
======================================== */

(() => {

    const storageKey = "shykii-system-initialized";

    /* Check if initialization has played */

    try {
        if (sessionStorage.getItem(storageKey)) {
            return;
        }
    } catch (error) {
        // Continue if session storage is unavailable.
    }

    /* Respect reduced motion preferences */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) return;


    /* ========================================
       CREATE STARTUP SCREEN
    ======================================== */

    const startup = document.createElement("dialog");

    startup.className = "startup-screen";

    startup.setAttribute(
        "aria-labelledby",
        "startup-title"
    );

    if (typeof startup.showModal !== "function") return;

    startup.innerHTML = `

        <div class="startup-brand">
            shykii <span>冬</span>
        </div>

        <div class="startup-content">

            <div class="startup-loader">
                <div class="loader-ring"></div>
                <div class="loader-ring inner"></div>
                <span class="loader-symbol">冬</span>
            </div>

            <p class="startup-japanese">
                システム起動中
            </p>

            <h1 id="startup-title">
                SYSTEM INITIALIZING
            </h1>

            <p class="startup-message" role="status">
                Initializing interface...
            </p>

            <div class="startup-progress">

                <div class="startup-progress-bar"></div>

            </div>

            <div class="startup-information">

                <span>STARTUP SEQUENCE</span>

                <span class="startup-percentage">
                    0%
                </span>

            </div>

        </div>

        <div class="startup-footer">

            <span>WELCOME TO MY WORLD.</span>

            <button class="startup-skip" type="button">
                SKIP ›
            </button>

        </div>

    `;

    document.body.appendChild(startup);


    /* ========================================
       STARTUP ELEMENTS
    ======================================== */

    const progressBar = startup.querySelector(
        ".startup-progress-bar"
    );

    const percentage = startup.querySelector(
        ".startup-percentage"
    );

    const message = startup.querySelector(
        ".startup-message"
    );

    const skipButton = startup.querySelector(
        ".startup-skip"
    );

    let progress = 0;
    let finished = false;
    let loading = null;


    /* ========================================
       FINISH INITIALIZATION
    ======================================== */

    function finishStartup() {

        if (finished) return;

        finished = true;

        clearInterval(loading);

        progressBar.style.width = "100%";
        percentage.textContent = "100%";

        message.textContent = "Connection established.";

        startup.classList.add("startup-finished");

        setTimeout(() => {

            startup.close();
            startup.remove();

            document.body.classList.remove(
                "startup-active"
            );

        }, 400);

    }


    /* ========================================
       STARTUP MESSAGES
    ======================================== */

    function updateMessage(text) {

        if (message.textContent !== text) {
            message.textContent = text;
        }

    }

    startup.showModal();

    document.body.classList.add("startup-active");

    try {
        sessionStorage.setItem(storageKey, "true");
    } catch (error) {
        // The animation still works without storage.
    }


    /* ========================================
       PROGRESS ANIMATION
    ======================================== */

    loading = setInterval(() => {

        progress = Math.min(progress + 2, 100);

        progressBar.style.width = progress + "%";

        percentage.textContent = progress + "%";

        if (progress < 25) {

            updateMessage("Initializing interface...");

        } else if (progress < 50) {

            updateMessage("Preparing player profile...");

        } else if (progress < 75) {

            updateMessage("Establishing connection...");

        } else if (progress < 100) {

            updateMessage("Entering shykii's world...");

        } else {

            finishStartup();

        }

    }, 40);


    /* Skip initialization */

    skipButton.addEventListener(
        "click",
        finishStartup
    );

    startup.addEventListener("cancel", event => {

        event.preventDefault();

        finishStartup();

    });


    /* Safety timeout */

    setTimeout(finishStartup, 3500);

})();