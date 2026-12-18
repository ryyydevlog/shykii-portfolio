(() => {

    /* Prevent duplicate winter mode initialization */

    if (window.winterInitialized) return;

    window.winterInitialized = true;

    // Winter mode settings

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    let winterEnabled = !reducedMotion;

    try {
        const saved = localStorage.getItem("winterMode");

        if (saved !== null) {
            winterEnabled = saved === "true";
        }
    } catch {
        // Continue if local storage is unavailable
    }

    // Create snowfall canvas

    const canvas = document.createElement("canvas");

    canvas.id = "winter-snow";
    canvas.setAttribute("aria-hidden", "true");

    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width;
    let height;
    let snowflakes = [];
    let animationFrame = 0;
    let lastTime = 0;

    // Resize canvas

    function resizeCanvas() {

        width = window.innerWidth;
        height = window.innerHeight;

        const ratio = Math.min(window.devicePixelRatio || 1, 1.5);

        canvas.width = width * ratio;
        canvas.height = height * ratio;

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

        createSnowflakes();

    }

    // Generate snowflakes

    function createSnowflakes() {

        snowflakes = [];

        const amount = width <= 768 ? 35 : 85;

        for (let i = 0; i < amount; i++) {

            snowflakes.push({

                x: Math.random() * width,
                y: Math.random() * height,

                radius: Math.random() * 2 + 0.5,

                speed: Math.random() * 35 + 15,

                opacity: Math.random() * 0.45 + 0.15,

                drift: Math.random() * 20 - 10

            });

        }

    }

    // Draw snowfall

    function animateSnow(time) {

        if (!winterEnabled || document.hidden) {
            animationFrame = 0;
            return;
        }

        const delta = lastTime
            ? Math.min((time - lastTime) / 1000, 0.05)
            : 0;

        lastTime = time;

        ctx.clearRect(0, 0, width, height);

        snowflakes.forEach(flake => {

            ctx.beginPath();

            ctx.fillStyle = `rgba(245, 242, 239, ${flake.opacity})`;

            ctx.arc(
                flake.x,
                flake.y,
                flake.radius,
                0,
                Math.PI * 2
            );

            ctx.fill();

            flake.y += flake.speed * delta;
            flake.x += flake.drift * delta;

            if (flake.y > height) {

                flake.y = -10;
                flake.x = Math.random() * width;

            }

            if (flake.x > width) flake.x = 0;
            if (flake.x < 0) flake.x = width;

        });

        animationFrame = requestAnimationFrame(animateSnow);

    }

    function startSnow() {

        if (!animationFrame && winterEnabled && !document.hidden) {
            lastTime = 0;
            animationFrame = requestAnimationFrame(animateSnow);
        }

    }

    function stopSnow() {

        cancelAnimationFrame(animationFrame);

        animationFrame = 0;

        ctx.clearRect(0, 0, width, height);

    }

    // Create Winter Mode button

    const toggle = document.createElement("button");

    toggle.id = "winter-toggle";
    toggle.className = "winter-toggle";
    toggle.type = "button";

    const footer = document.querySelector("footer");

    (footer || document.body).appendChild(toggle);

    function updateToggle() {

        toggle.textContent = winterEnabled
            ? "❄ WINTER ON"
            : "❄ WINTER OFF";

        toggle.classList.toggle("winter-active", winterEnabled);

        toggle.setAttribute(
            "aria-pressed",
            String(winterEnabled)
        );

        canvas.style.display = winterEnabled ? "block" : "none";

    }

    // Toggle winter mode

    toggle.addEventListener("click", () => {

        winterEnabled = !winterEnabled;

        try {
            localStorage.setItem(
                "winterMode",
                String(winterEnabled)
            );
        } catch {
            // Storage unavailable
        }

        updateToggle();

        if (winterEnabled) {
            startSnow();
        } else {
            stopSnow();
        }

    });

    window.addEventListener("resize", resizeCanvas);

    // Pause snowfall when the browser tab is hidden

    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {
            stopSnow();
        } else {
            startSnow();
        }

    });

    resizeCanvas();
    updateToggle();
    startSnow();

})();