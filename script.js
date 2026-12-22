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
    let saved;
    try { saved = localStorage.getItem("portfolio-language"); } catch (_) {}
    const preferred = (navigator.languages || [navigator.language]).map(code => code.split("-")[0].toLowerCase());
    const requested = new URL(location.href).searchParams.get('lang');
    const menu = document.querySelector('#locale');
    menu.addEventListener('change', () => {
        applyLanguage(menu.value);
        const url = new URL(location.href);
        url.searchParams.set("lang", menu.value);
        history.replaceState(history.state, "", url);
    });
    applyLanguage([requested, saved, ...preferred, "en"].find(code => ["en", "fr", "es"].includes(code)));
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

    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
        const value = translations[element.dataset.i18nPlaceholder];
        if (typeof value === "string") element.setAttribute("placeholder", value);
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
        const value = translations[element.dataset.i18nAriaLabel];
        if (typeof value === "string") element.setAttribute("aria-label", value);
    });

    document.querySelector("#locale").value = language;
    document.querySelector("#lang-label").textContent = language.toUpperCase();
    document.title = "Amine Abarghaz — " + translations.brand_role;
    window.mountSmartDI(document.querySelector("#smart-di-demo"), language);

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


const featured = ["swipewear","eventalpha","smart-supply-chain","car-damage"];
let expanded = false;

function arrow(name) {
    return '<svg class="ico" aria-hidden="true"><use href="#i-'+name+'"></use></svg>';
}
function renderProjects() {
    const grid = document.querySelector("#projectGrid");
    const all = getProjects();
    const shown = activeFilter === "all" ? all : all.filter(p => p.categories.includes(activeFilter));
    const cards = featured.map(id => shown.find(p => p.id === id)).filter(Boolean);
    const other = shown.filter(p => !featured.includes(p.id));
    const showOthers = expanded || activeFilter !== "all";
    const linkIcon = '<span class="open-arrow">'+arrow("out")+'</span>';
    const cardsHTML = cards.map(project => {
        const cover = window.makeCover(project.id, currentLanguage);
        return '<article class="project-card">'+
            '<div class="project-cover" aria-hidden="true">'+cover+'</div>'+
            '<div class="card-info"><span class="card-category">'+escapeHtml(localize(project.category))+'</span>'+
            '<h3><button type="button" data-project-id="'+project.id+'" aria-haspopup="dialog">'+escapeHtml(project.title)+linkIcon+'</button></h3>'+
            '<p>'+escapeHtml(translate(project.id+"_short"))+'</p>'+
            '<div class="tags">'+project.stack.slice(0,4).map(t=>'<span>'+escapeHtml(t)+'</span>').join("")+'</div></div></article>';
    }).join("");
    const rows = other.map(project => '<button class="more-project" type="button" data-project-id="'+project.id+'" aria-haspopup="dialog">'+
        '<span class="year">'+project.year+'</span><strong>'+escapeHtml(project.title)+'</strong><span>'+escapeHtml(localize(project.category))+'</span>'+linkIcon+'</button>').join("");
    grid.innerHTML = '<div class="case-grid">'+cardsHTML+'</div>'+
        (showOthers && other.length ? '<div class="other-projects" id="otherProjects">'+rows+'</div>' : '')+
        (activeFilter==="all" && other.length ? '<button class="show-all" aria-expanded="'+expanded+'">'+
             (expanded?translate("less"):translate("all_items")+' ('+shown.length+')') + arrow("chev")+'</button>':'');
    grid.querySelector(".show-all")?.addEventListener("click", () => {
        expanded = !expanded;
        renderProjects();
        const target = grid.querySelector(expanded ? ".more-project" : ".show-all");
        target.focus({preventScroll:true});
        target.scrollIntoView({block:"center"});
    });
}

