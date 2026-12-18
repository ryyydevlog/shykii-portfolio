/* ========================================
   INTERACTIVE PORTRAIT
======================================== */

(() => {

    const composition = document.querySelector(".composition");

    const portrait = document.querySelector(".portrait img");

    if (!composition || !portrait) return;


    /* Device preferences */

    const desktopPointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* Movement strength */

    const movement = 12;


    /* Follow mouse position */

    composition.addEventListener("pointermove", event => {

        if (
            !desktopPointer.matches ||
            reducedMotion.matches ||
            event.pointerType === "touch"
        ) return;

        const bounds = composition.getBoundingClientRect();

        const mouseX = event.clientX - bounds.left;

        const mouseY = event.clientY - bounds.top;


        /* Calculate relative position */

        const x = (mouseX / bounds.width - 0.5) * 2;

        const y = (mouseY / bounds.height - 0.5) * 2;


        /* Apply movement */

        portrait.style.setProperty(
            "--portrait-x",
            `${x * movement}px`
        );

        portrait.style.setProperty(
            "--portrait-y",
            `${y * movement}px`
        );

    });


    /* Reset portrait position */

    function resetPortrait() {

        portrait.style.setProperty("--portrait-x", "0px");

        portrait.style.setProperty("--portrait-y", "0px");

    }

    composition.addEventListener(
        "pointerleave",
        resetPortrait
    );

    window.addEventListener(
        "blur",
        resetPortrait
    );

})();