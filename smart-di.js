/* Local, illustrative Smart DI walkthrough. No uploads, model calls or client data. */
(() => {
    "use strict";

    const copy = {
        en: {
            demo: "Fictional example", workflow: "Smart DI workflow",
            play: "Play walkthrough", pause: "Pause walkthrough", replay: "Replay walkthrough",
            previous: "Previous step", next: "Next step",
            steps: [
                ["Specification", "Start with a billing rule",
                    "I built Smart DI to turn functional specifications into draft test plans. This example follows one invoice rule from a client document through to review."],
                ["Retrieval", "Find the relevant clause",
                    "I split the documents into searchable passages. Retrieval gives the agents the clause that defines both the threshold and the required field."],
                ["AI agents", "Draft the test cases",
                    "I used LangGraph to coordinate agents running local models with Ollama. The draft checks the exact threshold, an amount just below it and a valid order number."],
                ["Review", "Check the expected result",
                    "I built a React interface with a FastAPI backend so reviewers could check the draft against its source. Toggle the order number to try the example."]
            ],
            clause: "Purchase orders", source: "Specification", input: "Client file", query: "Retrieved passages",
            rule: "Invoices of <strong>€1,000 or more</strong> must include a <strong>purchase order number</strong>.",
            nearby: ["Billing address", "Payment terms"], field: "Order no.", total: "Total",
            result: "Expected result", pass: "Accept", fail: "Reject", number: "Include order no. PO-204",
            amount: "€1,000.00", below: "€999.99", invoice: "Invoice"
        },
        fr: {
            demo: "Exemple fictif", workflow: "Fonctionnement de Smart DI",
            play: "Lire la démonstration", pause: "Mettre en pause", replay: "Revoir la démonstration",
            previous: "Étape précédente", next: "Étape suivante",
            steps: [
                ["Document", "Partir d’une règle de facturation",
                    "J’ai conçu Smart DI pour générer des cahiers de recette à partir des spécifications fonctionnelles. Suivons une règle, du document client au contrôle des tests."],
                ["Recherche", "Retrouver la clause pertinente",
                    "J’ai découpé les documents en passages consultables. La recherche fournit aux agents la clause qui précise le seuil et le champ obligatoire."],
                ["Agents IA", "Générer les scénarios de test",
                    "J’ai orchestré les agents avec LangGraph et exécuté les modèles en local avec Ollama. Les tests couvrent le seuil exact, un montant juste inférieur et un numéro de commande valide."],
                ["Validation", "Vérifier le résultat attendu",
                    "J’ai développé une interface React reliée à FastAPI pour comparer les tests aux règles d’origine. Ajoutez ou retirez le numéro de commande pour tester cet exemple."]
            ],
            clause: "Bons de commande", source: "Spécifications", input: "DSF", query: "Passages retrouvés",
            rule: "Toute facture de <strong>1 000 € ou plus</strong> doit indiquer un <strong>numéro de bon de commande</strong>.",
            nearby: ["Adresse de facturation", "Délais de paiement"], field: "N° de commande", total: "Total",
            result: "Résultat attendu", pass: "Accepter", fail: "Rejeter", number: "Inclure le n° PO-204",
            amount: "1 000,00 €", below: "999,99 €", invoice: "Facture"
        },
        es: {
            demo: "Ejemplo ficticio", workflow: "Flujo de Smart DI",
            play: "Iniciar demostración", pause: "Pausar demostración", replay: "Repetir demostración",
            previous: "Paso anterior", next: "Paso siguiente",
            steps: [
                ["Documento", "Partir de una regla de facturación",
                    "Desarrollé Smart DI para crear borradores de planes de pruebas a partir de especificaciones funcionales. Sigamos una regla desde el documento del cliente hasta la revisión."],
                ["Búsqueda", "Recuperar la cláusula relevante",
                    "Dividí los documentos en fragmentos para facilitar la búsqueda. Los agentes reciben la cláusula que especifica el umbral y el campo obligatorio."],
                ["Agentes IA", "Generar los casos de prueba",
                    "Coordiné los agentes con LangGraph y ejecuté modelos locales con Ollama. Las pruebas cubren el umbral exacto, un importe justo por debajo y un número de pedido válido."],
                ["Revisión", "Comprobar el resultado esperado",
                    "Creé una interfaz en React con una API en FastAPI para revisar las pruebas frente a la regla original. Añade o quita el número de pedido para probar el ejemplo."]
            ],
            clause: "Órdenes de compra", source: "Especificaciones", input: "Archivo del cliente", query: "Fragmentos recuperados",
            rule: "Las facturas de <strong>1.000 € o más</strong> deben incluir un <strong>número de pedido</strong>.",
            nearby: ["Dirección de facturación", "Plazos de pago"], field: "N.º de pedido", total: "Total",
            result: "Resultado esperado", pass: "Aceptar", fail: "Rechazar", number: "Incluir el pedido PO-204",
            amount: "1.000,00 €", below: "999,99 €", invoice: "Factura"
        }
    };

    const icons = {
        spec: '<path d="M6 2.5h8L19.5 8v11.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2Z M13.5 3v5.5H19 M8 12.5h7.5 M8 16h5"/>',
        search: '<path d="m3 6.5 8.5-4 8.5 4-8.5 4z M3 11l6 2.9 M3 15.5l6 3 M18.6 18.4l3.1 3.1"/><circle cx="15.6" cy="15.4" r="4.1"/>',
        agents: '<path d="M12 6v3 M9.5 13.5 5.8 17 M14.5 13.5l3.7 3.5 M6.5 19h11 M10.1 4.8 4.3 17 M13.9 4.8 19.7 17"/><circle cx="12" cy="4" r="2"/><circle cx="4.5" cy="19" r="2"/><circle cx="19.5" cy="19" r="2"/><circle cx="12" cy="12" r="3"/>',
        review: '<circle cx="9" cy="7" r="4"/><path d="M2 20v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 3 1 M14 18l2.5 2.5L22 14"/>',
        play: '<path d="m7 4 12 8-12 8z" fill="currentColor"/>',
        pause: '<path d="M8 5v14 M16 5v14" stroke-width="3.2"/>',
        previous: '<path d="m15 6-6 6 6 6"/>', next: '<path d="m9 6 6 6-6 6"/>',
        replay: '<path d="M4 5v6h6 M4 11a8 8 0 1 1 2 7"/>'
    };
    const icon = id => '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.6">' + icons[id] + '</svg>';
    const count = i => String(i + 1).padStart(2, "0");
    const nodes = ["spec", "search", "agents", "review"];

    // The paths fan out at each processing stage and converge at the next one.
    function connector(i) {
        const bus = "M0 30H180";
        const paths = [bus, ...[9, 51].map(y => "M0 30H28C45 30 43 " + y + " 60 " + y + "H120C137 " + y + " 135 30 152 30H180")];
        return '<svg class="sd-wire" viewBox="0 0 180 60" preserveAspectRatio="none" aria-hidden="true">' +
            paths.map((d, n) => '<path class="sd-trace sd-lane-' + n + '" d="' + d + '"/><path class="sd-flash sd-lane-' + n + '" pathLength="100" d="' + d + '" style="animation-delay:-' + (i * 0.7 + n * 0.42) + 's"/>').join("") + '</svg>';
    }

    function samples(t) {
        const verdict = valid => '<span class="sd-verdict ' + (valid ? 'sd-good' : 'sd-bad') + '">' + (valid ? t.pass : t.fail) + '</span>';
        const row = (total, number, valid) => '<tr><td>' + total + '</td><td>' + number + '</td><td>' + verdict(valid) + '</td></tr>';
        return [
            '<div class="sd-document"><div class="sd-caption">' + icon("spec") + t.source + ' &nbsp; / &nbsp; § 4.2</div><p>' + t.rule + '</p></div>',
            '<div class="sd-retrieval"><div class="sd-caption">' + t.query + '</div>' +
                [t.nearby[0], t.clause, t.nearby[1]].map((text, i) => '<div class="sd-hit"><span>§ 4.' + (i + 1) + '</span>' + text + (i === 1 ? icon("search") : '') + '</div>').join('') + '</div>',
            '<table class="sd-cases"><thead><tr><th>' + t.total + '</th><th>' + t.field + '</th><th>' + t.result + '</th></tr></thead><tbody>' +
                row(t.below, "—", true) + row(t.amount, "—", false) + row(t.amount, "PO-204", true) + '</tbody></table>',
            '<div class="sd-review"><div class="sd-pair"><span class="sd-caption">' + t.invoice + ' &nbsp; / &nbsp; 01</span><strong>' + t.amount + '</strong></div>' +
                '<button class="sd-switch" type="button" role="switch" aria-checked="false">' + t.number + '<span aria-hidden="true"></span></button>' +
                '<div class="sd-pair" role="status"><span>' + t.result + '</span><span class="sd-output">' + verdict(false) + '</span></div></div>'
        ];
    }

    const instances = new WeakMap();
    let uid = 0;

    window.mountSmartDI = (el, lang) => {
        if (!el) return;
        const previous = instances.get(el);
        const state = previous?.snapshot();
        previous?.destroy();
        const t = Object.prototype.hasOwnProperty.call(copy, lang) ? copy[lang] : copy.en;
        const tools = [t.input, "RAG", "LangGraph + Ollama", "React + FastAPI"];
        const id = "sd-" + (++uid) + "-";
        const panels = samples(t);
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const controls = ["previous", "pause", "next"];
        let current = state?.current ?? 0;
        let playing = state?.playing ?? !motion.matches;
        let hasOrder = state?.hasOrder ?? false;
        let inView = !("IntersectionObserver" in window);
        let timer;

        el.innerHTML = '<div class="sd-root">' +
            '<div class="sd-bar"><div class="sd-meta"><b>Smart DI</b><span>' + t.demo + '</span></div>' +
            '<div class="sd-controls"><span class="sd-count" aria-hidden="true"></span>' +
            controls.map(action => '<button type="button" class="sd-control sd-' + action + '" aria-label="' + t[action] + '" title="' + t[action] + '">' + icon(action) + '</button>').join('') +
            '</div></div>' +
            '<div class="sd-track" role="tablist" aria-label="' + t.workflow + '">' +
            t.steps.map(([label], i) => '<button type="button" class="sd-step" id="' + id + 'tab' + i + '" role="tab" aria-controls="' + id + 'panel' + i + '">' +
                (i < 3 ? connector(i) : '') + '<span class="sd-tile">' + icon(nodes[i]) + '</span>' +
                '<span class="sd-name">' + label + '</span><span class="sd-tool">' + tools[i] + '</span></button>').join('') +
            '</div>' +
            '<div class="sd-details">' + t.steps.map(([, title, description], i) =>
                '<div class="sd-panel" id="' + id + 'panel' + i + '" role="tabpanel" tabindex="0" aria-labelledby="' + id + 'tab' + i + '">' +
                    '<div class="sd-summary"><h3>' + title + '</h3><p>' + description + '</p></div><div class="sd-example">' + panels[i] + '</div></div>').join('') +
            '</div></div>';

        const root = el.firstElementChild;
        const tabs = [...root.querySelectorAll(".sd-step")];
        const details = [...root.querySelectorAll(".sd-panel")];
        const play = root.querySelector(".sd-pause");
        const toggle = root.querySelector(".sd-switch");
        const output = root.querySelector(".sd-output");
        const events = new AbortController();
        const options = { signal: events.signal };

        function refreshOrder() {
            toggle.setAttribute("aria-checked", String(hasOrder));
            const result = output.firstElementChild;
            result.className = "sd-verdict " + (hasOrder ? "sd-good" : "sd-bad");
            result.textContent = hasOrder ? t.pass : t.fail;
        }

        function schedule() {
            clearTimeout(timer);
            const active = playing && inView && !document.hidden;
            root.classList.toggle("sd-running", active);
            if (active) timer = setTimeout(() => select(current + 1, true), 7200);
        }

        function select(i, autoplay = false) {
            current = (i + tabs.length) % tabs.length;
            playing = autoplay && current < tabs.length - 1;
            root.querySelector(".sd-count").textContent = count(current) + " / 04";
            const action = playing ? "pause" : current === tabs.length - 1 ? "replay" : "play";
            play.setAttribute("aria-label", t[action]);
            play.title = t[action];
            play.innerHTML = icon(action);
            tabs.forEach((tab, index) => {
                tab.setAttribute("aria-selected", String(index === current));
                tab.classList.toggle("sd-done", index < current);
                tab.tabIndex = index === current ? 0 : -1;
                details[index].classList.toggle("sd-show", index === current);
                details[index].setAttribute("aria-hidden", String(index !== current));
            });
            schedule();
        }

        tabs.forEach((tab, i) => {
            tab.addEventListener("click", () => select(i), options);
            tab.addEventListener("keydown", event => {
                const keys = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
                if (!(event.key in keys)) return;
                event.preventDefault();
                select(keys[event.key]);
                tabs[current].focus();
            }, options);
        });
        root.querySelector(".sd-previous").addEventListener("click", () => select(current - 1), options);
        root.querySelector(".sd-next").addEventListener("click", () => select(current + 1), options);
        play.addEventListener("click", () => select(current === tabs.length - 1 ? 0 : current, !playing), options);
        toggle.addEventListener("click", () => { hasOrder = !hasOrder; refreshOrder(); }, options);
        root.addEventListener("focusin", event => {
            if (playing && event.target.closest(".sd-track, .sd-details")) select(current);
        }, options);
        motion.addEventListener("change", () => { if (motion.matches) select(current); }, options);
        document.addEventListener("visibilitychange", schedule, options);
        const observer = inView ? null : new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting && entry.intersectionRatio >= 0.2;
            schedule();
        }, { threshold: 0.2 });
        observer?.observe(root);
        select(current, playing);
        refreshOrder();

        const destroy = () => {
            clearTimeout(timer);
            events.abort();
            observer?.disconnect();
            instances.delete(el);
        };
        instances.set(el, { snapshot: () => ({ current, playing, hasOrder }), destroy });
        return destroy;
    };
})();
