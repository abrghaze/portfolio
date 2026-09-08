"use strict";

const cvByLanguage = {
    en: "cv/amine_abarghaz_cv_en.pdf",
    fr: "cv/amine_abarghaz_cv_fr.pdf",
    es: "cv/amine_abarghaz_cv_es.pdf"
};

let currentLanguage = "en";
let activeFilter = "all";
let activeProjectId = null;
let lastProjectTrigger = null;

document.addEventListener("DOMContentLoaded", () => {
    setCurrentYear();
    initTheme();
    initLanguage();
    initHeader();
    initMobileNavigation();
    initProjectFilters();
    initProjectDialog();
    initContactForm();
    initActiveNavigation();
    initRevealMotion();
});

function setCurrentYear() {
    document.querySelectorAll("[data-current-year]").forEach((element) => {
        element.textContent = String(new Date().getFullYear());
    });
}

function initTheme() {
    const toggle = document.querySelector("[data-theme-toggle]");
    if (!toggle) return;

    const initialTheme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    applyTheme(initialTheme, false);

    toggle.addEventListener("click", () => {
        const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        applyTheme(nextTheme, true);
    });

    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    preference.addEventListener?.("change", (event) => {
        try {
            if (window.localStorage.getItem("portfolio-theme")) return;
        } catch (_) {
            // Follow the device preference when storage is unavailable.
        }
        applyTheme(event.matches ? "dark" : "light", false);
    });
}

function applyTheme(theme, persist) {
    const normalizedTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = normalizedTheme;
    document.documentElement.style.colorScheme = normalizedTheme;
    syncThemeControl();

    if (!persist) return;
    try {
        window.localStorage.setItem("portfolio-theme", normalizedTheme);
    } catch (_) {
        // The theme still works for the current visit when storage is disabled.
    }
}

function syncThemeControl() {
    const toggle = document.querySelector("[data-theme-toggle]");
    if (!toggle) return;
    const isDark = document.documentElement.dataset.theme === "dark";
    const label = translate(isDark ? "theme_light" : "theme_dark");
    toggle.setAttribute("aria-pressed", String(isDark));
    toggle.setAttribute("aria-label", label);
    toggle.setAttribute("title", label);
    const labelElement = toggle.querySelector("[data-theme-label]");
    if (labelElement) labelElement.textContent = label;
}

function initLanguage() {
    let savedLanguage = "en";
    try {
        const saved = window.localStorage.getItem("portfolio-language");
        if (saved && window.portfolioTranslations?.[saved]) savedLanguage = saved;
    } catch (_) {
        savedLanguage = "en";
    }

    document.querySelectorAll("[data-language]").forEach((button) => {
        button.addEventListener("click", () => applyLanguage(button.dataset.language));
    });

    applyLanguage(savedLanguage);
}

function applyLanguage(language) {
    const translations = window.portfolioTranslations?.[language];
    if (!translations) return;

    currentLanguage = language;
    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const value = translations[element.dataset.i18n];
        if (typeof value === "string") element.textContent = value;
    });

    document.querySelectorAll("[data-i18n-html]").forEach((element) => {
        const value = translations[element.dataset.i18nHtml];
        if (typeof value === "string") element.innerHTML = value;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
        const value = translations[element.dataset.i18nPlaceholder];
        if (typeof value === "string") element.setAttribute("placeholder", value);
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
        const value = translations[element.dataset.i18nAriaLabel];
        if (typeof value === "string") element.setAttribute("aria-label", value);
    });

    document.querySelectorAll("[data-language]").forEach((button) => {
        const active = button.dataset.language === language;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
    });

    const cvPath = cvByLanguage[language] || cvByLanguage.en;
    document.querySelectorAll("[data-cv-link]").forEach((link) => link.setAttribute("href", cvPath));

    syncThemeControl();
    refreshContactFormLanguage();

    renderProjects();
    if (activeProjectId) {
        const project = getProjects().find((entry) => entry.id === activeProjectId);
        const dialog = document.querySelector("#projectDialog");
        if (project && dialog?.open) populateProjectDialog(dialog, project);
    }

    try {
        window.localStorage.setItem("portfolio-language", language);
    } catch (_) {
        // Language switching remains available when storage is disabled.
    }
}

