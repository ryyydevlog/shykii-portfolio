/* ========================================
   SHYKII 冬 — DEVELOPER SKILL TREE
======================================== */

(() => {

    /* ========================================
       01. INITIALIZATION
    ======================================== */

    const tree = document.getElementById("skill-tree");

    if (!tree) return;

    if (tree.dataset.initialized) return;

    tree.dataset.initialized = "true";


    /* ========================================
       02. CORE SKILL
    ======================================== */

    const coreSkill = {

        id: "developer",

        name: "Developer",

        icon: "fa-code",

        status: "Foundation",

        description:
            "My journey as a developer begins with " +
            "curiosity, creativity and continuous learning."

    };


    /* ========================================
       03. SKILL BRANCHES
    ======================================== */

    const branches = [

        /* Web Development */

        {
            name: "Web Development",

            skills: [

                {
                    id: "html",
                    name: "HTML",
                    icon: "fa-brands fa-html5",
                    status: "Practicing",

                    description:
                        "Building structured, accessible " +
                        "and organized web pages."
                },

                {
                    id: "css",
                    name: "CSS",
                    icon: "fa-brands fa-css3-alt",
                    status: "Practicing",

                    description:
                        "Creating responsive layouts, " +
                        "animations and visual experiences."
                },

                {
                    id: "javascript",
                    name: "JavaScript",
                    icon: "fa-brands fa-js",
                    status: "Learning",

                    description:
                        "Developing interactive websites " +
                        "using DOM manipulation, events " +
                        "and asynchronous programming."
                }

            ]

        },


        /* Programming */

        {
            name: "Programming",

            skills: [

                {
                    id: "java",
                    name: "Java",
                    icon: "fa-brands fa-java",
                    status: "Learning",

                    description:
                        "Exploring object-oriented programming, " +
                        "arrays, methods and application development."
                },

                {
                    id: "algorithms",
                    name: "Algorithms",
                    icon: "fa-solid fa-diagram-project",
                    status: "Learning",

                    description:
                        "Improving logical thinking, algorithm " +
                        "design and problem-solving techniques."
                },

                {
                    id: "sql",
                    name: "SQL",
                    icon: "fa-solid fa-database",
                    status: "Planned",

                    description:
                        "A future learning path focused on " +
                        "database management and data queries."
                }

            ]

        },


        /* Development Tools */

        {
            name: "Development Tools",

            skills: [

                {
                    id: "git",
                    name: "Git",
                    icon: "fa-brands fa-git-alt",
                    status: "Practicing",

                    description:
                        "Managing source code, tracking changes " +
                        "and maintaining project versions."
                },

                {
                    id: "github",
                    name: "GitHub",
                    icon: "fa-brands fa-github",
                    status: "Practicing",

                    description:
                        "Managing repositories, publishing projects " +
                        "and maintaining my portfolio."
                },

                {
                    id: "api",
                    name: "REST APIs",
                    icon: "fa-solid fa-network-wired",
                    status: "Learning",

                    description:
                        "Connecting websites to external services " +
                        "and retrieving dynamic information."
                }

            ]

        }

    ];


    /* ========================================
       04. CREATE SKILL NODE
    ======================================== */

    function createSkill(skill) {

        const iconClass = skill.icon.startsWith("fa-")
            && !skill.icon.includes(" ")
            ? `fa-solid ${skill.icon}`
            : skill.icon;

        return `

            <button
                class="tree-node ${skill.status.toLowerCase()}"
                data-skill="${skill.id}"
                type="button"
                aria-pressed="false"
            >

                <i class="${iconClass}"
                   aria-hidden="true"></i>

                <strong>${skill.name}</strong>

                <small>${skill.status}</small>

            </button>

        `;

    }


    /* ========================================
       05. GENERATE SKILL TREE
    ======================================== */

    tree.innerHTML = `

        <div class="tree-root">

            ${createSkill(coreSkill)}

        </div>

        <div class="tree-root-connector"></div>

        <div class="tree-branches">

            ${branches.map(branch => `

                <div class="tree-branch">

                    <h3>${branch.name}</h3>

                    <div class="tree-nodes">

                        ${branch.skills.map(createSkill).join("")}

                    </div>

                </div>

            `).join("")}

        </div>

    `;


    /* ========================================
       06. SKILL DETAILS
    ======================================== */

    const detailName =
        document.getElementById("tree-detail-name");

    const detailIcon =
        document.getElementById("tree-detail-icon");

    const detailStatus =
        document.getElementById("tree-detail-status");

    const detailDescription =
        document.getElementById("tree-detail-description");


    /* Combine all available skills */

    const allSkills = [

        coreSkill,

        ...branches.flatMap(branch => branch.skills)

    ];


    /* ========================================
       07. SELECT SKILL
    ======================================== */

    function selectSkill(skillId) {

        const skill = allSkills.find(
            item => item.id === skillId
        );

        if (!skill) return;


        /* Update details */

        detailName.textContent = skill.name;

        detailStatus.textContent =
            skill.status.toUpperCase();

        detailStatus.className =
            `tree-status ${skill.status.toLowerCase()}`;

        detailDescription.textContent =
            skill.description;

        detailIcon.className =
            skill.icon.includes(" ")
                ? skill.icon
                : `fa-solid ${skill.icon}`;


        /* Update selected node */

        tree.querySelectorAll(".tree-node").forEach(node => {

            const selected =
                node.dataset.skill === skillId;

            node.classList.toggle("selected", selected);

            node.setAttribute("aria-pressed", selected);

        });

    }


    /* ========================================
       08. CLICK EVENTS
    ======================================== */

    tree.addEventListener("click", event => {

        const node = event.target.closest(".tree-node");

        if (!node) return;

        selectSkill(node.dataset.skill);

    });


    /* ========================================
       09. DEFAULT SELECTION
    ======================================== */

    selectSkill("developer");

})();