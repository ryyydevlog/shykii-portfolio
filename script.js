const button = document.getElementById("start");
const label = document.getElementById("start-label");
const status = document.getElementById("status");

if (button) {

    button.addEventListener("click", () => {

        button.disabled = true;

        label.textContent = "Connecting...";

        status.innerHTML = "<span></span> CONNECTING";

        setTimeout(() => {

            label.textContent = "Connected";

            status.innerHTML = "<span></span> CONNECTED";

            setTimeout(() => {

                // Start fade-out animation

                document.body.classList.remove("page-enter");
                document.body.classList.add("page-leaving");

                // Redirect to About page

                setTimeout(() => {

                    window.location.href = "./about.html";

                }, 350);

            }, 500);

        }, 1000);

    });

}