function localize(value) {
    if (typeof value === "string") return value;
    if (!value || typeof value !== "object") return "";
    return value[currentLanguage] || value.en || "";
}

function translate(key) {
    return window.portfolioTranslations?.[currentLanguage]?.[key] || key;
}

function getProjects() {
    return Array.isArray(window.portfolioProjects)
        ? [...window.portfolioProjects].sort((left, right) => left.rank - right.rank)
        : [];
}

function renderProjects() {
    const grid = document.querySelector("#projectGrid");
    if (!grid) return;

    const projects = getProjects();
    grid.replaceChildren();

    projects.forEach((project, index) => {
        const card = createProjectCard(project, index);
        const visible = activeFilter === "all" || project.categories.includes(activeFilter);
        card.hidden = !visible;
        grid.append(card);
    });

    updateProjectCount(projects.filter((project) => activeFilter === "all" || project.categories.includes(activeFilter)).length);
}

function createProjectCard(project, index) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `project-card ${project.featured ? "project-card--featured" : "project-card--compact"}`;
    card.dataset.projectId = project.id;
    card.dataset.category = project.categories.join(" ");
    card.style.setProperty("--project-accent", project.accent);
    card.style.setProperty("--card-delay", `${Math.min(index, 7) * 55}ms`);
    card.setAttribute("aria-label", `${translate("card_open")}: ${project.title}`);

    const top = document.createElement("div");
    top.className = "project-card-top";
    const category = document.createElement("span");
    category.className = "project-category";
    category.textContent = localize(project.category);
    top.append(category);

    const body = document.createElement("div");
    body.className = "project-card-body";
    const text = document.createElement("div");
    text.className = "project-card-copy";
    const status = document.createElement("p");
    status.className = "project-status";
    status.textContent = localize(project.status);
    const title = document.createElement("h3");
    title.textContent = project.title;
    const tagline = document.createElement("p");
    tagline.className = "project-tagline";
    tagline.textContent = localize(project.tagline);
    text.append(status, title, tagline);

    if (project.featured) body.append(text, createProjectVisual(project));
    else body.append(text);

    const flow = document.createElement("div");
    flow.className = "card-flow";
    const flowLabel = document.createElement("small");
    flowLabel.textContent = translate("card_flow");
    const flowNodes = document.createElement("div");
    getCardFlow(project).forEach((step, stepIndex) => {
        const node = document.createElement("span");
        node.textContent = localize(step.title);
        flowNodes.append(node);
        if (stepIndex < 2) {
            const arrow = document.createElement("b");
            arrow.textContent = "→";
            flowNodes.append(arrow);
        }
    });
    flow.append(flowLabel, flowNodes);

    const footer = document.createElement("div");
    footer.className = "project-card-footer";
    const stack = document.createElement("span");
    stack.textContent = project.stack.slice(0, 3).join(" · ");
    const open = document.createElement("strong");
    open.innerHTML = `<span>${escapeHtml(translate("card_open"))}</span><b aria-hidden="true">↗</b>`;
    footer.append(stack, open);

    card.append(top, body, flow, footer);
    return card;
}

