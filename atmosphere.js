(() => {
    "use strict";

    // Prevent duplicate atmosphere layers.
    if (document.getElementById("atmosphere-canvas")) return;

    const floors = {
        "01": { type: "crimson", color: "#ef6669", count: 35 },
        "02": { type: "snow", color: "#ffffff", count: 55 },
        "03": { type: "digital", color: "#73cfff", count: 30 },
        "04": { type: "ember", color: "#ffad66", count: 40 },
        "05": { type: "petal", color: "#e8a9d9", count: 25 },
        "06": { type: "rain", color: "#7ddbd8", count: 70 },
        "07": { type: "fragment", color: "#ed7182", count: 30 },
        "08": { type: "gold", color: "#ffd99a", count: 35 }
    };

    const floor = document.body.dataset.floor || "01";
    const settings = floors[floor];

    if (!settings) return;

    const canvas = document.createElement("canvas");

    canvas.id = "atmosphere-canvas";
    canvas.setAttribute("aria-hidden", "true");

    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");

    if (!ctx) {
        canvas.remove();
        return;
    }

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const mobile = window.matchMedia(
        "(max-width: 768px)"
    );

    const finePointer = window.matchMedia(
        "(pointer: fine)"
    );

    let width;
    let height;
    let particles = [];
    let frame = null;
    let previousTime = 0;

    const random = (min, max) =>
        Math.random() * (max - min) + min;

    /* =========================================
       CREATE PARTICLES
       ========================================= */

    function createParticle(initial = false) {
        const p = {
            x: random(0, width),
            y: initial ? random(0, height) : -20,
            size: random(1, 3),
            opacity: random(0.12, 0.55),
            speedX: random(-0.25, 0.25),
            speedY: random(0.3, 0.9),
            rotation: random(0, Math.PI * 2),
            phase: random(0, Math.PI * 2)
        };

        switch (settings.type) {

            case "crimson":
            case "ember":
            case "gold":
                p.speedY = random(-0.65, -0.15);

                if (!initial) p.y = height + 20;

                break;

            case "snow":
                p.size = random(1, 3);
                p.speedY = random(0.2, 0.8);
                break;

            case "petal":
                p.size = random(3, 6);
                p.speedY = random(0.35, 0.8);
                p.speedX = random(-0.5, 0.5);
                break;

            case "rain":
                p.size = random(8, 20);
                p.speedX = -1.2;
                p.speedY = random(6, 12);
                p.opacity = random(0.05, 0.18);
                break;

            case "digital":
            case "fragment":
                p.size = random(2, 5);
                p.speedY = random(-0.3, -0.1);

                if (!initial) p.y = height + 20;

                break;
        }

        return p;
    }

    /* =========================================
       RESPONSIVE CANVAS
       ========================================= */

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;

        const dpr = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = mobile.matches
            ? Math.ceil(settings.count * 0.45)
            : settings.count;

        particles = Array.from(
            { length: count },
            () => createParticle(true)
        );
    }

    /* =========================================
       DRAW DIGITAL GRID — FLOOR 03
       ========================================= */

    function drawGrid() {
        ctx.save();

        ctx.strokeStyle = settings.color;
        ctx.globalAlpha = 0.035;
        ctx.lineWidth = 0.7;

        const spacing = mobile.matches ? 65 : 90;
        const horizon = height * 0.65;

        for (let x = -width; x < width * 2; x += spacing) {
            ctx.beginPath();
            ctx.moveTo(width / 2, horizon);
            ctx.lineTo(x, height);
            ctx.stroke();
        }

        for (let i = 1; i <= 8; i++) {
            const y = horizon +
                (height - horizon) * Math.pow(i / 8, 2);

            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }

        ctx.restore();
    }

    /* =========================================
       DRAW INDIVIDUAL PARTICLES
       ========================================= */

    function drawParticle(p) {
        ctx.save();

        ctx.globalAlpha = p.opacity;
        const isRose =
            document.documentElement.dataset.theme === "rose";

        const particleColor = isRose
            ? "#b87991"
            : settings.color;

        ctx.fillStyle = particleColor;
        ctx.strokeStyle = particleColor;

        ctx.translate(p.x, p.y);

        switch (settings.type) {

            case "rain":
                ctx.beginPath();
                ctx.lineWidth = 1;
                ctx.moveTo(0, 0);
                ctx.lineTo(-3, p.size);
                ctx.stroke();
                break;

            case "petal":
                ctx.rotate(p.rotation);

                ctx.beginPath();
                ctx.ellipse(
                    0, 0,
                    p.size,
                    p.size / 2,
                    0, 0,
                    Math.PI * 2
                );
                ctx.fill();
                break;

            case "digital":
            case "fragment":
                ctx.rotate(p.rotation);

                ctx.strokeRect(
                    -p.size / 2,
                    -p.size / 2,
                    p.size,
                    p.size
                );
                break;

            default:
                if (settings.type !== "snow") {
                    ctx.shadowBlur = p.size * 4;
                    ctx.shadowColor = particleColor;
                }

                ctx.beginPath();
                ctx.arc(
                    0, 0,
                    p.size,
                    0,
                    Math.PI * 2
                );
                ctx.fill();
        }

        ctx.restore();
    }

    /* =========================================
       MAIN ANIMATION LOOP
       ========================================= */

    function animate(time) {
        const delta = previousTime
            ? Math.min((time - previousTime) / 16.67, 2)
            : 1;

        previousTime = time;

        ctx.clearRect(0, 0, width, height);

        if (settings.type === "digital") {
            drawGrid();
        }

        particles.forEach((p, index) => {
            p.x += p.speedX * delta;
            p.y += p.speedY * delta;
            p.phase += 0.012 * delta;

            if (settings.type !== "rain") {
                p.x += Math.sin(p.phase) * 0.2 * delta;
            }

            p.rotation += 0.004 * delta;

            drawParticle(p);

            if (
                p.y > height + 30 ||
                p.y < -30 ||
                p.x < -30 ||
                p.x > width + 30
            ) {
                particles[index] = createParticle();
            }
        });

        frame = requestAnimationFrame(animate);
    }

    /* =========================================
       PERFORMANCE & ACCESSIBILITY
       ========================================= */

    function stop() {
        if (frame !== null) {
            cancelAnimationFrame(frame);
        }

        frame = null;
        previousTime = 0;

        ctx.clearRect(0, 0, width, height);
    }

    function start() {
        if (
            frame !== null ||
            reducedMotion.matches ||
            document.hidden
        ) return;

        previousTime = 0;

        frame = requestAnimationFrame(animate);
    }

    function refresh() {
        stop();
        resize();
        start();
    }

    window.addEventListener("resize", refresh);

    reducedMotion.addEventListener("change", refresh);

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            stop();
        } else {
            start();
        }
    });

    /* =========================================
       OPTIONAL ARTWORK PARALLAX
       ========================================= */

    window.addEventListener("pointermove", (event) => {
        if (
            mobile.matches ||
            reducedMotion.matches ||
            !finePointer.matches
        ) return;

        const x = (event.clientX / width - 0.5) * 8;
        const y = (event.clientY / height - 0.5) * 8;

        document.documentElement.style.setProperty(
            "--atmosphere-x", `${x}px`
        );

        document.documentElement.style.setProperty(
            "--atmosphere-y", `${y}px`
        );
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
        document.documentElement.style.setProperty(
            "--atmosphere-x", "0px"
        );

        document.documentElement.style.setProperty(
            "--atmosphere-y", "0px"
        );
    });

    resize();
    start();

})();