function initProjectFilters() {
    const buttons = [...document.querySelectorAll("[data-filter]")];
    buttons.forEach(button => button.addEventListener("click", () => {
        if (activeFilter === button.dataset.filter) return;
        activeFilter = button.dataset.filter;
        expanded = false;
        buttons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
        renderProjects();
    }));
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
        const previous = lastProjectTrigger?.isConnected ? lastProjectTrigger : grid.querySelector(".show-all");
        previous?.focus({ preventScroll: true });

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
    dialog.scrollTop = 0;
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
    const current = new URL(window.location.href);
    current.searchParams.set("lang", currentLanguage);
    const link = current.href;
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
    const preview = dialog.querySelector("[data-dialog-preview]");
    const art = window.makeCover(project.id, currentLanguage);
    preview.hidden = !art;
    preview.innerHTML = art ? '<div class="project-cover" aria-hidden="true">'+art+'</div><p>'+escapeHtml(translate('preview_note'))+'</p>' : '';
    mountExample(preview, project.id, currentLanguage);
    renderGallery(dialog.querySelector("[data-dialog-gallery]"), project.gallery || []);
    renderHighlights(dialog.querySelector("[data-dialog-highlights]"), project.highlights);
    renderStack(dialog.querySelector("[data-dialog-stack]"), project.stack);

    const content = dialog.querySelector(".dialog-content");
    if (content) content.scrollTop = 0;
}


function renderProjectFlow(container, steps) {
    const symbols = [
      "M4 5a8 3 0 1 0 16 0 8 3 0 1 0-16 0v14a8 3 0 0 0 16 0V5M4 12a8 3 0 0 0 16 0",
      "M3 5h18M3 12h18M3 19h18M8 3v4M16 10v4M10 17v4",
      "M5 5h14v14H5z M9 9h6v6H9zM9 2v3m6-3v3m7 4h-3m3 6h-3M2 9h3m-3 6h3m4 4v3m6-3v3",
      "M12 2 3 6v6c0 5 5 8 9 10 4-2 9-5 9-10V6ZM8 12l3 3 5-6",
      "M3 3h18v14H3zM12 17v4m-6 0h12M7 13l3-3 3 1 4-4"
    ];
    container.innerHTML='<div class="flow-track">'+steps.map((step,n) =>
      '<button type="button" class="flow-node" aria-controls="flow-detail"><span class="node-icon"><svg viewBox="0 0 24 24" class="ico" aria-hidden="true"><path d="'+symbols[n]+'"/></svg></span>'+
      '<span>'+escapeHtml(localize(step.title))+'</span></button>').join("")+'</div>'+
      '<div class="flow-detail" id="flow-detail"><div aria-live="polite"><b></b><p></p></div><button type="button"></button></div>';
    const next = container.querySelector(".flow-detail button");
    const nodes = [...container.querySelectorAll(".flow-node")];
    let current=0;
    const renderStep = n => {
        current=(n+steps.length)%steps.length;
        nodes.forEach((button, i) => {
            button.setAttribute("aria-pressed", String(i===current));
            button.classList.toggle("past", i<current);
        });
        setText(container,".flow-detail b",formatRank(current+1)+"  /  "+formatRank(steps.length)+"   "+localize(steps[current].title));
        setText(container,".flow-detail p",localize(steps[current].detail));
        next.innerHTML=escapeHtml(translate(current===steps.length-1?"first_step":"next_step"))+arrow("right");
    };
    next.onclick=()=>renderStep(current+1);
    nodes.forEach((node,i)=>{
        node.onclick=()=>renderStep(i);
        node.onkeydown=e=>{
            if (!["ArrowLeft","ArrowRight"].includes(e.key))return;
            e.preventDefault();
            renderStep(i+(e.key==="ArrowRight"?1:-1));
            nodes[current].focus();
        };
    });
    renderStep(0);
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
        const full = document.createElement("a");
        full.href = image.src;
        full.target = "_blank";
        full.rel = "noopener";
        full.append(element);
        figure.append(full);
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
    document.addEventListener("click", e => {if(!e.target.closest(".site-header"))setOpen(false)});
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !document.querySelector("#projectDialog")?.open) setOpen(false);
    });
    window.addEventListener("resize", () => {
        if (window.innerWidth > 980) setOpen(false);
    });
}


function initActiveNavigation() {
    const links = [...document.querySelectorAll(".desktop-nav a")];
    const sections = links.map(a => document.querySelector(a.hash));
    const update = () => {
        let id = sections.findLastIndex(el=>el.getBoundingClientRect().top<=window.innerHeight*.35);
        if (window.scrollY+window.innerHeight >= document.documentElement.scrollHeight-10) id=links.length-1;
        links.forEach((link,i)=>link.classList.toggle("active",i===id));
    };
    window.addEventListener("scroll",update,{passive:true});
    update();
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
    }, { rootMargin: "0px 0px 60px 0px", threshold: 0 });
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