function createProjectVisual(project) {
    const visual = document.createElement("div");
    visual.className = `project-visual project-visual--${project.id}`;
    visual.setAttribute("aria-hidden", "true");

    if (project.id === "swipewear") {
        visual.innerHTML = `
            <div class="project-swipe-screen">
                <div><b>SWIPEWEAR</b><span>For you</span></div>
                <img src="assets/swipewear-app-feed-concept.png" alt="" loading="lazy">
                <p><span>Denim layers</span><strong>€42</strong></p>
                <footer><b>×</b><i>↺</i><strong>♥</strong></footer>
            </div>
            <span>SWIPE → LEARN → REFINE</span>`;
        return visual;
    }

    if (project.id === "eventalpha" && project.gallery?.length) {
        const image = document.createElement("img");
        image.src = project.gallery[2].src;
        image.alt = "";
        image.loading = "lazy";
        visual.append(image);
        return visual;
    }

    if (project.id === "car-damage" && project.gallery?.length) {
        visual.innerHTML = `
            <div class="project-car-screen">
                <img src="assets/car-damage-sample.jpg" alt="" loading="lazy">
                <i></i><i></i><b>DENT · 94%</b><span>MODEL PREVIEW</span>
            </div>`;
        return visual;
    }

    if (project.id === "planit") {
        visual.innerHTML = `
            <div class="mini-phone">
                <small>AVAILABLE BALANCE</small>
                <strong>12,480.00</strong>
                <div><span></span><span></span><span></span><span></span><span></span></div>
                <p><b>Offline entry</b><em>Pending sync</em></p>
                <p><b>Transfer</b><em>Confirmed</em></p>
            </div>`;
        return visual;
    }

    if (project.id === "merch-manager") {
        visual.innerHTML = `
            <div class="merch-sheet"><i></i><i></i><span>5000 × 5500</span></div>
            <div class="merch-checks"><span>QUALITY ✓</span><span>RIGHTS ✓</span><span>QUEUE 12</span></div>`;
        return visual;
    }

    if (project.id === "smart-supply-chain") {
        visual.innerHTML = `
            <div class="forecast-chart"><i></i><i></i><i></i><i></i><i></i><i></i><b></b></div>
            <div class="forecast-label"><span>HISTORY</span><span>FORECAST</span></div>`;
        return visual;
    }

    getCardFlow(project).forEach((step, index) => {
        const node = document.createElement("span");
        node.innerHTML = `<small>0${index + 1}</small><b>${escapeHtml(localize(step.title))}</b>`;
        visual.append(node);
    });
    return visual;
}

function getCardFlow(project) {
    const steps = Array.isArray(project.flow) ? project.flow : [];
    if (steps.length <= 3) return steps;
    return [steps[0], steps[Math.floor(steps.length / 2)], steps[steps.length - 1]];
}

function initProjectFilters() {
    const buttons = [...document.querySelectorAll("[data-filter]")];
    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            activeFilter = button.dataset.filter || "all";
            buttons.forEach((entry) => {
                const active = entry === button;
                entry.classList.toggle("active", active);
                entry.setAttribute("aria-pressed", String(active));
            });
            renderProjects();
        });
    });
}

function updateProjectCount(count) {
    const target = document.querySelector("[data-project-count]");
    if (target) target.textContent = String(count).padStart(2, "0");
}

function initProjectDialog() {
    const grid = document.querySelector("#projectGrid");
    const dialog = document.querySelector("#projectDialog");
    if (!grid || !dialog) return;
    let dialogCloseFollowsHistory = false;

    grid.addEventListener("click", (event) => {
        const card = event.target.closest("[data-project-id]");
        if (!card) return;
        const project = getProjects().find((entry) => entry.id === card.dataset.projectId);
        if (!project) return;
        openProjectDialog(dialog, project, card, true);
    });

    dialog.querySelectorAll("[data-dialog-close]").forEach((button) => {
        button.addEventListener("click", () => dialog.close());
    });

    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close();
    });

    const shareButton = dialog.querySelector("[data-dialog-share]");
    shareButton?.addEventListener("click", () => copyProjectLink(shareButton));

    dialog.addEventListener("close", () => {
        const closedProjectId = activeProjectId;
        activeProjectId = null;
        document.body.classList.remove("dialog-open");
        lastProjectTrigger?.focus({ preventScroll: true });

        if (!dialogCloseFollowsHistory && closedProjectId && getProjectIdFromLocation() === closedProjectId) {
            if (window.history.state?.portfolioProject === closedProjectId) {
                window.history.back();
            } else {
                updateProjectLocation(null, "replace");
            }
        }
        dialogCloseFollowsHistory = false;
    });

    window.addEventListener("popstate", () => {
        const project = getProjectFromLocation();
        if (project) {
            const trigger = grid.querySelector(`[data-project-id="${project.id}"]`);
            openProjectDialog(dialog, project, trigger, false);
        } else if (dialog.open) {
            dialogCloseFollowsHistory = true;
            dialog.close();
        }
    });

    const linkedProject = getProjectFromLocation();
    if (linkedProject) {
        const trigger = grid.querySelector(`[data-project-id="${linkedProject.id}"]`);
        openProjectDialog(dialog, linkedProject, trigger, false);
    }
}

