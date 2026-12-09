import { SITE_CONFIG } from "../data/site.js";

export function renderNavbar() {
    const header = document.getElementById("site-header");

    if (!header) return;

    const { name, email, routes, assets } = SITE_CONFIG;

    const isAboutPage =
        window.location.pathname === routes.about;

    const workLink = window.location.pathname === routes.home
        ? "#work"
        : routes.work;

    header.classList.add("site-header");

    header.innerHTML = `
        <div class="navbar container">

            <a
                class="navbar__logo"
                href="${routes.home}"
                aria-label="${name} - Home"
            >
                <img
                    src="${assets.logo}"
                    alt="${name}"
                    width="160"
                >
            </a>

            <nav
                class="navbar__navigation"
                aria-label="Main navigation"
            >
                <a
                    class="navbar__link"
                    href="${workLink}"
                >
                    Work
                </a>

                <a
                    class="navbar__link"
                    href="${routes.about}"
                    ${isAboutPage ? 'aria-current="page"' : ""}
                >
                    About
                </a>

                <a
                    class="navbar__contact"
                    href="mailto:${email}"
                >
                    Contact
                    <span aria-hidden="true">✦</span>
                </a>
            </nav>

        </div>
    `;
}