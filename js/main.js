import { renderNavbar } from "./components/navbar.js";
import { renderWork } from "./components/work.js";
import { renderFooter } from "./components/footer.js";
import { initializeProjectModal } from "./components/project-modal.js";

function initializeApp() {
    renderNavbar();
    renderWork();
    renderFooter();

    initializeProjectModal();
}

initializeApp();