function openProjectDialog(dialog, project, trigger, writeHistory) {
    lastProjectTrigger = trigger || lastProjectTrigger;
    activeProjectId = project.id;
    populateProjectDialog(dialog, project);
    document.body.classList.add("dialog-open");
    if (!dialog.open) dialog.showModal();
    if (writeHistory) updateProjectLocation(project.id, "push");
}

function getProjectIdFromLocation() {
    return new URL(window.location.href).searchParams.get("project");
}

function getProjectFromLocation() {
    const projectId = getProjectIdFromLocation();
    return getProjects().find((project) => project.id === projectId) || null;
}

function updateProjectLocation(projectId, mode) {
    const url = new URL(window.location.href);
    if (projectId) {
        url.searchParams.set("project", projectId);
        url.hash = "work";
    } else {
        url.searchParams.delete("project");
    }
    const path = `${url.pathname}${url.search}${url.hash}`;
    const state = projectId ? { portfolioProject: projectId } : {};
    window.history[`${mode}State`](state, "", path);
}

async function copyProjectLink(button) {
    const link = window.location.href;
    const label = button.querySelector("span");

    try {
        if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
        await navigator.clipboard.writeText(link);
        button.classList.add("is-copied");
        if (label) label.textContent = translate("dialog_share_copied");
        window.setTimeout(() => {
            button.classList.remove("is-copied");
            if (label) label.textContent = translate("dialog_share");
        }, 2200);
    } catch (_) {
        window.prompt(translate("dialog_share_prompt"), link);
    }
}

function populateProjectDialog(dialog, project) {
    dialog.style.setProperty("--dialog-accent", project.accent);
    setText(dialog, "[data-dialog-category]", localize(project.category));
    setText(dialog, "[data-dialog-year]", project.year);
    setText(dialog, "[data-dialog-status]", localize(project.status));
    setText(dialog, "[data-dialog-title]", project.title);
    setText(dialog, "[data-dialog-tagline]", localize(project.tagline));
    setText(dialog, "[data-dialog-challenge]", localize(project.challenge));
    setText(dialog, "[data-dialog-solution]", localize(project.solution));
    setText(dialog, "[data-dialog-value]", localize(project.value));
    setText(dialog, "[data-dialog-contribution]", localize(project.contribution));

    const intro = dialog.querySelector("[data-dialog-accent]");
    if (intro) intro.style.setProperty("--dialog-accent", project.accent);

    const repository = dialog.querySelector("[data-dialog-repository]");
    if (repository) {
        repository.href = project.repository;
        const label = project.repositoryLabel ? localize(project.repositoryLabel) : translate("dialog_repository");
        repository.innerHTML = `<span>${escapeHtml(label)}</span> ↗`;
        repository.setAttribute("aria-label", `${label}: ${project.title}`);
    }

    const shareButton = dialog.querySelector("[data-dialog-share]");
    if (shareButton) {
        shareButton.classList.remove("is-copied");
        const label = shareButton.querySelector("span");
        if (label) label.textContent = translate("dialog_share");
        shareButton.setAttribute("aria-label", `${translate("dialog_share")}: ${project.title}`);
    }

    renderProjectFlow(dialog.querySelector("[data-dialog-flow]"), project.flow);
    renderMetrics(dialog.querySelector("[data-dialog-metrics]"), project.metrics);
    renderProjectPreview(dialog.querySelector("[data-dialog-preview]"), project);
    renderGallery(dialog.querySelector("[data-dialog-gallery]"), project.gallery || []);
    renderHighlights(dialog.querySelector("[data-dialog-highlights]"), project.highlights);
    renderStack(dialog.querySelector("[data-dialog-stack]"), project.stack);

    const content = dialog.querySelector(".dialog-content");
    if (content) content.scrollTop = 0;
}

