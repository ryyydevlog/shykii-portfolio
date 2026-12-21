/* ==================================================
   SHYKII — GITHUB DEVELOPMENT DASHBOARD
   ================================================== */

(() => {

    "use strict";

    const username = "ryyydevlog";

    const api = `https://api.github.com/users/${username}`;

    const elements = {

        repositories: document.getElementById("github-repos"),
        followers: document.getElementById("github-followers"),
        following: document.getElementById("github-following"),

        status: document.getElementById("github-sync-status"),

        latestRepo: document.getElementById("github-latest-repo"),

        description: document.getElementById(
            "github-repo-description"
        ),

        time: document.getElementById("github-repo-time")

    };


    // Only run on the projects page.

    if (!elements.status) return;


    /* =========================================
       FETCH GITHUB DATA
       ========================================= */

    async function fetchGitHub(url) {

        const response = await fetch(url);

        if (!response.ok) {

            throw new Error(
                `GitHub API error: ${response.status}`
            );

        }

        return response.json();

    }


    /* =========================================
       CONNECTION STATUS
       ========================================= */

    function updateStatus(message, online = false) {

        elements.status.textContent = message;

        elements.status.classList.toggle(
            "online",
            online
        );

    }


    /* =========================================
       PROFILE STATISTICS
       ========================================= */

    async function loadProfile() {

        const profile = await fetchGitHub(api);

        elements.repositories.textContent =
            profile.public_repos;

        elements.followers.textContent =
            profile.followers;

        elements.following.textContent =
            profile.following;

    }


    /* =========================================
       LATEST REPOSITORY
       ========================================= */

    async function loadLatestRepository() {

        const repositories = await fetchGitHub(

            `${api}/repos?sort=updated&direction=desc&per_page=1`

        );

        if (!Array.isArray(repositories) || !repositories.length) {

            elements.latestRepo.textContent =
                "No public repositories";

            elements.description.textContent =
                "No repository information available.";

            return;

        }

        const repository = repositories[0];

        elements.latestRepo.textContent =
            repository.name;

        elements.latestRepo.href =
            repository.html_url;

        elements.description.textContent =
            repository.description ||
            "Public development repository.";

        const updated = new Date(
            repository.updated_at
        );

        elements.time.textContent =

            `Updated ${updated.toLocaleDateString("en-GB", {

                day: "numeric",
                month: "long",
                year: "numeric"

            })}`;

    }


    /* =========================================
       INITIALIZE DASHBOARD
       ========================================= */

    async function initializeDashboard() {

        updateStatus("Connecting...");

        const results = await Promise.allSettled([

            loadProfile(),
            loadLatestRepository()

        ]);

        const profileLoaded =
            results[0].status === "fulfilled";

        const repositoryLoaded =
            results[1].status === "fulfilled";


        if (profileLoaded && repositoryLoaded) {

            updateStatus("Live data", true);

        } else if (profileLoaded || repositoryLoaded) {

            updateStatus("Partially available");

        } else {

            updateStatus("Unavailable");

        }


        if (!repositoryLoaded) {

            elements.latestRepo.textContent =
                "View GitHub profile";

            elements.description.textContent =
                "Repository data is temporarily unavailable.";

        }

    }

    initializeDashboard();

})();