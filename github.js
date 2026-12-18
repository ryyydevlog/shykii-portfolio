/* ========================================
   LIVE GITHUB STATUS
======================================== */

(() => {

    const username = "ryyydevlog";

    const apiURL = "https://api.github.com/users/";

    const refreshInterval = 5 * 60 * 1000;


    /* ========================================
       HTML ELEMENTS
    ======================================== */

    const connection = document.getElementById(
        "github-connection"
    );

    const repos = document.getElementById(
        "github-repos"
    );

    const followers = document.getElementById(
        "github-followers"
    );

    const following = document.getElementById(
        "github-following"
    );

    const latest = document.getElementById(
        "github-latest"
    );

    const language = document.getElementById(
        "github-language"
    );

    const repository = document.getElementById(
        "github-repository"
    );

    const updated = document.getElementById(
        "github-updated"
    );

    if (!connection) return;

    let loading = false;
    let hasData = false;


    /* ========================================
       FETCH GITHUB DATA
    ======================================== */

    async function loadGitHubStatus() {

        if (loading) return;

        loading = true;

        connection.textContent = "SYNCING";
        connection.className = "github-connection";


        try {

            const [userResponse, repoResponse] =
                await Promise.all([

                    fetch(
                        `${apiURL}${username}`,
                        { signal: AbortSignal.timeout(10000) }
                    ),

                    fetch(
                        `${apiURL}${username}/repos?` +
                        `sort=pushed&direction=desc&per_page=1`,
                        { signal: AbortSignal.timeout(10000) }
                    )

                ]);


            /* Check API Responses */

            if (!userResponse.ok || !repoResponse.ok) {

                throw new Error(
                    "GitHub API unavailable"
                );

            }


            const userData = await userResponse.json();

            const repoData = await repoResponse.json();


            /* Update Profile Statistics */

            repos.textContent = userData.public_repos;

            followers.textContent = userData.followers;

            following.textContent = userData.following;


            /* Update Latest Repository */

            if (repoData.length > 0) {

                const recentRepo = repoData[0];

                latest.textContent = recentRepo.name;

                repository.href = recentRepo.html_url;

                const repoLanguage =
                    recentRepo.language || "Unspecified";

                const pushDate = new Date(
                    recentRepo.pushed_at
                ).toLocaleDateString();

                language.textContent =
                    `${repoLanguage} · Last push: ${pushDate}`;

            } else {

                latest.textContent = "No public repositories";

                language.textContent = "Visit GitHub profile";

            }


            /* Update Connection Status */

            connection.textContent = "SYNCED";

            connection.classList.add("connected");

            hasData = true;


            /* Last Synchronization Time */

            const currentTime = new Date();

            updated.textContent =
                "Last synced: " +
                currentTime.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit"
                });


        } catch (error) {

            console.error("GitHub Status:", error);

            connection.textContent =
                hasData ? "OUTDATED" : "UNAVAILABLE";

            connection.classList.add("disconnected");

            if (!hasData) {

                latest.textContent = "Unable to load data";

                language.textContent = "Visit GitHub directly";

                updated.textContent = "Synchronization failed";

            }

        } finally {

            loading = false;

        }

    }


    /* ========================================
       INITIAL LOAD
    ======================================== */

    loadGitHubStatus();


    /* ========================================
       AUTOMATIC REFRESH
    ======================================== */

    setInterval(() => {

        if (!document.hidden) {

            loadGitHubStatus();

        }

    }, refreshInterval);

})();