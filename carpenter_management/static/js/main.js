document.addEventListener("DOMContentLoaded", () => {
    registerServiceWorker();
    setupPwaInstallPrompt();
    setupTableSearch();
});

function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) {
        return;
    }
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("/sw.js").catch((err) => {
            console.warn("Service Worker registration skipped:", err);
        });
    });
}

function setupPwaInstallPrompt() {
    let deferredPrompt = null;
    const installBtn = document.getElementById("pwaInstallBtn");
    if (!installBtn) {
        return;
    }

    window.addEventListener("beforeinstallprompt", (event) => {
        event.preventDefault();
        deferredPrompt = event;
        installBtn.classList.remove("d-none");
    });

    installBtn.addEventListener("click", async () => {
        if (!deferredPrompt) {
            return;
        }
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
        installBtn.classList.add("d-none");
    });
}

function setupTableSearch() {
    const searchInputs = document.querySelectorAll("[data-table-search]");
    searchInputs.forEach((input) => {
        const targetId = input.getAttribute("data-table-search");
        const table = document.getElementById(targetId);
        if (!table) {
            return;
        }
        input.addEventListener("input", () => {
            const query = input.value.trim().toLowerCase();
            const rows = table.querySelectorAll("tbody tr[data-searchable]");
            rows.forEach((row) => {
                const text = row.textContent.toLowerCase();
                row.classList.toggle("d-none", query !== "" && !text.includes(query));
            });
        });
    });
}
