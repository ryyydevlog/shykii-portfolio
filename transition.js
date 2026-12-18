let isNavigating = false;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

// Entrance animation

document.body.classList.add("page-enter");

// Reset animation when using browser back/forward

window.addEventListener("pageshow", () => {

    isNavigating = false;

    document.body.classList.remove("page-leaving");

});

// Transition function

function navigateWithTransition(url) {

    if (isNavigating) return;

    if (reducedMotion.matches) {
        window.location.href = url;
        return;
    }

    isNavigating = true;

    document.body.classList.remove("page-enter");
    document.body.classList.add("page-leaving");

    setTimeout(() => {
        window.location.href = url;
    }, 350);

}

// Apply transitions to internal navigation links

document.querySelectorAll("a[href]").forEach(link => {

    link.addEventListener("click", event => {

        const url = new URL(link.href, window.location.href);

        if (
            event.defaultPrevented ||
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey ||
            link.target === "_blank" ||
            link.hasAttribute("download") ||
            url.origin !== window.location.origin ||
            !["http:", "https:", "file:"].includes(url.protocol) ||
            url.pathname === window.location.pathname
        ) {
            return;
        }

        event.preventDefault();

        navigateWithTransition(url.href);

    });

});