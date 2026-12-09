import { SITE_CONFIG } from "../data/site.js";

export function renderFooter() {
    const footer = document.getElementById("site-footer");

    if (!footer) return;

    const { email, socials = {} } = SITE_CONFIG;

    footer.classList.add("site-footer");

    footer.innerHTML = `
        <div
            class="paper-divider paper-divider--footer"
            aria-hidden="true"
        ></div>

        <div class="footer__container container">

            <h2 class="footer__title">
                Let's create together!
            </h2>

            <a
                class="footer__email"
                href="mailto:${email}"
            >
                <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    aria-hidden="true"
                >
                    <rect x="3" y="5" width="18" height="14" rx="2"/>
                    <path d="M3 7l9 6 9-6"/>
                </svg>

                ${email}
            </a>

            <div class="footer__socials">

                ${
                    socials.behance
                        ? `
                            <a
                                class="footer__social"
                                href="${socials.behance}"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Behance"
                            >
                                Bē
                            </a>
                        `
                        : ""
                }

                ${
                    socials.linkedin
                        ? `
                            <a
                                class="footer__social"
                                href="${socials.linkedin}"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                            >
                                in
                            </a>
                        `
                        : ""
                }

            </div>

        </div>
    `;
}