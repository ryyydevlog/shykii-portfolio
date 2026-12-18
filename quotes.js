/* ========================================
   ANIME QUOTE ROTATION
======================================== */

(() => {

    const quotes = [

        "Even the coldest winter cannot stop the arrival of spring.",

        "Every new world begins with a single step.",

        "Who we become matters more than the worlds we conquer.",

        "Not every journey needs a destination.",

        "Even in a world of uncertainty, keep moving forward.",

        "Somewhere beyond the winter, a new story awaits.",

        "A small step forward is still progress.",

        "Every ending leaves room for another beginning."

    ];

    const quoteElement = document.getElementById("rotating-quote");
    const nextButton = document.getElementById("quote-next");
    const prevButton = document.getElementById("quote-prev");
    const pauseButton = document.getElementById("quote-pause");

    if (!quoteElement || !nextButton ||
        !prevButton || !pauseButton) return;

    let currentIndex = 0;

    let paused = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* Display selected quote */

    function showQuote(index) {

        currentIndex =
            (index + quotes.length) % quotes.length;

        quoteElement.textContent = quotes[currentIndex];

        if (!window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches) {

            quoteElement.animate([

                {
                    opacity: 0,
                    transform: "translateY(8px)"
                },

                {
                    opacity: 1,
                    transform: "translateY(0)"
                }

            ], {

                duration: 600,
                easing: "ease-out"

            });

        }

    }


    /* Next quote */

    nextButton.addEventListener("click", () => {

        showQuote(currentIndex + 1);

    });


    /* Previous quote */

    prevButton.addEventListener("click", () => {

        showQuote(currentIndex - 1);

    });


    /* Pause automatic rotation */

    function updatePauseButton() {

        pauseButton.textContent =
            paused ? "Resume" : "Pause";

    }

    pauseButton.addEventListener("click", () => {

        paused = !paused;

        updatePauseButton();

    });


    /* Automatic rotation */

    setInterval(() => {

        if (!paused && !document.hidden) {

            showQuote(currentIndex + 1);

        }

    }, 8000);


    /* Initialize */

    updatePauseButton();

})();