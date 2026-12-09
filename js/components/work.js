import { PROJECTS } from "../data/projects.js";

function createProjectAction(project) {
    const buttonText = project.buttonText || "Explore the Case Study";

    if (project.action === "modal") {
        return `
            <button
                class="project__link"
                type="button"
                data-project-modal="${project.id}"
                aria-haspopup="dialog"
                aria-label="${buttonText} — ${project.title}"
            >
                ${buttonText}
                <span aria-hidden="true">›</span>
            </button>
        `;
    }

    return `
        <a
            class="project__link"
            href="${project.link}"
            aria-label="${buttonText} — ${project.title}"
        >
            ${buttonText}
            <span aria-hidden="true">›</span>
        </a>
    `;
}

function createProject(project, index) {
    return `
        <article
            id="${project.id}"
            class="
                project
                project--${project.theme}
                ${project.reversed ? "project--reversed" : ""}
            "
        >

            ${
                index > 0
                    ? `
                        <div
                            class="paper-divider paper-divider--project"
                            aria-hidden="true"
                        ></div>
                    `
                    : ""
            }

            <div class="project__container container">

                <div class="project__visual">

                    <img
                        class="project__image"
                        src="${project.image}"
                        alt="${project.imageAlt}"
                        loading="lazy"
                        decoding="async"
                    >

                </div>

                <div class="project__content">

                    <span class="project__category">
                        ${project.category}
                    </span>

                    <h2 class="project__title">
                        ${project.title}
                    </h2>

                    <p class="project__description">
                        ${project.description}
                    </p>

                    ${createProjectAction(project)}

                </div>

            </div>

        </article>
    `;
}

export function renderWork() {
    const work = document.getElementById("work");

    if (!work) return;

    work.classList.add("work");
    work.setAttribute("aria-label", "Selected projects");

    work.innerHTML = PROJECTS
        .map(createProject)
        .join("");
}