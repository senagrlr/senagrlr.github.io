export async function loadSections(root = document) {
    const sections = root.querySelectorAll("[data-section]");

    await Promise.all(
        Array.from(sections, async (section) => {
            const path = section.dataset.section;

            try {
                const response = await fetch(path, {
                    cache: "no-store"
                });

                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }

                const html = await response.text();

                const template = document.createElement("template");
                template.innerHTML = html;

                section.replaceWith(template.content);

            } catch (error) {
                console.error(
                    `Failed to load section: ${path}`,
                    error
                );

                section.textContent =
                    "This section could not be loaded.";
            }
        })
    );
}