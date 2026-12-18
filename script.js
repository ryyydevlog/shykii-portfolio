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
                navigateWithTransition("about.html");
            }, 500);

        }, 1000);

    });
}