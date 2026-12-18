const socialLinks = {

    discord: "https://discord.gg/rCJmyzjG",
    instagram: "https://www.instagram.com/rye.archieve?bqrl=bnl5MHkyZnlpamNq",
    github: "https://github.com/ryyydevlog",
    spotify: "https://open.spotify.com/user/31a6ru76vca6krbgjbxn54crdm7a?si=ce46fe60f087451f",
    tiktok: "https://www.tiktok.com/@cevv008?_r=1&_t=ZS-9CKBY0oQ7En"

};

document.querySelectorAll(".social-card").forEach(card => {

    const platform = card.dataset.platform;
    const url = socialLinks[platform];

    if (url) {

        card.href = url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";

    }

});