function renderProjectFlow(container, steps) {
    if (!container) return;
    container.replaceChildren();
    steps.forEach((step, index) => {
        const node = document.createElement("article");
        const number = document.createElement("span");
        number.textContent = formatRank(index + 1);
        const title = document.createElement("h4");
        title.textContent = localize(step.title);
        const detail = document.createElement("p");
        detail.textContent = localize(step.detail);
        node.append(number, title, detail);
        container.append(node);
        if (index < steps.length - 1) {
            const arrow = document.createElement("b");
            arrow.className = "flow-arrow";
            arrow.setAttribute("aria-hidden", "true");
            arrow.textContent = "→";
            container.append(arrow);
        }
    });
}

function renderMetrics(container, metrics) {
    if (!container) return;
    container.replaceChildren();
    metrics.forEach((metric) => {
        const item = document.createElement("div");
        const value = document.createElement("strong");
        value.textContent = metric.value;
        const label = document.createElement("span");
        label.textContent = localize(metric.label);
        item.append(value, label);
        container.append(item);
    });
}

function renderProjectPreview(container, project) {
    if (!container) return;
    const markup = getProjectPreviewMarkup(project.id);
    container.replaceChildren();
    container.hidden = !markup;
    if (!markup) return;

    const canvas = document.createElement("div");
    canvas.className = `preview-canvas preview-canvas--${project.id}`;
    canvas.setAttribute("aria-hidden", "true");
    canvas.innerHTML = markup;

    const caption = document.createElement("p");
    caption.className = "preview-caption";
    caption.textContent = translate("preview_note");
    container.append(canvas, caption);
}

