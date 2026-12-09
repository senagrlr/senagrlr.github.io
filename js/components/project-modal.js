import { PROJECTS } from "../data/projects.js";

export function initializeProjectModal() {
    const project = PROJECTS.find(
        (item) => item.id === "tombi"
    );

    if (!project) return;

    const modal = document.createElement("dialog");

    modal.className = "project-modal";

    modal.setAttribute(
        "aria-labelledby",
        "project-modal-title"
    );

    modal.innerHTML = `
        <div class="project-modal__content">

            <button
                class="project-modal__close"
                type="button"
                aria-label="Close dialog"
            >
                &times;
            </button>

            <h2
                id="project-modal-title"
                class="project-modal__title"
            >
                ${project.title}
            </h2>

            <p class="project-modal__description">
                Discover the app or explore its design.
            </p>

            <div class="project-modal__actions">

                ${
                    project.links.googlePlay
                        ? `
                            <a
                                class="project-modal__button"
                                href="${project.links.googlePlay}"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                View on Google Play
                            </a>
                        `
                        : `
                            <button
                                class="project-modal__button"
                                type="button"
                                disabled
                            >
                                Coming Soon on Google Play
                            </button>
                        `
                }

                <a
                    class="project-modal__button
                           project-modal__button--outline"
                    href="${project.links.figma}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    View Design in Figma
                </a>

            </div>

        </div>
    `;

    document.body.appendChild(modal);

    const closeButton = modal.querySelector(
        ".project-modal__close"
    );

    document.addEventListener("click", (event) => {
        const trigger = event.target.closest(
            '[data-project-modal="tombi"]'
        );

        if (!trigger) return;

        event.preventDefault();

        if (!modal.open) {
            modal.showModal();
        }
    });

    closeButton.addEventListener("click", () => {
        modal.close();
    });

    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.close();
        }
    });

    modal.addEventListener("close", () => {
        document.body.classList.remove("modal-open");
    });

    const observer = new MutationObserver(() => {
        document.body.classList.toggle(
            "modal-open",
            modal.open
        );
    });

    observer.observe(modal, {
        attributes: true,
        attributeFilter: ["open"]
    });
}