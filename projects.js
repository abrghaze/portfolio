"use strict";

const tri = (en, fr, es) => ({ en, fr, es });

window.portfolioProjects = [
    {
        id: "swipewear",
        rank: 1,
        title: "SwipeWear",
        year: "2026",
        featured: true,
        categories: ["ai", "product"],
        category: tri("AI recommendation product", "Produit de recommandation IA", "Producto de recomendación IA"),
        status: tri("Collaborative product · working implementation", "Produit collaboratif · implémentation fonctionnelle", "Producto colaborativo · implementación funcional"),
        accent: "#5b5cf0",
        repository: "https://github.com/hamza-bouda/SwipeWear",
        repositoryLabel: tri("Collaborative repository", "Dépôt collaboratif", "Repositorio colaborativo"),
        tagline: tri(
            "A second-hand fashion app that learns a shopper’s taste from swipes, then explains and improves every recommendation.",
            "Une app de mode seconde main qui apprend les goûts grâce aux swipes, puis explique et améliore chaque recommandation.",
            "Una app de moda de segunda mano que aprende el gusto con cada swipe y explica cada recomendación."
        ),
        challenge: tri(
            "Marketplace search is good at matching keywords, but poor at understanding personal visual taste, price limits, and the difference between “not my style” and “too expensive.”",
            "La recherche marketplace comprend les mots-clés, mais rarement le goût visuel, le budget ou la différence entre « pas mon style » et « trop cher ».",
            "La búsqueda de marketplace entiende palabras, pero no el gusto visual, el presupuesto ni la diferencia entre «no es mi estilo» y «es muy caro»."
        ),
        solution: tri(
            "SwipeWear converts catalogue images into fashion embeddings, combines them with explicit constraints and swipe history, retrieves similar products, then re-ranks them for relevance, variety, and discovery.",
            "SwipeWear transforme les images du catalogue en embeddings, les combine aux contraintes et à l’historique de swipe, puis reclasse les produits selon pertinence, diversité et découverte.",
            "SwipeWear convierte las imágenes en embeddings, los combina con restricciones e historial de swipes y reordena los productos por relevancia, variedad y descubrimiento."
        ),
        value: tri(
            "Mobile discovery, explainable ranking, vector search, feedback learning, alerts and automated tests work together in one recommendation product.",
            "Découverte mobile, classement explicable, recherche vectorielle, apprentissage par feedback, alertes et tests automatisés fonctionnent dans un même produit.",
            "Descubrimiento móvil, ranking explicable, búsqueda vectorial, aprendizaje por feedback, alertas y pruebas automatizadas funcionan en un mismo producto."
        ),
        contribution: tri(
            "AI and backend architecture within a collaborative team project, with contracts-first modules for embeddings, retrieval, ranking, preference updates, evaluation, and API orchestration.",
            "Architecture IA et backend dans un projet d’équipe, avec des modules contracts-first pour embeddings, retrieval, ranking, préférences, évaluation et orchestration API.",
            "Arquitectura de IA y backend en un proyecto colaborativo, con módulos contracts-first para embeddings, recuperación, ranking, preferencias, evaluación y API."
        ),
        flow: [
            { title: tri("Taste signals", "Signaux de goût", "Señales de gusto"), detail: tri("Onboarding images, sizes, budget and every swipe", "Images d’onboarding, tailles, budget et chaque swipe", "Imágenes iniciales, tallas, presupuesto y cada swipe") },
            { title: tri("Living profile", "Profil vivant", "Perfil vivo"), detail: tri("An event log rebuilds editable preferences instead of hiding them", "Un journal d’événements reconstruit des préférences modifiables", "Un registro de eventos reconstruye preferencias editables") },
            { title: tri("Visual retrieval", "Recherche visuelle", "Búsqueda visual"), detail: tri("FashionSigLIP vectors search the catalogue through pgvector HNSW", "Les vecteurs FashionSigLIP interrogent le catalogue via pgvector HNSW", "Vectores FashionSigLIP consultan el catálogo con pgvector HNSW") },
            { title: tri("Diverse ranking", "Classement diversifié", "Ranking diverso"), detail: tri("Hard filters, transparent scoring, diversity and controlled exploration", "Filtres stricts, score transparent, diversité et exploration contrôlée", "Filtros estrictos, puntuación transparente, diversidad y exploración controlada") },
            { title: tri("Useful experience", "Expérience utile", "Experiencia útil"), detail: tri("Swipe feed, explanations, price ladder, saves and deal alerts", "Feed, explications, échelle de prix, favoris et alertes", "Feed, explicaciones, escala de precios, guardados y alertas") }
        ],
        highlights: [
            tri("The profile changes predictably after a like, style rejection, or price rejection.", "Le profil évolue différemment selon un like, un rejet de style ou un prix trop élevé.", "El perfil cambia de forma distinta según un like, un rechazo de estilo o un precio alto."),
            tri("Every model output is versioned and has a fallback, keeping the feed usable when an AI component fails.", "Chaque sortie modèle est versionnée et possède un fallback pour garder le feed utilisable.", "Cada salida del modelo está versionada y tiene un fallback para mantener útil el feed."),
            tri("The mobile app includes onboarding, feed, algorithm controls, alerts, saves and product details.", "L’app mobile couvre onboarding, feed, contrôle de l’algorithme, alertes, favoris et fiches produit.", "La app móvil incluye onboarding, feed, controles del algoritmo, alertas, guardados y detalles.")
        ],
        metrics: [
            { value: "768D", label: tri("fashion embeddings", "embeddings mode", "embeddings de moda") },
            { value: "88", label: tri("tracked test files", "fichiers de test suivis", "archivos de prueba") },
            { value: "15", label: tri("mobile screens", "écrans mobiles", "pantallas móviles") }
        ],
        stack: ["Python", "FastAPI", "FashionSigLIP", "pgvector", "PostgreSQL", "React Native", "Expo"],
        gallery: [
            { src: "assets/swipewear-streetwear.jpg", alt: tri("Streetwear reference used by SwipeWear", "Référence streetwear utilisée par SwipeWear", "Referencia streetwear usada por SwipeWear") },
            { src: "assets/swipewear-vintage.jpg", alt: tri("Vintage fashion reference used by SwipeWear", "Référence vintage utilisée par SwipeWear", "Referencia vintage usada por SwipeWear") },
            { src: "assets/swipewear-minimalist.jpg", alt: tri("Minimalist fashion reference used by SwipeWear", "Référence minimaliste utilisée par SwipeWear", "Referencia minimalista usada por SwipeWear") },
            { src: "assets/swipewear-techwear.jpg", alt: tri("Techwear reference used by SwipeWear", "Référence techwear utilisée par SwipeWear", "Referencia techwear usada por SwipeWear") }
        ]
    },
    {
        id: "eventalpha",
        rank: 3,
        title: "EventAlpha",
        year: "2026",
        featured: true,
        categories: ["ai", "data"],
        category: tri("Event intelligence", "Intelligence événementielle", "Inteligencia de eventos"),
        status: tri("Research foundation · no live trading", "Fondation de recherche · sans trading réel", "Base de investigación · sin trading en vivo"),
        accent: "#0f8a72",
        repository: "https://github.com/abrghaze/EventAlpha",
        tagline: tri(
            "A research platform that turns noisy public events and market observations into traceable signals—without letting AI bypass risk rules.",
            "Une plateforme de recherche qui transforme événements publics et données marché en signaux traçables, sans laisser l’IA contourner le risque.",
            "Una plataforma que convierte eventos públicos y datos de mercado en señales trazables sin permitir que la IA evite las reglas de riesgo."
        ),
        challenge: tri(
            "Financial events arrive from different sources, at different times, with duplicates and later corrections. A credible research signal must preserve what was known at each moment.",
            "Les événements financiers arrivent de sources différentes, avec doublons et corrections. Un signal crédible doit préserver ce qui était connu à chaque instant.",
            "Los eventos financieros llegan de distintas fuentes, con duplicados y correcciones. Una señal creíble debe conservar lo conocido en cada momento."
        ),
        solution: tri(
            "Provider adapters retain raw evidence, cluster duplicate mentions into versioned canonical events, combine them with point-in-time market data, and pass candidates through deterministic signal and risk rules.",
            "Des adaptateurs conservent les preuves brutes, regroupent les doublons en événements versionnés, ajoutent le contexte marché point-in-time puis appliquent signal et risque déterministes.",
            "Adaptadores conservan la evidencia, agrupan duplicados en eventos versionados, añaden contexto de mercado temporal y aplican reglas deterministas de señal y riesgo."
        ),
        value: tri(
            "Lineage, replay, idempotency, corrections and provider portability keep the research history traceable while safety gates separate analysis from live trading.",
            "Lineage, replay, idempotence, corrections et portabilité rendent l’historique de recherche traçable, avec des garde-fous séparant l’analyse du trading réel.",
            "Linaje, replay, idempotencia, correcciones y portabilidad mantienen el historial trazable, con controles que separan el análisis del trading real."
        ),
        contribution: tri(
            "Designed and implemented the platform foundations: replay market spine, event ingestion, persistence, APIs, workers, dashboard routes, tests, migrations and safety gates.",
            "Conception et implémentation des fondations : replay marché, ingestion, persistance, API, workers, routes dashboard, tests, migrations et garde-fous.",
            "Diseño e implementación de las bases: replay de mercado, ingesta, persistencia, API, workers, dashboard, pruebas, migraciones y seguridad."
        ),
        flow: [
            { title: tri("Official sources", "Sources officielles", "Fuentes oficiales"), detail: tri("RSS, SEC filings, FRED observations and replay market data", "RSS, dépôts SEC, observations FRED et marché rejoué", "RSS, informes SEC, datos FRED y mercado reproducido") },
            { title: tri("Evidence envelope", "Enveloppe de preuve", "Sobre de evidencia"), detail: tri("Keep provider time, licence, raw content and source identity", "Conserver temps fournisseur, licence, contenu brut et identité source", "Conservar tiempo, licencia, contenido bruto e identidad de fuente") },
            { title: tri("Canonical event", "Événement canonique", "Evento canónico"), detail: tri("Deduplicate mentions while preserving every version and correction", "Dédupliquer tout en conservant versions et corrections", "Eliminar duplicados conservando versiones y correcciones") },
            { title: tri("Signal + risk", "Signal + risque", "Señal + riesgo"), detail: tri("Combine event context with market observations; risk can reduce or block", "Combiner contexte et marché ; le risque peut réduire ou bloquer", "Combinar evento y mercado; el riesgo puede reducir o bloquear") },
            { title: tri("Research view", "Vue recherche", "Vista de investigación"), detail: tri("Replayable APIs and dashboard make every conclusion inspectable", "API et dashboard rejouables rendent chaque conclusion vérifiable", "API y dashboard reproducibles hacen cada conclusión verificable") }
        ],
        highlights: [
            tri("Raw items, canonical events, mentions and corrections remain linked for audit.", "Éléments bruts, événements, mentions et corrections restent liés pour l’audit.", "Elementos brutos, eventos, menciones y correcciones permanecen vinculados."),
            tri("Point-in-time reads prevent future corrections from leaking into historical research.", "Les lectures point-in-time empêchent les corrections futures de contaminer l’historique.", "Las lecturas temporales evitan que correcciones futuras contaminen el pasado."),
            tri("Live trading is deliberately rejected; the current path is research, replay and paper-safe work.", "Le trading réel est volontairement bloqué ; le périmètre actuel reste recherche et replay.", "El trading real se bloque deliberadamente; el alcance actual es investigación y replay.")
        ],
        metrics: [
            { value: "61", label: tri("passing Python tests", "tests Python validés", "pruebas Python aprobadas") },
            { value: "03", label: tri("official source adapters", "adaptateurs de sources", "adaptadores de fuentes") },
            { value: "P0–2", label: tri("completed foundations", "fondations terminées", "bases completadas") }
        ],
        stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Next.js", "Docker", "GitHub Actions"],
        gallery: [
            { src: "assets/eventalpha-system-context.png", alt: tri("EventAlpha system context diagram", "Diagramme de contexte EventAlpha", "Diagrama de contexto de EventAlpha"), caption: tri("Repository system context", "Contexte système du dépôt", "Contexto del sistema") },
            { src: "assets/eventalpha-logical-architecture.png", alt: tri("EventAlpha logical architecture", "Architecture logique EventAlpha", "Arquitectura lógica de EventAlpha"), caption: tri("Repository logical architecture", "Architecture logique du dépôt", "Arquitectura lógica") },
            { src: "assets/eventalpha-pipeline.png", alt: tri("EventAlpha event-to-signal pipeline", "Pipeline événement-vers-signal EventAlpha", "Pipeline de evento a señal"), caption: tri("Repository event-to-signal pipeline", "Pipeline événement-vers-signal du dépôt", "Pipeline de evento a señal") }
        ]
    },
    {
        id: "planit",
        rank: 4,
        title: "PlanIT",
        year: "2026",
        featured: false,
        categories: ["data", "product"],
        category: tri("Offline-first fintech", "Fintech offline-first", "Fintech offline-first"),
        status: tri("Source tag v0.9.0 · release gates remain", "Tag source v0.9.0 · validation de release à finir", "Etiqueta fuente v0.9.0 · faltan validaciones de lanzamiento"),
        accent: "#e86b3d",
        repository: "https://github.com/abrghaze/PlanIT",
        tagline: tri(
            "A personal-finance mobile app designed so money stays exact, auditable, and safe even when the phone is offline.",
            "Une app de finances personnelles où l’argent reste exact, auditable et sûr, même hors connexion.",
            "Una app de finanzas personales donde el dinero sigue siendo exacto, auditable y seguro incluso sin conexión."
        ),
        challenge: tri(
            "Financial apps cannot duplicate a transfer after a retry, silently change posted history, or show an offline action as permanently completed before the server confirms it.",
            "Une app financière ne peut ni dupliquer un transfert, ni modifier silencieusement l’historique, ni présenter une action hors ligne comme définitive trop tôt.",
            "Una app financiera no puede duplicar transferencias, cambiar el historial ni mostrar una acción offline como definitiva antes de confirmarla."
        ),
        solution: tri(
            "PlanIT uses an exact ledger, local Drift cache, ordered outbox, stable operation IDs, server idempotency, domain rules, and PostgreSQL audit events to reconcile offline actions safely.",
            "PlanIT utilise un ledger exact, un cache Drift, une outbox ordonnée, des IDs stables, l’idempotence serveur, des règles métier et un audit PostgreSQL.",
            "PlanIT usa un libro exacto, caché Drift, outbox ordenada, IDs estables, idempotencia, reglas de dominio y auditoría PostgreSQL."
        ),
        value: tri(
            "The source demonstrates exact-money rules, offline synchronization, retries and audit history; it is not presented as a released financial product.",
            "Le code démontre des règles monétaires exactes, la synchronisation offline, les reprises et l’audit ; il n’est pas présenté comme un produit financier publié.",
            "El código demuestra reglas monetarias exactas, sincronización offline, reintentos e historial de auditoría; no se presenta como un producto financiero lanzado."
        ),
        contribution: tri(
            "Built the Flutter and FastAPI system around explicit domain boundaries, with offline synchronization and backend rules treated as core product behavior—not afterthoughts.",
            "Construction du système Flutter/FastAPI autour de frontières métier explicites, avec synchronisation offline et règles backend au cœur du produit.",
            "Construcción del sistema Flutter/FastAPI con límites de dominio explícitos, sincronización offline y reglas backend como parte central."
        ),
        flow: [
            { title: tri("Record locally", "Saisir localement", "Registrar localmente"), detail: tri("The action appears immediately in the Flutter app", "L’action apparaît immédiatement dans l’app Flutter", "La acción aparece inmediatamente en Flutter") },
            { title: tri("Queue safely", "Mettre en file", "Encolar de forma segura"), detail: tri("Drift stores the transaction and an ordered outbox entry atomically", "Drift stocke transaction et outbox dans la même opération", "Drift guarda transacción y outbox de forma atómica") },
            { title: tri("Commit once", "Valider une fois", "Confirmar una vez"), detail: tri("FastAPI verifies ownership, rules and the idempotency key", "FastAPI vérifie propriétaire, règles et clé d’idempotence", "FastAPI verifica propiedad, reglas e idempotencia") },
            { title: tri("Protect the ledger", "Protéger le ledger", "Proteger el libro"), detail: tri("PostgreSQL commits money movement, audit and response together", "PostgreSQL valide mouvement, audit et réponse ensemble", "PostgreSQL confirma movimiento, auditoría y respuesta juntos") },
            { title: tri("Reconcile visibly", "Réconcilier clairement", "Reconciliar claramente"), detail: tri("The app replaces provisional state or exposes a conflict for review", "L’app remplace l’état provisoire ou affiche un conflit à revoir", "La app reemplaza el estado provisional o muestra un conflicto") }
        ],
        highlights: [
            tri("Transfers, repayments, refunds and shared expenses commit atomically.", "Transferts, remboursements et dépenses partagées sont validés atomiquement.", "Transferencias, pagos, reembolsos y gastos compartidos se confirman atómicamente."),
            tri("Pending offline operations are visible and never alter confirmed balances early.", "Les opérations offline restent visibles sans modifier prématurément le solde confirmé.", "Las operaciones offline son visibles y no alteran antes el saldo confirmado."),
            tri("Deployment, signing and release checks remain before any public financial-product claim.", "Le déploiement, la signature et les contrôles de release restent à réaliser avant toute promesse de produit financier public.", "Aún faltan despliegue, firma y validaciones de lanzamiento antes de afirmar que es un producto financiero público.")
        ],
        metrics: [
            { value: "0.9", label: tri("current source tag", "tag source actuel", "etiqueta fuente actual") },
            { value: "39", label: tri("tracked test files", "fichiers de test", "archivos de prueba") },
            { value: "08", label: tri("completed milestones", "jalons terminés", "hitos completados") }
        ],
        stack: ["Flutter", "Riverpod", "Drift", "FastAPI", "PostgreSQL", "SQLAlchemy", "Docker"]
    },
    {
        id: "car-damage",
        rank: 2,
        title: "Car Damage Detection",
        year: "2025",
        featured: true,
        categories: ["ai", "product"],
        category: tri("Computer vision", "Vision par ordinateur", "Visión por computador"),
        status: tri("Working ML prototype", "Prototype ML fonctionnel", "Prototipo ML funcional"),
        accent: "#2477e8",
        repository: "https://github.com/abrghaze/car-damage-detection",
        tagline: tri(
            "A web application that finds damaged areas on a vehicle image, outlines them pixel by pixel, and turns detections into an inspection report.",
            "Une application web qui détecte les zones endommagées, les segmente au pixel et produit un rapport d’inspection.",
            "Una aplicación web que detecta zonas dañadas, las segmenta píxel a píxel y genera un informe de inspección."
        ),
        challenge: tri(
            "A simple damage/no-damage label is not enough for inspection. Users need the damage type, location, visible area, confidence and an understandable visual result.",
            "Un simple verdict ne suffit pas : il faut le type, la zone, la surface visible, la confiance et un résultat visuel compréhensible.",
            "Una etiqueta daño/no daño no basta: hacen falta tipo, zona, área visible, confianza y un resultado visual claro."
        ),
        solution: tri(
            "A trained YOLOv8 segmentation model detects six damage classes. FastAPI calculates mask area and packages annotated images; React provides upload, comparison and report views.",
            "Un modèle YOLOv8 segmentation détecte six classes. FastAPI calcule la surface des masques et React affiche upload, comparaison et rapport.",
            "Un modelo YOLOv8 de segmentación detecta seis clases. FastAPI calcula áreas y React muestra carga, comparación e informe."
        ),
        value: tri(
            "The complete flow connects data conversion, augmentation, experiment comparison and champion-model selection to API inference and a clear inspection interface.",
            "Il relie entraînement et produit : conversion des données, augmentation, comparaison d’expériences, sélection du meilleur modèle, API et interface.",
            "Conecta entrenamiento y producto: conversión de datos, augmentación, comparación de experimentos, selección del modelo, API e interfaz."
        ),
        contribution: tri(
            "Developed the training and deployment scripts, YOLO inference API, visible-mask area reporting and React result experience.",
            "Développement des scripts d’entraînement/déploiement, de l’API YOLO, du calcul de surface visible et de l’interface React.",
            "Desarrollo de scripts de entrenamiento, API YOLO, cálculo de área visible e interfaz React."
        ),
        flow: [
            { title: tri("Upload", "Importer", "Subir"), detail: tri("A user drops one or several vehicle photos", "L’utilisateur dépose une ou plusieurs photos", "El usuario carga una o varias fotos") },
            { title: tri("Segment", "Segmenter", "Segmentar"), detail: tri("YOLOv8 identifies damage classes and pixel masks", "YOLOv8 identifie classes et masques pixel", "YOLOv8 identifica clases y máscaras") },
            { title: tri("Measure", "Mesurer", "Medir"), detail: tri("The API calculates confidence, boxes and visible mask area", "L’API calcule confiance, boîtes et surface visible", "La API calcula confianza, cajas y área visible") },
            { title: tri("Visualize", "Visualiser", "Visualizar"), detail: tri("Original, annotated image and mask overlay can be compared", "Original, image annotée et masque sont comparables", "Se comparan original, imagen anotada y máscara") },
            { title: tri("Report", "Rapporter", "Informar"), detail: tri("A structured list explains every detected damage", "Une liste structurée explique chaque dommage", "Una lista estructurada explica cada daño") }
        ],
        highlights: [
            tri("Six classes include dents, scratches, cracks, shattered glass, broken lamps and flat tires.", "Six classes : bosses, rayures, fissures, verre brisé, phares cassés et pneus crevés.", "Seis clases: abolladuras, rayones, grietas, cristal roto, luces rotas y neumáticos planos."),
            tri("Training runs are stored and compared before the best checkpoint is promoted.", "Les runs d’entraînement sont comparés avant promotion du meilleur checkpoint.", "Los entrenamientos se comparan antes de promover el mejor checkpoint."),
            tri("The inspection output reports class, confidence and visible mask area; it does not estimate repair cost or physical damage severity.", "Le résultat d’inspection indique classe, confiance et surface visible ; il n’estime ni coût de réparation ni sévérité physique.", "La salida de inspección indica clase, confianza y área visible; no estima coste de reparación ni gravedad física.")
        ],
        metrics: [
            { value: "71.3%", label: tri("reported best mask mAP50", "meilleur mask mAP50 rapporté", "mejor mask mAP50 reportado") },
            { value: "06", label: tri("damage classes", "classes de dommage", "clases de daño") },
            { value: "23MB", label: tri("trained checkpoint", "checkpoint entraîné", "checkpoint entrenado") }
        ],
        stack: ["YOLOv8", "PyTorch", "OpenCV", "FastAPI", "React", "Tailwind CSS"],
        gallery: [
            { src: "assets/car-damage-sample.jpg", alt: tri("Vehicle image used to test the damage detector", "Image véhicule utilisée pour tester le détecteur", "Imagen de vehículo usada para probar el detector"), caption: tri("Repository input image — annotated prediction not shown", "Image d’entrée du dépôt — prédiction annotée non affichée", "Imagen de entrada del repositorio — predicción anotada no mostrada") }
        ]
    },
    {
        id: "merch-manager",
        rank: 5,
        title: "Merch Manager",
        year: "2026",
        featured: false,
        categories: ["ai", "product"],
        category: tri("AI-assisted workflow", "Workflow assisté par IA", "Flujo asistido por IA"),
        status: tri("Working local application · v1.3", "Application locale fonctionnelle · v1.3", "Aplicación local funcional · v1.3"),
        accent: "#bd3f78",
        repository: "https://github.com/abrghaze/Merch_manager",
        tagline: tri(
            "A local command center that prepares print-on-demand artwork, checks marketplace rules, and keeps human approval where automation should stop.",
            "Un centre de commande local qui prépare les visuels, contrôle les règles marketplace et garde l’approbation humaine là où l’automatisation doit s’arrêter.",
            "Un centro local que prepara diseños, verifica reglas del marketplace y mantiene aprobación humana donde la automatización debe detenerse."
        ),
        challenge: tri(
            "Preparing dozens of artworks means repetitive resizing, transparency checks, metadata, duplicate control, rights review and upload-capacity tracking across different platforms.",
            "Préparer des dizaines de visuels implique redimensionnement, transparence, métadonnées, doublons, droits et quotas propres à chaque plateforme.",
            "Preparar decenas de diseños implica redimensionar, revisar transparencia, metadatos, duplicados, derechos y límites por plataforma."
        ),
        solution: tri(
            "The app preserves originals, detects duplicates, prepares marketplace-ready masters, runs platform-specific audits, suggests optional AI metadata, then organizes safe assisted upload queues.",
            "L’app conserve les originaux, détecte les doublons, prépare les masters, exécute les audits par plateforme, suggère des métadonnées IA et organise les files d’upload assisté.",
            "La app conserva originales, detecta duplicados, prepara masters, ejecuta auditorías, sugiere metadatos con IA y organiza colas de carga asistida."
        ),
        value: tri(
            "Original artwork stays untouched while quality checks, rights review, metadata and assisted upload queues move each design through a controlled workflow.",
            "Les visuels originaux restent intacts tandis que contrôles qualité, vérification des droits, métadonnées et files d’upload assisté structurent chaque étape.",
            "Los diseños originales permanecen intactos mientras calidad, revisión de derechos, metadatos y colas de carga asistida organizan cada etapa."
        ),
        contribution: tri(
            "Built the local image pipeline, quality rules, rights gate, metadata workflow, upload workspaces, FastAPI backend, React interface and regression tests.",
            "Construction du pipeline image local, règles qualité, gate de droits, métadonnées, espaces d’upload, backend FastAPI, interface React et tests.",
            "Construcción del pipeline de imagen, reglas de calidad, control de derechos, metadatos, espacios de carga, FastAPI, React y pruebas."
        ),
        flow: [
            { title: tri("Import safely", "Importer en sécurité", "Importar con seguridad"), detail: tri("Readability and SHA-256 checks protect the library", "Lisibilité et SHA-256 protègent la bibliothèque", "Legibilidad y SHA-256 protegen la biblioteca") },
            { title: tri("Prepare artwork", "Préparer le visuel", "Preparar el diseño"), detail: tri("Trim transparent padding and create a 5000×5500 master", "Retirer le padding et créer un master 5000×5500", "Recortar transparencia y crear un master 5000×5500") },
            { title: tri("Audit per platform", "Auditer par plateforme", "Auditar por plataforma"), detail: tri("Redbubble and TeePublic rules are evaluated independently", "Les règles Redbubble et TeePublic sont séparées", "Reglas de Redbubble y TeePublic se evalúan por separado") },
            { title: tri("Review content", "Réviser le contenu", "Revisar contenido"), detail: tri("Human verifies rights; AI metadata remains optional advice", "L’humain vérifie les droits ; l’IA reste un conseil", "La persona verifica derechos; la IA solo aconseja") },
            { title: tri("Upload with control", "Uploader avec contrôle", "Cargar con control"), detail: tri("Capacity-aware queues open prepared files and official uploaders", "Les files ouvrent les fichiers préparés et uploaders officiels", "Las colas abren archivos preparados y cargadores oficiales") }
        ],
        highlights: [
            tri("Every imported original is preserved before any preparation step.", "Chaque original est conservé avant toute préparation.", "Cada original se conserva antes de cualquier preparación."),
            tri("Readiness combines file quality, metadata completeness and rights status.", "La validation combine qualité fichier, métadonnées et statut des droits.", "La preparación combina calidad, metadatos y estado de derechos."),
            tri("The final publish action remains human-controlled to respect platform rules.", "La publication finale reste humaine pour respecter les règles des plateformes.", "La publicación final sigue bajo control humano para respetar las reglas.")
        ],
        metrics: [
            { value: "09", label: tri("passing workflow tests", "tests workflow validés", "pruebas de flujo aprobadas") },
            { value: "02", label: tri("marketplaces", "marketplaces", "marketplaces") },
            { value: "5K×5.5K", label: tri("prepared master", "master préparé", "master preparado") }
        ],
        stack: ["Python", "FastAPI", "Pillow", "SQLite", "React", "TypeScript", "OpenAI (optional)"]
    },
    {
        id: "smart-supply-chain",
        rank: 6,
        title: "Smart Supply Chain",
        year: "2025",
        featured: false,
        categories: ["ai", "data"],
        category: tri("Forecasting prototype", "Prototype de prévision", "Prototipo de previsión"),
        status: tri("Forecasting prototype · sample-data demo", "Prototype de prévision · démo sur données d’exemple", "Prototipo de previsión · demo con datos de muestra"),
        accent: "#dd8b16",
        repository: "https://github.com/abrghaze/Smart-Supply-Chain",
        tagline: tri(
            "A forecasting prototype that connects sales history to stock decisions: what may sell, when to reorder, and how much inventory to hold.",
            "Un prototype de prévision qui relie l’historique des ventes aux décisions de stock : quoi vendre, quand commander et quelle quantité garder.",
            "Un prototipo que conecta historial de ventas con decisiones de stock: qué puede venderse, cuándo reordenar y cuánto mantener."
        ),
        challenge: tri(
            "ERP sales data is useful only when it becomes an operational recommendation. Teams need product-level forecasts, uncertainty and reorder guidance—not another static export.",
            "Les données ERP deviennent utiles lorsqu’elles produisent une recommandation : prévisions produit, incertitude et conseil de réapprovisionnement.",
            "Los datos ERP son útiles cuando producen una recomendación: previsiones por producto, incertidumbre y guía de reposición."
        ),
        solution: tri(
            "The repository includes an Odoo XML-RPC connector, per-product preprocessing, LSTM and Prophet training artifacts, a FastAPI service, stock formulas and a Plotly Dash interface. Its current demo response uses generated sample forecasts.",
            "Le dépôt inclut un connecteur Odoo XML-RPC, du preprocessing par produit, des artefacts LSTM/Prophet, une API, des règles de stock et un dashboard Plotly. La réponse de démo actuelle utilise des prévisions générées.",
            "El repositorio incluye conector Odoo XML-RPC, preprocesamiento por producto, artefactos LSTM/Prophet, API, reglas de stock y dashboard Plotly. La respuesta demo actual usa previsiones generadas."
        ),
        value: tri(
            "It frames the decision workflow—from sales history to stock action—without presenting the sample dashboard output as a validated production forecast.",
            "Il présente le parcours de décision, de l’historique des ventes à l’action stock, sans présenter le dashboard d’exemple comme une prévision validée en production.",
            "Presenta el flujo de decisión, desde el historial de ventas hasta la acción de stock, sin presentar el dashboard de ejemplo como una previsión validada en producción."
        ),
        contribution: tri(
            "Built the Odoo extraction layer, time-series preparation, LSTM/Prophet workflow, inventory-policy calculations, API contracts and decision dashboard; the model-backed evaluation path still needs hardening.",
            "Construction de l’extraction Odoo, préparation séries temporelles, workflow LSTM/Prophet, règles d’inventaire, contrats API et dashboard ; l’évaluation reliée au modèle reste à renforcer.",
            "Construcción de extracción Odoo, preparación temporal, flujo LSTM/Prophet, políticas de inventario, API y dashboard; la evaluación conectada al modelo aún necesita refuerzo."
        ),
        flow: [
            { title: tri("Extract sales", "Extraire les ventes", "Extraer ventas"), detail: tri("Odoo orders become product, quantity, price and date records", "Les commandes Odoo deviennent produit, quantité, prix et date", "Pedidos Odoo se convierten en producto, cantidad, precio y fecha") },
            { title: tri("Prepare history", "Préparer l’historique", "Preparar historial"), detail: tri("Fill missing days, remove outliers and create lag/rolling features", "Compléter les jours, retirer outliers et créer lags/moyennes", "Completar días, eliminar outliers y crear lags/medias") },
            { title: tri("Model demand", "Modéliser la demande", "Modelar demanda"), detail: tri("LSTM handles short horizons; Prophet targets longer seasonality", "LSTM pour le court terme, Prophet pour la saisonnalité longue", "LSTM para corto plazo y Prophet para estacionalidad larga") },
            { title: tri("Apply stock policy", "Appliquer la politique stock", "Aplicar política de stock"), detail: tri("Lead-time demand and safety stock produce a reorder point", "Demande sur délai et stock de sécurité donnent le seuil", "Demanda en plazo y stock de seguridad dan el punto de pedido") },
            { title: tri("Support decisions", "Aider la décision", "Apoyar decisiones"), detail: tri("API and charts surface forecast, risk level and recommended action", "API et graphiques montrent prévision, risque et action", "API y gráficos muestran previsión, riesgo y acción") }
        ],
        highlights: [
            tri("Historical data covers 50 products and 7,315 daily sales rows.", "Les données couvrent 50 produits et 7 315 lignes de ventes.", "Los datos cubren 50 productos y 7.315 registros de ventas."),
            tri("Lead-time and safety-stock rules are included, but they still need chronological backtesting against actual outcomes.", "Les règles de délai fournisseur et de stock de sécurité sont incluses, mais doivent encore être backtestées dans le temps avec des résultats réels.", "Se incluyen reglas de plazo y stock de seguridad, pero aún deben validarse cronológicamente frente a resultados reales."),
            tri("The dashboard is explicitly sample data, not a live or validated forecast.", "Le dashboard affiche explicitement des données d’exemple, pas une prévision live ou validée.", "El dashboard muestra explícitamente datos de ejemplo, no una previsión en vivo ni validada.")
        ],
        metrics: [
            { value: "7,315", label: tri("sales records", "lignes de ventes", "registros de ventas") },
            { value: "50", label: tri("products", "produits", "productos") },
            { value: "90d", label: tri("forecast horizon", "horizon de prévision", "horizonte de previsión") }
        ],
        stack: ["Python", "Odoo XML-RPC", "TensorFlow", "Prophet", "FastAPI", "Plotly Dash", "Pandas"]
    },
    {
        id: "smart-skill-matrix",
        rank: 7,
        title: "Smart Skill Matrix",
        year: "2025",
        featured: false,
        categories: ["data", "product"],
        category: tri("Workforce intelligence", "Intelligence RH", "Inteligencia de talento"),
        status: tri("Working full-stack application", "Application full-stack fonctionnelle", "Aplicación full-stack funcional"),
        accent: "#198c63",
        repository: "https://github.com/abrghaze/smart-SM",
        tagline: tri("A role-based platform that turns employee skills and job expectations into visible gaps, development objectives and manager follow-up.", "Une plateforme par rôles qui transforme compétences et attentes métier en écarts visibles, objectifs de développement et suivi manager.", "Una plataforma por roles que convierte habilidades y expectativas en brechas visibles, objetivos y seguimiento del manager."),
        challenge: tri("Skill data often lives in spreadsheets and becomes outdated. Employees, managers and HR need one shared view of current capability and development progress.", "Les compétences vivent souvent dans des fichiers obsolètes. Employés, managers et RH ont besoin d’une vue commune.", "Las habilidades suelen vivir en hojas obsoletas. Empleados, managers y RR. HH. necesitan una vista común."),
        solution: tri("Admin, manager and employee experiences share a PostgreSQL model for skills, teams, job titles, objectives, approvals, files, analytics and notifications.", "Les vues admin, manager et employé partagent un modèle PostgreSQL pour compétences, équipes, postes, objectifs, validations, fichiers et notifications.", "Las vistas de admin, manager y empleado comparten PostgreSQL para habilidades, equipos, puestos, objetivos, aprobaciones, archivos y notificaciones."),
        value: tri("Role boundaries, workflow states, scheduled checks, email delivery and dashboards connect employee development with manager and HR follow-up.", "Rôles, états de workflow, contrôles planifiés, e-mails et dashboards relient le développement des employés au suivi manager et RH.", "Roles, estados de workflow, controles programados, email y dashboards conectan el desarrollo de empleados con el seguimiento de managers y RR. HH."),
        contribution: tri("Built the React interface, Express APIs, PostgreSQL workflows, role permissions, objective approvals, skill-gap views and email notification service.", "Construction de l’interface React, API Express, workflows PostgreSQL, permissions, validations, skill gaps et service e-mail.", "Construcción de React, API Express, workflows PostgreSQL, permisos, aprobaciones, brechas y email."),
        flow: [
            { title: tri("Structure people", "Structurer les équipes", "Estructurar personas"), detail: tri("Departments, teams, job titles and role permissions", "Départements, équipes, postes et permissions", "Departamentos, equipos, puestos y permisos") },
            { title: tri("Map skills", "Cartographier", "Mapear habilidades"), detail: tri("Employees record levels and attach supporting certificates", "Les employés déclarent niveaux et certificats", "Empleados registran niveles y certificados") },
            { title: tri("Find gaps", "Trouver les écarts", "Detectar brechas"), detail: tri("Compare current skills with job-title expectations", "Comparer compétences actuelles et attentes du poste", "Comparar habilidades actuales con el puesto") },
            { title: tri("Create objectives", "Créer des objectifs", "Crear objetivos"), detail: tri("Managers assign measurable development targets", "Les managers assignent des cibles mesurables", "Managers asignan metas medibles") },
            { title: tri("Follow progress", "Suivre la progression", "Seguir progreso"), detail: tri("Approvals, reminders, analytics and email close the loop", "Validations, rappels, analytics et e-mails bouclent le suivi", "Aprobaciones, recordatorios, analítica y email cierran el ciclo") }
        ],
        highlights: [tri("Three role-specific dashboards keep information and actions relevant.", "Trois dashboards par rôle gardent l’information pertinente.", "Tres dashboards por rol mantienen la información relevante."), tri("Progress updates use manager approval rather than changing objectives silently.", "Les mises à jour passent par validation manager.", "Los avances requieren aprobación del manager."), tri("A separate mail service handles reminders, deadlines and workflow notifications.", "Un service e-mail séparé gère rappels, délais et notifications.", "Un servicio de correo separado gestiona recordatorios y avisos.")],
        metrics: [{ value: "03", label: tri("user roles", "rôles utilisateurs", "roles de usuario") }, { value: "15+", label: tri("API domains", "domaines API", "dominios API") }, { value: "03", label: tri("application services", "services applicatifs", "servicios de aplicación") }],
        stack: ["React", "Node.js", "Express", "PostgreSQL", "JWT", "Nodemailer", "Tailwind CSS"]
    },
    {
        id: "house-prices",
        rank: 8,
        title: "House Price MLOps Pipeline",
        year: "2025",
        featured: false,
        categories: ["ai", "data"],
        category: tri("MLOps learning project", "Projet d’apprentissage MLOps", "Proyecto de aprendizaje MLOps"),
        status: tri("Learning MLOps pipeline · evaluation hardening in progress", "Pipeline MLOps d’apprentissage · évaluation à renforcer", "Pipeline MLOps de aprendizaje · evaluación por reforzar"),
        accent: "#7b61c8",
        repository: "https://github.com/abrghaze/house_prices_predictor",
        tagline: tri("A structured housing-price training pipeline with experiment tracking and a local prediction service; split-first preprocessing and portability need cleanup before it can be treated as reproducible evidence.", "Un pipeline structuré de prédiction immobilière avec suivi d’expériences et service local ; le preprocessing avant split et la portabilité doivent être corrigés avant de le présenter comme preuve reproductible.", "Un pipeline estructurado de precios de vivienda con seguimiento de experimentos y servicio local; el preprocesamiento antes del split y la portabilidad deben corregirse antes de tratarlo como evidencia reproducible."),
        challenge: tri("A notebook can prove an idea, but it does not guarantee that the same preparation, model and evaluation can be rerun or deployed consistently.", "Un notebook prouve une idée, mais ne garantit pas que préparation, modèle et évaluation soient rejouables et déployables.", "Un notebook prueba una idea, pero no garantiza preparación, modelo y evaluación reproducibles y desplegables."),
        solution: tri("ZenML coordinates ingestion, missing values, feature engineering, outlier handling, split, linear-regression training and evaluation; MLflow records runs and serves the model locally. The source needs split-first preprocessing and portable paths before its metrics are used as robust model evidence.", "ZenML orchestre ingestion, valeurs manquantes, features, outliers, split, régression et évaluation ; MLflow suit et sert le modèle localement. Le code doit préparer après split et utiliser des chemins portables avant que ses métriques servent de preuve robuste.", "ZenML coordina ingesta, faltantes, features, outliers, split, regresión y evaluación; MLflow registra y sirve el modelo localmente. El código necesita preparar después del split y usar rutas portables antes de que sus métricas se consideren evidencia sólida."),
        value: tri("It shows useful pipeline structure and experiment tracking while clearly identifying the work still needed for trustworthy evaluation.", "Il montre une structure de pipeline et un suivi d’expériences utiles, tout en identifiant clairement les travaux nécessaires à une évaluation fiable.", "Muestra una estructura de pipeline y seguimiento de experimentos útiles, identificando claramente el trabajo pendiente para una evaluación fiable."),
        contribution: tri("Implemented strategy-based preparation, ZenML steps and pipelines, MLflow tracking, deployment and batch inference utilities; evaluation reliability remains an explicit next improvement.", "Implémentation de préparation par stratégies, étapes ZenML, tracking MLflow, déploiement et inférence batch ; la fiabilité de l’évaluation reste une amélioration clairement identifiée.", "Implementación de preparación por estrategias, pasos ZenML, tracking MLflow, despliegue e inferencia batch; la fiabilidad de la evaluación sigue siendo una mejora explícita."),
        flow: [
            { title: tri("Ingest", "Ingérer", "Ingerir"), detail: tri("Load the Ames Housing archive into a typed pipeline", "Charger Ames Housing dans un pipeline typé", "Cargar Ames Housing en un pipeline tipado") },
            { title: tri("Prepare", "Préparer", "Preparar"), detail: tri("Handle missing values, transform features and remove outliers", "Gérer valeurs manquantes, features et outliers", "Gestionar faltantes, features y outliers") },
            { title: tri("Train", "Entraîner", "Entrenar"), detail: tri("Fit a scaled linear-regression baseline", "Entraîner une régression linéaire standardisée", "Entrenar una regresión lineal escalada") },
            { title: tri("Evaluate", "Évaluer", "Evaluar"), detail: tri("Record MSE and R² with MLflow experiment evidence", "Suivre MSE et R² dans MLflow", "Registrar MSE y R² con MLflow") },
            { title: tri("Serve", "Servir", "Servir"), detail: tri("Deploy locally and run batch prediction through the same pipeline", "Déployer localement et prédire via le même pipeline", "Desplegar localmente y predecir con el mismo pipeline") }
        ],
        highlights: [tri("Preparation logic uses interchangeable strategies instead of notebook-only cells.", "La préparation utilise des stratégies interchangeables.", "La preparación usa estrategias intercambiables."), tri("The current source needs a split-first preprocessing order to reduce the risk of evaluation leakage.", "Le code actuel doit préparer les données après le split pour réduire le risque de fuite d’évaluation.", "El código actual necesita preparar los datos después del split para reducir el riesgo de fuga en la evaluación."), tri("Hard-coded paths and the evaluation flow need cleanup before presenting any run as reproducible evidence.", "Les chemins codés en dur et le flux d’évaluation doivent être corrigés avant de présenter un run comme preuve reproductible.", "Las rutas codificadas y el flujo de evaluación necesitan corrección antes de presentar una ejecución como evidencia reproducible.")],
        metrics: [{ value: "08", label: tri("pipeline stages", "étapes pipeline", "etapas del pipeline") }, { value: "02", label: tri("orchestrated pipelines", "pipelines orchestrés", "pipelines orquestados") }, { value: "Review", label: tri("needed before metric claims", "nécessaire avant toute promesse de métrique", "necesaria antes de afirmar métricas") }],
        stack: ["Python", "ZenML", "MLflow", "Scikit-learn", "Pandas", "FastAPI"]
    },
    {
        id: "movie-recommender",
        rank: 9,
        title: "Movie Recommendation System",
        year: "2025",
        featured: false,
        categories: ["ai", "product"],
        category: tri("Content-based recommendation", "Recommandation par contenu", "Recomendación por contenido"),
        status: tri("Working recommendation demo", "Démo de recommandation fonctionnelle", "Demo de recomendación funcional"),
        accent: "#c04a57",
        repository: "https://github.com/abrghaze/movie_recommendation_system",
        tagline: tri("A Streamlit experience that recommends five similar films from story and metadata, then enriches the results with live poster data.", "Une expérience Streamlit qui recommande cinq films proches selon leur contenu puis enrichit les résultats avec les affiches TMDB.", "Una experiencia Streamlit que recomienda cinco películas similares por contenido y añade pósteres de TMDB."),
        challenge: tri("Movie catalogues are overwhelming. A user who names one film should immediately receive recognizable, explainable alternatives.", "Les catalogues sont immenses. À partir d’un film, l’utilisateur doit obtenir immédiatement des alternatives compréhensibles.", "Los catálogos son enormes. A partir de una película, el usuario necesita alternativas claras al instante."),
        solution: tri("The notebook combines movie metadata into text tags, vectorizes them with CountVectorizer, calculates cosine similarity, and stores a matrix consumed by the Streamlit app.", "Le notebook combine les métadonnées en tags, les vectorise avec CountVectorizer, calcule la similarité cosinus et fournit la matrice à Streamlit.", "El notebook combina metadatos en etiquetas, vectoriza con CountVectorizer, calcula similitud coseno y entrega la matriz a Streamlit."),
        value: tri("Prepared metadata flows from the notebook into a browsable recommendation experience with recognizable poster results.", "Les métadonnées préparées passent du notebook à une expérience de recommandation navigable avec affiches de films.", "Los metadatos preparados pasan del notebook a una experiencia de recomendación navegable con pósteres."),
        contribution: tri("Prepared the content vectors and similarity matrix, built the recommendation function, integrated TMDB posters and created a custom carousel component.", "Préparation des vecteurs et de la matrice, fonction de recommandation, intégration TMDB et carousel personnalisé.", "Preparación de vectores y matriz, función de recomendación, integración TMDB y carrusel personalizado."),
        flow: [
            { title: tri("Prepare metadata", "Préparer les métadonnées", "Preparar metadatos"), detail: tri("Combine genres, keywords, cast and overview into searchable tags", "Combiner genres, mots-clés, casting et résumé", "Combinar géneros, palabras, reparto y resumen") },
            { title: tri("Vectorize", "Vectoriser", "Vectorizar"), detail: tri("CountVectorizer turns film descriptions into comparable vectors", "CountVectorizer transforme les descriptions en vecteurs", "CountVectorizer convierte descripciones en vectores") },
            { title: tri("Compare", "Comparer", "Comparar"), detail: tri("Cosine similarity scores how close every pair of films is", "La similarité cosinus mesure la proximité", "La similitud coseno mide la cercanía") },
            { title: tri("Select five", "Choisir cinq", "Elegir cinco"), detail: tri("The five closest similar films become the recommendation set", "Les cinq films les plus proches deviennent les recommandations", "Las cinco películas similares más cercanas forman las recomendaciones") },
            { title: tri("Enrich the view", "Enrichir la vue", "Enriquecer la vista"), detail: tri("TMDB supplies posters while Streamlit presents the result", "TMDB fournit les affiches et Streamlit le résultat", "TMDB aporta pósteres y Streamlit presenta el resultado") }
        ],
        highlights: [tri("The implementation is content-based; it does not claim collaborative filtering or SVD.", "L’implémentation est basée contenu, sans prétendre utiliser SVD.", "La implementación se basa en contenido; no afirma usar SVD."), tri("Poster requests are cached and include timeout/error fallbacks.", "Les affiches sont mises en cache avec gestion des erreurs.", "Los pósteres se cachean con gestión de errores."), tri("A custom Svelte component adds an interactive recommendation carousel.", "Un composant Svelte ajoute un carousel interactif.", "Un componente Svelte añade un carrusel interactivo.")],
        metrics: [{ value: "Top 5", label: tri("recommendations", "recommandations", "recomendaciones") }, { value: "10K", label: tri("vector feature limit", "limite de features", "límite de features") }, { value: "1h", label: tri("poster cache", "cache affiches", "caché de pósteres") }],
        stack: ["Python", "Scikit-learn", "Pandas", "Streamlit", "TMDB API", "Svelte"]
    },
    {
        id: "noqta",
        rank: 10,
        title: "Noqta",
        year: "2025",
        featured: false,
        categories: ["product", "data"],
        category: tri("School operations platform", "Plateforme de gestion scolaire", "Plataforma de gestión escolar"),
        status: tri("Full-stack academic project", "Projet académique full-stack", "Proyecto académico full-stack"),
        accent: "#3978a8",
        repository: "https://github.com/abrghaze/Noqta",
        tagline: tri("A school platform where directors, teachers, students and parents see the same academic truth through role-appropriate workflows.", "Une plateforme scolaire où direction, enseignants, élèves et parents partagent la même information via des workflows adaptés.", "Una plataforma donde dirección, docentes, estudiantes y padres comparten la misma información con flujos por rol."),
        challenge: tri("Grades and attendance become unreliable when they are split across files, messages and role-specific processes.", "Notes et absences deviennent peu fiables lorsqu’elles sont dispersées entre fichiers, messages et processus.", "Notas y asistencia pierden fiabilidad cuando están dispersas en archivos, mensajes y procesos."),
        solution: tri("Laravel centralizes users, classes, subjects, grades, attendance and notifications, with separate director, teacher, student and parent permissions and dashboards.", "Laravel centralise utilisateurs, classes, matières, notes, absences et notifications avec quatre rôles et dashboards dédiés.", "Laravel centraliza usuarios, clases, asignaturas, notas, asistencia y notificaciones con cuatro roles y dashboards."),
        value: tri("Relational data, role security and server-side validation give each stakeholder an interface adapted to their academic workflow.", "Données relationnelles, sécurité par rôle et validation serveur offrent à chaque acteur une interface adaptée à son workflow scolaire.", "Datos relacionales, seguridad por rol y validación en servidor dan a cada actor una interfaz adaptada a su flujo académico."),
        contribution: tri("Built the Laravel models, migrations, controllers, role middleware, notification service and responsive Blade/Tailwind views.", "Construction des modèles, migrations, contrôleurs, middleware de rôles, notifications et vues Blade/Tailwind.", "Construcción de modelos, migraciones, controladores, middleware de roles, notificaciones y vistas Blade/Tailwind."),
        flow: [
            { title: tri("Authenticate by role", "S’authentifier par rôle", "Autenticar por rol"), detail: tri("Director, teacher, student and parent receive different access", "Direction, enseignant, élève et parent ont des accès distincts", "Dirección, docente, estudiante y padre tienen accesos distintos") },
            { title: tri("Organize school", "Organiser l’école", "Organizar la escuela"), detail: tri("Classes, subjects, teachers, students and parents are linked", "Classes, matières, enseignants, élèves et parents sont liés", "Clases, asignaturas, docentes, estudiantes y padres se relacionan") },
            { title: tri("Record activity", "Saisir l’activité", "Registrar actividad"), detail: tri("Teachers enter grades and attendance with validation", "Les enseignants saisissent notes et présences", "Docentes registran notas y asistencia") },
            { title: tri("Notify families", "Notifier les familles", "Notificar familias"), detail: tri("Changes create student and parent notifications", "Les changements notifient élèves et parents", "Los cambios notifican a estudiantes y padres") },
            { title: tri("Monitor progress", "Suivre les progrès", "Supervisar progreso"), detail: tri("Dashboards summarize averages, attendance and global activity", "Les dashboards résument moyennes, présence et activité", "Los dashboards resumen notas, asistencia y actividad") }
        ],
        highlights: [tri("Four role-specific route groups enforce who can view or change each record.", "Quatre groupes de routes imposent les permissions.", "Cuatro grupos de rutas aplican permisos."), tri("Grade and absence changes generate a notification history.", "Les changements de notes et absences génèrent un historique.", "Los cambios de notas y ausencias generan historial."), tri("Parents can follow linked children without gaining teacher or director access.", "Les parents suivent leurs enfants sans accès enseignant ou direction.", "Los padres siguen a sus hijos sin acceso de docente o dirección.")],
        metrics: [{ value: "04", label: tri("user roles", "rôles", "roles") }, { value: "09", label: tri("domain models", "modèles métier", "modelos de dominio") }, { value: "12", label: tri("Laravel version", "version Laravel", "versión Laravel") }],
        stack: ["Laravel", "PHP", "PostgreSQL", "Blade", "Tailwind CSS", "Alpine.js"]
    },
    {
        id: "shobus",
        rank: 11,
        title: "Shobus",
        year: "2026",
        featured: false,
        categories: ["product"],
        category: tri("Shopify storefront", "Boutique Shopify", "Tienda Shopify"),
        status: tri("Customized Shopify Dawn theme", "Thème Shopify Dawn personnalisé", "Tema Shopify Dawn personalizado"),
        accent: "#6d7a42",
        repository: "https://github.com/abrghaze/shobus",
        tagline: tri("A customized Shopify storefront implementation covering product discovery, merchandising sections, product pages, search and cart behavior.", "Une implémentation Shopify personnalisée couvrant découverte produit, merchandising, fiches produit, recherche et panier.", "Una implementación Shopify personalizada con descubrimiento, merchandising, producto, búsqueda y carrito."),
        challenge: tri("A commerce theme must let non-developers assemble pages while keeping search, variants, media, pricing and cart interactions consistent.", "Un thème e-commerce doit permettre aux équipes de composer les pages tout en gardant recherche, variantes, médias, prix et panier cohérents.", "Un tema de comercio debe permitir crear páginas manteniendo búsqueda, variantes, medios, precios y carrito consistentes."),
        solution: tri("The project extends Shopify’s Dawn foundation with configurable Liquid sections, collection layouts, promotional tickers, testimonials, product media, predictive search and cart interactions.", "Le projet étend Dawn avec sections Liquid configurables, collections, tickers, témoignages, médias produit, recherche prédictive et panier.", "El proyecto extiende Dawn con secciones Liquid, colecciones, tickers, testimonios, medios, búsqueda predictiva y carrito."),
        value: tri("Configurable Liquid sections extend Shopify Dawn across product discovery, merchandising, search, product pages and cart interactions.", "Des sections Liquid configurables étendent Shopify Dawn pour la découverte, le merchandising, la recherche, les fiches produit et le panier.", "Secciones Liquid configurables amplían Shopify Dawn para descubrimiento, merchandising, búsqueda, páginas de producto y carrito."),
        contribution: tri("Customized storefront sections, product presentation, promotional content, responsive behavior and Shopify theme configuration.", "Personnalisation des sections, fiches produit, contenus promotionnels, responsive et configuration Shopify.", "Personalización de secciones, producto, contenido promocional, responsive y configuración Shopify."),
        flow: [
            { title: tri("Configure", "Configurer", "Configurar"), detail: tri("Store staff compose pages through theme settings", "L’équipe compose les pages via les réglages du thème", "El equipo compone páginas desde ajustes") },
            { title: tri("Discover", "Découvrir", "Descubrir"), detail: tri("Collections, banners and predictive search lead to products", "Collections, bannières et recherche mènent aux produits", "Colecciones, banners y búsqueda llevan a productos") },
            { title: tri("Evaluate", "Évaluer", "Evaluar"), detail: tri("Media galleries, variants, prices and trust content support choice", "Galeries, variantes, prix et contenus de confiance aident le choix", "Galerías, variantes, precios y confianza apoyan la elección") },
            { title: tri("Add to cart", "Ajouter au panier", "Añadir al carrito"), detail: tri("Theme scripts keep quantity, price and cart state synchronized", "Les scripts synchronisent quantité, prix et panier", "Los scripts sincronizan cantidad, precio y carrito") },
            { title: tri("Checkout", "Commander", "Comprar"), detail: tri("Shopify owns the secure checkout and store operations", "Shopify gère le paiement et les opérations", "Shopify gestiona pago y operaciones") }
        ],
        highlights: [tri("Custom sections include tickers, testimonials, logo lists and featured collections.", "Sections personnalisées : tickers, témoignages, logos et collections.", "Secciones personalizadas: tickers, testimonios, logos y colecciones."), tri("Product pages support media galleries, variants, urgency and trust content.", "Les fiches gèrent médias, variantes, urgence et réassurance.", "Las páginas soportan medios, variantes, urgencia y confianza."), tri("Shopify’s native platform remains responsible for catalogue and checkout integrity.", "Shopify reste responsable du catalogue et du paiement.", "Shopify mantiene la integridad del catálogo y pago.")],
        metrics: [{ value: "15.2", label: tri("Dawn base version", "version de base Dawn", "versión base Dawn") }, { value: "20+", label: tri("storefront sections", "sections boutique", "secciones de tienda") }, { value: "Liquid", label: tri("theme system", "système de thème", "sistema de tema") }],
        stack: ["Shopify", "Liquid", "JavaScript", "CSS", "JSON templates"]
    }
];