function getProjectPreviewMarkup(projectId) {
    const previews = {
        swipewear: `
            <div class="preview-phone swipewear-phone">
                <div class="preview-phone-top"><b>SWIPEWEAR</b><span>For you</span><i>•••</i></div>
                <img src="assets/swipewear-app-feed-concept.png" alt="">
                <div class="swipewear-product"><span>Denim layers</span><b>€42</b><small>Fits your relaxed streetwear profile</small></div>
                <div class="swipewear-actions"><b>×</b><span>↺</span><strong>♥</strong></div>
            </div>
            <div class="preview-side-note"><span>STYLE SIGNAL</span><b>+ denim<br>+ neutral layers</b><small>Profile updates after each swipe</small></div>`,
        "car-damage": `
            <div class="inspection-window">
                <header><b>VEHICLE INSPECTION</b><span>MODEL PREVIEW</span></header>
                <div class="inspection-layout">
                    <div class="car-stage"><img src="assets/car-damage-sample.jpg" alt=""><i class="damage-mask damage-mask--one"></i><i class="damage-mask damage-mask--two"></i><i class="damage-mask damage-mask--three"></i><span class="mask-tag tag-one">DENT</span><span class="mask-tag tag-two">BROKEN LAMP</span></div>
                    <aside><p>DETECTIONS</p><div><span>Dent</span><b>94%</b></div><div><span>Broken lamp</span><b>89%</b></div><div><span>Scratch</span><b>81%</b></div><footer><span>Visible mask area</span><b>12.4%</b></footer></aside>
                </div>
            </div>`,
        eventalpha: `
            <div class="eventalpha-preview"><header><b>EVENTALPHA</b><span>RESEARCH MODE</span></header><div class="event-columns"><section><p>RAW MENTIONS</p><div>SEC filing <small>09:31</small></div><div>Newswire <small>09:32</small></div></section><b class="preview-arrow">→</b><section class="event-canonical"><p>CANONICAL EVENT</p><div><strong>Guidance revision</strong><small>2 sources · v2 · traceable</small></div></section><b class="preview-arrow">→</b><section><p>RISK GATE</p><div class="event-safe"><strong>RESEARCH ONLY</strong><small>Execution blocked</small></div></section></div></div>`,
        planit: `
            <div class="planit-preview"><div class="preview-phone planit-phone"><div class="phone-status"><span>9:41</span><b>● ● ●</b></div><small>AVAILABLE BALANCE</small><strong>12,480.00 <em>MAD</em></strong><div class="balance-line"><i></i><i></i><i></i><i></i><i></i></div><article><b>Offline entry</b><span>Pending sync</span></article><article><b>Transfer</b><span>Confirmed</span></article><footer><span>Home</span><span>Activity</span><span>Wallet</span></footer></div><div class="preview-side-note"><span>OFFLINE-FIRST</span><b>Record locally.<br>Reconcile once.</b><small>Explicit pending and confirmed states</small></div></div>`,
        "merch-manager": `
            <div class="merch-preview"><header><b>MERCH MANAGER</b><span>QUALITY CHECK</span></header><div class="merch-layout"><div class="art-canvas"><i></i><i></i><span>5000 × 5500</span></div><aside><p>READY FOR REVIEW</p><div><b>✓</b><span>Canvas size</span></div><div><b>✓</b><span>Transparent edge</span></div><div><b>✓</b><span>Marketplace rules</span></div><button>Approve asset</button></aside></div></div>`,
        "smart-supply-chain": `
            <div class="supply-preview"><header><b>STOCK PULSE</b><span>SAMPLE DATA</span></header><div class="supply-layout"><section><p>DAILY DEMAND</p><div class="supply-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><b></b></div><small>History <em></em> Forecast</small></section><aside><p>REORDER SIGNAL</p><strong>Review</strong><span>Backtesting required before live use</span></aside></div></div>`,
        "smart-skill-matrix": `
            <div class="skills-preview"><header><b>SKILL MATRIX</b><span>TEAM VIEW</span></header><div class="matrix-layout"><section><p>ROLE EXPECTATIONS</p><div class="matrix-row"><b>Python</b><i></i><i></i><i></i><i></i><em>4/5</em></div><div class="matrix-row"><b>SQL</b><i></i><i></i><i></i><i class="soft"></i><em>3/5</em></div><div class="matrix-row"><b>MLOps</b><i></i><i></i><i class="soft"></i><i class="soft"></i><em>2/5</em></div></section><aside><span>GAP TO CLOSE</span><b>MLOps</b><small>Objective awaiting manager review</small></aside></div></div>`,
        "house-prices": `
            <div class="housing-preview"><header><b>HOUSING PIPELINE</b><span>EXPERIMENT REVIEW</span></header><div class="pipeline-steps"><div><b>01</b><span>Ingest</span></div><i>→</i><div><b>02</b><span>Split</span></div><i>→</i><div><b>03</b><span>Prepare</span></div><i>→</i><div class="pipeline-review"><b>04</b><span>Evaluate</span><small>Review</small></div></div><footer>Metrics are held for split-first evaluation.</footer></div>`,
        "movie-recommender": `
            <div class="movie-preview"><header><b>FILM FINDER</b><span>CONTENT SIMILARITY</span></header><p>Because you selected <strong>Arrival</strong></p><div class="movie-row"><i></i><i></i><i></i><i></i><i></i></div><footer><span>Tags → vectors → cosine similarity</span><b>TOP 5</b></footer></div>`,
        noqta: `
            <div class="noqta-preview"><header><b>NOQTA</b><span>STUDENT PROGRESS</span></header><div class="noqta-layout"><aside><i></i><i></i><i></i><i></i></aside><section><p>TERM SUMMARY</p><div class="noqta-stats"><b>14.8<small>average</small></b><b>96%<small>attendance</small></b></div><article><span>Mathematics</span><i><b></b></i></article><article><span>Science</span><i><b></b></i></article></section></div></div>`,
        shobus: `
            <div class="shobus-preview"><header><b>SHOBUS</b><span>STORE FRONT</span></header><div class="shop-layout"><aside><strong>New arrivals</strong><small>Built on a tailored commerce workflow</small><button>Explore</button></aside><section><i></i><i></i><i></i><i></i></section></div></div>`
    };
    return previews[projectId] || "";
}

