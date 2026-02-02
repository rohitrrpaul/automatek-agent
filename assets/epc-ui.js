
const sidebarToggle = document.getElementById("sidebarToggle");
const sidebar = document.getElementById("sidebar");
const profileMenu = document.getElementById("profileMenu");
const assistantToggle = document.getElementById("assistantToggle");
const assistantPanel = document.getElementById("assistantPanel");
const assistantClose = document.getElementById("assistantClose");

if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener("click", () => sidebar.classList.toggle("open"));
}

if (profileMenu) {
    profileMenu.addEventListener("click", () => {
        profileMenu.classList.toggle("open");
        const expanded = profileMenu.classList.contains("open");
        profileMenu.querySelector("button").setAttribute("aria-expanded", expanded);
    });

    document.addEventListener("click", (event) => {
        if (!profileMenu.contains(event.target)) {
            profileMenu.classList.remove("open");
            profileMenu.querySelector("button").setAttribute("aria-expanded", "false");
        }
    });
}

if (assistantToggle && assistantPanel) {
    assistantToggle.addEventListener("click", () => {
        assistantPanel.classList.toggle("open");
    });
}

if (assistantClose && assistantPanel) {
    assistantClose.addEventListener("click", () => {
        assistantPanel.classList.remove("open");
    });
}

// Modal handling
const modalOpeners = document.querySelectorAll("[data-modal-open]");
const modalClosers = document.querySelectorAll("[data-modal-close]");

modalOpeners.forEach((btn) => {
    btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-modal-open");
        const modal = document.getElementById(target);
        if (modal) modal.classList.add("open");
    });
});

modalClosers.forEach((btn) => {
    btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-modal-close");
        const modal = document.getElementById(target);
        if (modal) modal.classList.remove("open");
    });
});

document.addEventListener("click", (event) => {
    if (event.target.classList.contains("modal-backdrop")) {
        const modal = event.target.closest(".modal");
        if (modal) modal.classList.remove("open");
    }
});

// Tabs
const tabs = document.querySelectorAll("[data-tabs]");

tabs.forEach((tabSet) => {
    const buttons = tabSet.querySelectorAll("[data-tab-target]");
    const panels = tabSet.querySelectorAll("[data-tab-panel]");

    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const target = btn.getAttribute("data-tab-target");
            buttons.forEach((b) => b.classList.remove("active"));
            panels.forEach((p) => p.classList.remove("active"));
            btn.classList.add("active");
            const panel = tabSet.querySelector(`[data-tab-panel='${target}']`);
            if (panel) panel.classList.add("active");
        });
    });
});

// Filters
const filterBars = document.querySelectorAll("[data-filter-bar]");
filterBars.forEach((bar) => {
    const buttons = bar.querySelectorAll("[data-filter]");
    const targetTable = document.querySelector(bar.getAttribute("data-filter-target"));
    if (!targetTable) return;

    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const filter = btn.getAttribute("data-filter");
            buttons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            targetTable.querySelectorAll("tbody tr").forEach((row) => {
                const status = row.getAttribute("data-status");
                row.style.display = filter === "all" || filter === status ? "" : "none";
            });
        });
    });
});

// Confirmation dialogs
const confirmButtons = document.querySelectorAll("[data-confirm]");
confirmButtons.forEach((btn) => {
    btn.addEventListener("click", (event) => {
        const message = btn.getAttribute("data-confirm") || "Are you sure?";
        if (!confirm(message)) {
            event.preventDefault();
            event.stopPropagation();
        }
    });
});