function renderGallery(container, gallery) {
    if (!container) return;
    container.replaceChildren();
    container.hidden = gallery.length === 0;

    gallery.forEach((image) => {
        const figure = document.createElement("figure");
        const element = document.createElement("img");
        element.src = image.src;
        element.alt = localize(image.alt);
        element.loading = "lazy";
        figure.append(element);
        if (image.caption) {
            const caption = document.createElement("figcaption");
            caption.textContent = localize(image.caption);
            figure.append(caption);
        }
        container.append(figure);
    });
}

function renderHighlights(container, highlights) {
    if (!container) return;
    container.replaceChildren();
    highlights.forEach((highlight) => {
        const item = document.createElement("li");
        item.textContent = localize(highlight);
        container.append(item);
    });
}

function renderStack(container, stack) {
    if (!container) return;
    container.replaceChildren();
    stack.forEach((technology) => {
        const item = document.createElement("span");
        item.textContent = technology;
        container.append(item);
    });
}

function initContactForm() {
    const form = document.querySelector("[data-contact-form]");
    if (!form) return;

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (form.dataset.state === "sending") return;

        setContactFormState(form, "sending");
        const controller = new AbortController();
        const timeoutId = window.setTimeout(() => controller.abort(), 12000);

        try {
            const response = await window.fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: { Accept: "application/json" },
                signal: controller.signal
            });

            if (!response.ok) throw new Error("Form submission failed");
            form.reset();
            setContactFormState(form, "success");
        } catch (_) {
            setContactFormState(form, "error");
        } finally {
            window.clearTimeout(timeoutId);
        }
    });
}

function setContactFormState(form, state) {
    form.dataset.state = state;
    form.classList.toggle("is-sending", state === "sending");
    form.classList.toggle("is-success", state === "success");
    form.classList.toggle("is-error", state === "error");
    refreshContactFormLanguage();
}

function refreshContactFormLanguage() {
    const form = document.querySelector("[data-contact-form]");
    if (!form) return;

    const state = form.dataset.state || "idle";
    const submit = form.querySelector("button[type='submit']");
    const submitLabel = submit?.querySelector("span");
    const status = form.querySelector("[data-form-status]");

    if (submit) submit.disabled = state === "sending";
    if (submitLabel) submitLabel.textContent = translate(state === "sending" ? "form_sending" : "form_submit");
    if (status) {
        const statusKey = state === "success" ? "form_success" : state === "error" ? "form_error" : state === "sending" ? "form_sending" : "";
        status.textContent = statusKey ? translate(statusKey) : "";
    }
}

function initHeader() {
    const header = document.querySelector("[data-site-header]");
    if (!header) return;
    const update = () => header.classList.toggle("is-scrolled", window.scrollY > 16);
    update();
    window.addEventListener("scroll", update, { passive: true });
}

function initMobileNavigation() {
    const toggle = document.querySelector("[data-menu-toggle]");
    const navigation = document.querySelector("[data-mobile-nav]");
    if (!toggle || !navigation) return;

    const setOpen = (open) => {
        toggle.setAttribute("aria-expanded", String(open));
        navigation.hidden = !open;
        navigation.classList.toggle("is-open", open);
        document.body.classList.toggle("menu-open", open);
    };

    setOpen(false);
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !document.querySelector("#projectDialog")?.open) setOpen(false);
    });
    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) setOpen(false);
    });
}

function initActiveNavigation() {
    if (!("IntersectionObserver" in window)) return;
    const links = [...document.querySelectorAll(".desktop-nav a[href^='#']")];
    const targets = links.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];
        if (!visible) return;
        links.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`));
    }, { rootMargin: "-25% 0px -60% 0px", threshold: [0.05, 0.2, 0.5] });
    targets.forEach((target) => observer.observe(target));
}

function initRevealMotion() {
    const elements = [...document.querySelectorAll(".reveal")];
    if (!elements.length) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
        elements.forEach((element) => element.classList.add("is-visible"));
        return;
    }
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
        });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    elements.forEach((element) => observer.observe(element));
}

function setText(scope, selector, value) {
    const element = scope.querySelector(selector);
    if (element) element.textContent = value;
}

function formatRank(value) {
    return String(value).padStart(2, "0");
}

function escapeHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}
