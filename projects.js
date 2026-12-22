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
        category: tri("Fashion recommendations", "Recommandation de vêtements", "Recomendaciones de moda"),
        status: tri("Team project · working app", "Projet d’équipe · application fonctionnelle", "Proyecto en equipo · aplicación funcional"),
        accent: "#5b5cf0",
        repository: "https://github.com/hamza-bouda/SwipeWear",
        repositoryLabel: tri("Collaborative repository", "Dépôt collaboratif", "Repositorio colaborativo"),
        tagline: tri(
            "A secondhand fashion app that learns whether a shopper skipped an item because of its style or its price.",
            "Une appli de mode d’occasion qui apprend à distinguer un style qui déplaît d’un prix trop élevé.",
            "Una app de moda de segunda mano que distingue entre el rechazo por el estilo de una prenda y el rechazo por su precio."
        ),
        challenge: tri(
            "A skipped item can signal a mismatch in size, style or budget. Treating every rejection alike can hide clothes a shopper would otherwise like.",
            "Un article écarté peut être trop cher, trop grand ou d’un style qui déplaît. Interpréter chaque refus de la même manière risque de masquer des vêtements pertinents.",
            "Una prenda descartada puede ser demasiado cara, de otra talla o de un estilo que no guste. Tratar todos los rechazos por igual puede ocultar prendas interesantes."
        ),
        solution: tri(
            "SwipeWear searches for visually similar images, filters by size and budget, then uses swipe history to rank results while preserving variety.",
            "SwipeWear recherche les articles visuellement proches, filtre par taille et budget, puis classe les résultats selon les choix précédents tout en variant les suggestions.",
            "SwipeWear busca prendas visualmente similares, filtra por talla y presupuesto y ordena los resultados según las preferencias sin perder variedad."
        ),
        value: tri(
            "Shoppers can see why an item appeared and adjust their preferences. Rejecting a price still leaves room for similar styles at a lower cost.",
            "Chaque recommandation est expliquée. Si le prix est trop élevé, l’application peut encore proposer des articles du même style à moindre coût.",
            "Cada recomendación incluye una explicación. Si una prenda resulta cara, la aplicación puede sugerir otras de estilo similar a menor precio."
        ),
        contribution: tri(
            "I designed the team’s recommendation engine and backend APIs. I connected FashionSigLIP image embeddings to pgvector search and built the ranking and feedback logic.",
            "Au sein de l’équipe, j’ai conçu le moteur de recommandation et les API. J’ai relié FashionSigLIP à la recherche vectorielle dans pgvector et développé le classement des articles selon les préférences.",
            "Diseñé el motor de recomendación y las API del equipo. Conecté las representaciones visuales de FashionSigLIP con la búsqueda en pgvector y desarrollé la clasificación según las preferencias."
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
        gallery: []
    },
    {
        id: "eventalpha",
        rank: 3,
        title: "EventAlpha",
        year: "2026",
        featured: true,
        categories: ["ai", "data"],
        category: tri("Financial event analysis", "Analyse d’événements financiers", "Análisis de eventos financieros"),
        status: tri("Research prototype · no live trading", "Prototype de recherche · aucun ordre réel", "Prototipo de investigación · sin operaciones reales"),
        accent: "#0f8a72",
        repository: "https://github.com/abrghaze/EventAlpha",
        tagline: tri(
            "Replay a financial event with only the news and market data available at the time.",
            "Reconstituer un événement financier avec les seules informations et données de marché disponibles à cette date.",
            "Reconstruye un evento financiero solo con las noticias y los datos de mercado disponibles en ese momento."
        ),
        challenge: tri(
            "Financial events arrive from different sources, at different times, with duplicates and later corrections. A credible research signal must preserve what was known at each moment.",
            "Les événements financiers arrivent de sources différentes, avec doublons et corrections. Un signal crédible doit préserver ce qui était connu à chaque instant.",
            "Los eventos financieros llegan de distintas fuentes, con duplicados y correcciones. Una señal creíble debe conservar lo conocido en cada momento."
        ),
        solution: tri(
            "EventAlpha groups duplicate reports, retains every version and links each event to the market data then available. Fixed rules govern signals and risk checks.",
            "EventAlpha regroupe les doublons, conserve chaque version et associe l’événement aux données de marché disponibles à l’instant étudié. Des règles fixes encadrent les signaux et les contrôles de risque.",
            "EventAlpha agrupa duplicados, conserva cada versión y vincula el evento con los datos disponibles en ese momento. Reglas fijas controlan las señales y el riesgo."
        ),
        value: tri(
            "Researchers can trace a signal to its sources and replay it without introducing later corrections. The platform blocks live trading.",
            "Chaque signal peut être retracé jusqu’à ses sources puis recalculé sans tenir compte des corrections ultérieures. La plateforme bloque les ordres réels.",
            "Cada señal puede rastrearse hasta sus fuentes y recalcularse sin incorporar correcciones posteriores. La plataforma bloquea las operaciones reales."
        ),
        contribution: tri(
            "I built the ingestion and replay services, the PostgreSQL history and the dashboard API. I wrote tests and safeguards that block live orders.",
            "J’ai développé les services de collecte et de relecture, l’historique PostgreSQL et l’API du tableau de bord. J’ai écrit les tests et les contrôles qui bloquent les ordres réels.",
            "Desarrollé los servicios de captura y reproducción, el historial en PostgreSQL y la API del panel. Escribí las pruebas y los controles que bloquean las órdenes reales."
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
            tri("Research and historical replay are available. The platform rejects all live orders.", "La plateforme permet d’étudier et de rejouer les événements passés. Elle bloque tout ordre réel.", "La plataforma permite estudiar y reproducir eventos históricos. Bloquea todas las órdenes reales.")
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
        category: tri("Offline personal finance", "Finances personnelles hors ligne", "Finanzas personales sin conexión"),
        status: tri("v0.9.0 · pending release checks", "v0.9.0 · vérifications avant publication", "v0.9.0 · verificaciones previas al lanzamiento"),
        accent: "#e86b3d",
        repository: "https://github.com/abrghaze/PlanIT",
        tagline: tri(
            "A personal finance app that queues transactions offline and prevents duplicate transfers when the connection returns.",
            "Une application de finances personnelles qui enregistre les opérations hors ligne et évite les doubles virements à la reconnexion.",
            "Una app de finanzas personales que guarda operaciones sin conexión y evita duplicar transferencias al recuperar la señal."
        ),
        challenge: tri(
            "Financial apps cannot duplicate a transfer after a retry, silently change posted history, or show an offline action as permanently completed before the server confirms it.",
            "Une app financière ne peut ni dupliquer un transfert, ni modifier silencieusement l’historique, ni présenter une action hors ligne comme définitive trop tôt.",
            "Una app financiera no puede duplicar transferencias, cambiar el historial ni mostrar una acción offline como definitiva antes de confirmarla."
        ),
        solution: tri(
            "PlanIT stores pending actions in order on the phone. The server checks each identifier before updating the ledger and recording the change in a PostgreSQL audit log.",
            "PlanIT conserve les actions en attente dans leur ordre de saisie. Le serveur vérifie chaque identifiant avant de mettre à jour les comptes et de consigner l’opération dans un journal PostgreSQL.",
            "PlanIT guarda las acciones pendientes en orden. El servidor verifica cada identificador antes de actualizar las cuentas y registrar los cambios en PostgreSQL."
        ),
        value: tri(
            "Users can distinguish pending payments from confirmed balances and trace each change through the ledger. The app has yet to be released.",
            "Les utilisateurs distinguent les paiements en attente du solde confirmé et peuvent retracer chaque opération. L’application reste en phase de préparation avant publication.",
            "Los usuarios distinguen los pagos pendientes del saldo confirmado y pueden rastrear cada cambio. La app aún no se ha publicado."
        ),
        contribution: tri(
            "I built the Flutter app and FastAPI backend. I used Drift to queue offline changes and stable transaction IDs to prevent duplicate entries on retry.",
            "J’ai développé l’application Flutter et l’API FastAPI. J’ai utilisé Drift pour conserver les opérations hors ligne et des identifiants stables pour éviter les doublons lors des nouvelles tentatives.",
            "Desarrollé la app en Flutter y el servidor en FastAPI. Usé Drift para guardar las operaciones pendientes e identificadores estables para evitar duplicados al reintentar."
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
            tri("Signing, deployment and final release checks are still pending.", "La signature, le déploiement et les vérifications avant publication restent à effectuer.", "Quedan pendientes la firma, el despliegue y las verificaciones previas a la publicación.")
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
            "A web app that outlines six types of vehicle damage in photos and turns each inspection into a visual report.",
            "Une application web qui délimite six types de dommages sur des photos de véhicules et génère un rapport d’inspection illustré.",
            "Una aplicación web que delimita seis tipos de daños en fotos de vehículos y genera un informe visual de inspección."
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
            "Inspectors can compare the original photo with each highlighted region, review the predicted damage type and check how much of the image it covers.",
            "Le rapport permet de comparer chaque zone détectée à la photo originale et de vérifier le type de dommage prédit ainsi que la surface visible.",
            "El informe permite comparar cada zona detectada con la foto original, revisar el tipo de daño previsto y comprobar la superficie visible."
        ),
        contribution: tri(
            "I wrote the YOLOv8 training and deployment scripts, built the FastAPI inference service and created a React view comparing the original image with the predicted masks.",
            "J’ai écrit les scripts d’entraînement et de déploiement de YOLOv8, développé le service d’inférence avec FastAPI et créé une vue React pour comparer la photo aux masques prédits.",
            "Escribí los scripts de entrenamiento y despliegue de YOLOv8, desarrollé el servicio de inferencia con FastAPI y creé una vista en React para comparar la foto con las máscaras predichas."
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
            "A desktop workflow that prepares artwork for print-on-demand marketplaces and leaves publication to the artist.",
            "Un outil local qui prépare les visuels pour l’impression à la demande et laisse la décision de publication à l’artiste.",
            "Una herramienta local que prepara diseños para plataformas de impresión bajo demanda y deja la publicación en manos del artista."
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
            "Artists can spot duplicate designs, missing metadata and rights issues before uploading. The app preserves every original file.",
            "Les artistes repèrent les doublons, les métadonnées manquantes et les problèmes de droits avant l’envoi. Chaque fichier original est conservé.",
            "Los artistas pueden detectar duplicados, metadatos incompletos y problemas de derechos antes de subir sus diseños. La aplicación conserva los archivos originales."
        ),
        contribution: tri(
            "I built the image processing pipeline, rights checks and metadata editor, then connected a React workspace to FastAPI and wrote regression tests.",
            "J’ai développé le traitement des images, les contrôles de droits et l’éditeur de métadonnées. J’ai relié l’interface React à FastAPI et écrit les tests de non-régression.",
            "Desarrollé el procesamiento de imágenes, la revisión de derechos y el editor de metadatos. Conecté la interfaz React a FastAPI y escribí pruebas de regresión."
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
        status: tri("Forecasting prototype · sample data", "Prototype de prévision · données d’exemple", "Prototipo de previsión · datos de ejemplo"),
        accent: "#dd8b16",
        repository: "https://github.com/abrghaze/Smart-Supply-Chain",
        tagline: tri(
            "A forecasting prototype that uses product sales history, supplier lead times and safety stock to show when to reorder.",
            "Un prototype qui combine ventes par produit, délais de livraison et stock de sécurité pour déterminer quand passer commande.",
            "Un prototipo que combina ventas por producto, plazos de entrega y stock de seguridad para calcular cuándo reponer existencias."
        ),
        challenge: tri(
            "A buyer needs to know whether the stock on hand will cover demand until the next delivery. Sales history alone cannot answer that question.",
            "Les acheteurs doivent savoir si les stocks suffiront jusqu’à la prochaine livraison. Cette décision dépend de la demande prévue et du délai fournisseur.",
            "El equipo de compras necesita saber si las existencias cubrirán la demanda hasta la próxima entrega. La decisión depende de la demanda prevista y del plazo de entrega."
        ),
        solution: tri(
            "An XML-RPC connector reads Odoo sales by product. LSTM handles short horizons and Prophet models seasonal patterns. The demo uses generated forecasts to illustrate stock calculations.",
            "Un connecteur XML-RPC récupère les ventes par produit depuis Odoo. Le réseau LSTM estime la demande à court terme et Prophet modélise la saisonnalité. La démo illustre les calculs avec des prévisions simulées.",
            "Un conector XML-RPC extrae las ventas por producto de Odoo. LSTM estima la demanda a corto plazo y Prophet modela la estacionalidad. La demostración usa previsiones simuladas para ilustrar los cálculos."
        ),
        value: tri(
            "The dashboard shows how demand during a supplier’s lead time and safety stock determine the reorder point. The example forecasts still need validation against actual sales.",
            "Le tableau de bord illustre le calcul du seuil de commande à partir de la demande pendant le délai de livraison et du stock de sécurité. La validation sur des ventes réelles reste à effectuer.",
            "El panel muestra cómo la demanda durante el plazo de entrega y el stock de seguridad determinan el punto de pedido. Queda pendiente la validación con ventas reales."
        ),
        contribution: tri(
            "I extracted sales from Odoo, prepared daily time series and trained LSTM and Prophet models. I built the reorder calculations, FastAPI service and Plotly Dash dashboard.",
            "J’ai extrait les ventes d’Odoo, préparé les séries journalières et entraîné les modèles LSTM et Prophet. J’ai développé le calcul des seuils de commande, l’API FastAPI et le tableau de bord Plotly Dash.",
            "Extraje ventas de Odoo, preparé series diarias y entrené modelos LSTM y Prophet. Desarrollé el cálculo de los puntos de pedido, la API con FastAPI y el panel de Plotly Dash."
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
            tri("Lead-time and safety-stock rules still need to be tested against actual sales in chronological order.", "Les règles de délai fournisseur et de stock de sécurité restent à tester sur les ventes réelles, dans l’ordre chronologique.", "Las reglas de plazo de entrega y stock de seguridad aún deben probarse con ventas reales en orden cronológico."),
            tri("The dashboard displays simulated forecasts. Validation on live data remains pending.", "Le tableau de bord affiche des prévisions simulées. La validation en conditions réelles reste à faire.", "El panel muestra previsiones simuladas. La validación con datos reales sigue pendiente.")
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
        tagline: tri("An HR dashboard that compares employees’ skills with job requirements and tracks development goals through manager approval.", "Un tableau de bord RH qui compare les compétences aux exigences des postes et suit les objectifs de progression jusqu’à leur validation.", "Un panel de recursos humanos que compara competencias con los requisitos del puesto y sigue los objetivos hasta su aprobación."),
        challenge: tri("Skill data often lives in spreadsheets and becomes outdated. Employees, managers and HR need one shared view of current capability and development progress.", "Les compétences vivent souvent dans des fichiers obsolètes. Employés, managers et RH ont besoin d’une vue commune.", "Las habilidades suelen vivir en hojas obsoletas. Empleados, managers y RR. HH. necesitan una vista común."),
        solution: tri("Admin, manager and employee experiences share a PostgreSQL model for skills, teams, job titles, objectives, approvals, files, analytics and notifications.", "Les vues admin, manager et employé partagent un modèle PostgreSQL pour compétences, équipes, postes, objectifs, validations, fichiers et notifications.", "Las vistas de admin, manager y empleado comparten PostgreSQL para habilidades, equipos, puestos, objetivos, aprobaciones, archivos y notificaciones."),
        value: tri("Employees see which skills to work on, managers review progress and HR can follow development across teams.", "Les collaborateurs repèrent les compétences à développer, les responsables valident les progrès et les RH suivent les objectifs des équipes.", "Los empleados identifican qué competencias desarrollar, los responsables validan los avances y recursos humanos sigue las metas de cada equipo."),
        contribution: tri("I modeled roles, skills and goals in PostgreSQL and built the Express APIs, React dashboards, approval workflow and email reminders.", "J’ai modélisé les postes, les compétences et les objectifs dans PostgreSQL. J’ai développé les API Express, les tableaux de bord React, le circuit de validation et les rappels par e-mail.", "Modelé puestos, competencias y objetivos en PostgreSQL. Desarrollé las API de Express, los paneles en React, las aprobaciones y los recordatorios por correo."),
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
        status: tri("MLOps learning project · evaluation in progress", "Projet d’apprentissage MLOps · évaluation en cours", "Proyecto de aprendizaje MLOps · evaluación en curso"),
        accent: "#7b61c8",
        repository: "https://github.com/abrghaze/house_prices_predictor",
        tagline: tri("An MLOps learning project that trains a regression model on housing data, tracks experiments and serves predictions locally.", "Un projet d’apprentissage MLOps pour estimer le prix des logements par régression, suivre les expériences et produire des prédictions en local.", "Un proyecto de aprendizaje de MLOps que estima precios de viviendas mediante regresión, registra experimentos y ofrece predicciones locales."),
        challenge: tri("How can a housing price model move from a notebook to a sequence of steps that can be inspected and run independently?", "Comment passer d’un notebook à des étapes de calcul que l’on peut examiner et exécuter séparément pour estimer les prix immobiliers ?", "¿Cómo convertir un cuaderno de análisis inmobiliario en una serie de pasos que puedan revisarse y ejecutarse por separado?"),
        solution: tri("ZenML coordinates feature engineering, missing value and outlier handling, linear regression and evaluation. MLflow records the runs and exposes a local prediction service.", "ZenML orchestre la création des variables, le traitement des valeurs manquantes et aberrantes, la régression linéaire et l’évaluation. MLflow enregistre les expériences et fournit un service de prédiction local.", "ZenML coordina la creación de variables, el tratamiento de valores ausentes y atípicos, la regresión lineal y la evaluación. MLflow registra cada ejecución y ofrece un servicio local de predicción."),
        value: tri("The pipeline makes each training step visible. Reliable evaluation requires splitting the data before preprocessing and replacing machine-specific file paths.", "Chaque étape de l’entraînement est visible. Pour fiabiliser l’évaluation, il reste à séparer les données avant le prétraitement et à remplacer les chemins de fichiers propres à la machine.", "Cada etapa del entrenamiento es visible. Para obtener una evaluación fiable queda separar los datos antes del preprocesamiento y sustituir las rutas de archivos específicas del equipo."),
        contribution: tri("I built the ZenML pipelines for data preparation, model training and batch predictions, then integrated MLflow to track each run and serve the model locally.", "J’ai créé des pipelines ZenML pour préparer les données, entraîner le modèle et produire des prédictions par lots. J’ai intégré MLflow pour suivre les expériences et exécuter le modèle en local.", "Creé los flujos de ZenML para preparar datos, entrenar el modelo y generar predicciones por lotes. Integré MLflow para registrar experimentos y ejecutar el modelo localmente."),
        flow: [
            { title: tri("Ingest", "Ingérer", "Ingerir"), detail: tri("Load the Ames Housing archive into a typed pipeline", "Charger Ames Housing dans un pipeline typé", "Cargar Ames Housing en un pipeline tipado") },
            { title: tri("Prepare", "Préparer", "Preparar"), detail: tri("Handle missing values, transform features and remove outliers", "Gérer valeurs manquantes, features et outliers", "Gestionar faltantes, features y outliers") },
            { title: tri("Train", "Entraîner", "Entrenar"), detail: tri("Fit a scaled linear-regression baseline", "Entraîner une régression linéaire standardisée", "Entrenar una regresión lineal escalada") },
            { title: tri("Evaluate", "Évaluer", "Evaluar"), detail: tri("Record MSE and R² with MLflow experiment evidence", "Suivre MSE et R² dans MLflow", "Registrar MSE y R² con MLflow") },
            { title: tri("Serve", "Servir", "Servir"), detail: tri("Deploy locally and run batch prediction through the same pipeline", "Déployer localement et prédire via le même pipeline", "Desplegar localmente y predecir con el mismo pipeline") }
        ],
        highlights: [tri("Preparation logic uses interchangeable strategies instead of notebook-only cells.", "La préparation utilise des stratégies interchangeables.", "La preparación usa estrategias intercambiables."), tri("Preprocessing currently precedes the train/test split, which can leak test information into training.", "Le prétraitement précède actuellement la séparation des données, ce qui peut introduire des informations du jeu de test dans l’entraînement.", "El preprocesamiento actual precede a la división de los datos y puede introducir información de prueba en el entrenamiento."), tri("Machine-specific paths and the evaluation order still limit reproducibility.", "Les chemins locaux et l’ordre des étapes d’évaluation limitent encore la reproductibilité des résultats.", "Las rutas locales y el orden de las etapas de evaluación aún limitan la reproducibilidad.")],
        metrics: [{ value: "08", label: tri("pipeline stages", "étapes pipeline", "etapas del pipeline") }, { value: "02", label: tri("orchestrated pipelines", "pipelines orchestrés", "pipelines orquestados") }, { value: "Review", label: tri("pending for evaluation metrics", "des résultats en attente", "de las métricas pendiente") }],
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
        tagline: tri("Pick a film and discover five similar titles based on their plots and metadata, with posters from TMDB.", "Choisissez un film pour en découvrir cinq autres aux intrigues et caractéristiques proches, avec leurs affiches TMDB.", "Elige una película y descubre otras cinco con argumentos y características similares, con carteles de TMDB."),
        challenge: tri("Movie catalogues are overwhelming. A user who names one film should immediately receive recognizable, explainable alternatives.", "Les catalogues sont immenses. À partir d’un film, l’utilisateur doit obtenir immédiatement des alternatives compréhensibles.", "Los catálogos son enormes. A partir de una película, el usuario necesita alternativas claras al instante."),
        solution: tri("The notebook combines movie metadata into text tags, vectorizes them with CountVectorizer, calculates cosine similarity, and stores a matrix consumed by the Streamlit app.", "Le notebook combine les métadonnées en tags, les vectorise avec CountVectorizer, calcule la similarité cosinus et fournit la matrice à Streamlit.", "El notebook combina metadatos en etiquetas, vectoriza con CountVectorizer, calcula similitud coseno y entrega la matriz a Streamlit."),
        value: tri("A single film is enough to start exploring the catalogue. The recommendations work without a viewing history or a user profile.", "Un seul titre suffit pour explorer le catalogue, sans compte ni historique de visionnage.", "Basta un título para explorar el catálogo sin crear un perfil ni aportar un historial de visualización."),
        contribution: tri("I converted film descriptions into vectors, computed cosine similarities and built a Svelte carousel with TMDB posters for the Streamlit app.", "J’ai vectorisé les descriptions des films, calculé les similarités cosinus et créé un carrousel Svelte avec les affiches TMDB dans l’application Streamlit.", "Convertí las descripciones en vectores, calculé la similitud del coseno y creé un carrusel de Svelte con carteles de TMDB para la aplicación Streamlit."),
        flow: [
            { title: tri("Prepare metadata", "Préparer les métadonnées", "Preparar metadatos"), detail: tri("Combine genres, keywords, cast and overview into searchable tags", "Combiner genres, mots-clés, casting et résumé", "Combinar géneros, palabras, reparto y resumen") },
            { title: tri("Vectorize", "Vectoriser", "Vectorizar"), detail: tri("CountVectorizer turns film descriptions into comparable vectors", "CountVectorizer transforme les descriptions en vecteurs", "CountVectorizer convierte descripciones en vectores") },
            { title: tri("Compare", "Comparer", "Comparar"), detail: tri("Cosine similarity scores how close every pair of films is", "La similarité cosinus mesure la proximité", "La similitud coseno mide la cercanía") },
            { title: tri("Select five", "Choisir cinq", "Elegir cinco"), detail: tri("The five closest similar films become the recommendation set", "Les cinq films les plus proches deviennent les recommandations", "Las cinco películas similares más cercanas forman las recomendaciones") },
            { title: tri("Enrich the view", "Enrichir la vue", "Enriquecer la vista"), detail: tri("TMDB supplies posters while Streamlit presents the result", "TMDB fournit les affiches et Streamlit le résultat", "TMDB aporta pósteres y Streamlit presenta el resultado") }
        ],
        highlights: [tri("Recommendations use content similarity, without collaborative filtering or SVD.", "Les recommandations reposent sur la similarité des contenus, sans filtrage collaboratif ni SVD.", "Las recomendaciones se basan en la similitud de contenidos, sin filtrado colaborativo ni SVD."), tri("Poster requests are cached and include timeout/error fallbacks.", "Les affiches sont mises en cache avec gestion des erreurs.", "Los pósteres se cachean con gestión de errores."), tri("A custom Svelte component adds an interactive recommendation carousel.", "Un composant Svelte ajoute un carousel interactif.", "Un componente Svelte añade un carrusel interactivo.")],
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
        tagline: tri("A school portal for grades, attendance and notifications with separate access for teachers, students, parents and directors.", "Un portail de suivi des notes, des absences et des notifications avec des accès distincts pour les enseignants, les élèves, les parents et la direction.", "Un portal de calificaciones, asistencia y avisos con acceso diferenciado para docentes, estudiantes, familias y dirección."),
        challenge: tri("Grades and attendance become unreliable when they are split across files, messages and role-specific processes.", "Notes et absences deviennent peu fiables lorsqu’elles sont dispersées entre fichiers, messages et processus.", "Notas y asistencia pierden fiabilidad cuando están dispersas en archivos, mensajes y procesos."),
        solution: tri("Laravel centralizes users, classes, subjects, grades, attendance and notifications, with separate director, teacher, student and parent permissions and dashboards.", "Laravel centralise utilisateurs, classes, matières, notes, absences et notifications avec quatre rôles et dashboards dédiés.", "Laravel centraliza usuarios, clases, asignaturas, notas, asistencia y notificaciones con cuatro roles y dashboards."),
        value: tri("Teachers record grades and absences in one place. Parents can follow their children’s updates while school staff retain control of the records.", "Les enseignants saisissent les notes et les absences au même endroit. Les parents suivent les mises à jour de leurs enfants sans pouvoir modifier les dossiers.", "Los docentes registran notas y ausencias en un solo lugar. Las familias pueden seguir las novedades de sus hijos sin editar sus expedientes."),
        contribution: tri("I built the Laravel data models, migrations, controllers and access rules, along with notifications and responsive Blade and Tailwind pages.", "J’ai développé les modèles de données, migrations et contrôleurs Laravel, les règles d’accès, les notifications et les pages adaptatives avec Blade et Tailwind.", "Desarrollé los modelos, las migraciones, los controladores y los permisos en Laravel, además de las notificaciones y las páginas adaptables con Blade y Tailwind."),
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
        tagline: tri("A custom Shopify storefront with configurable collections, product galleries, predictive search and cart interactions.", "Une boutique Shopify personnalisable avec collections, galeries de produits, recherche prédictive et panier interactif.", "Una tienda de Shopify con colecciones configurables, galerías de productos, búsqueda predictiva y carrito interactivo."),
        challenge: tri("A commerce theme must let non-developers assemble pages while keeping search, variants, media, pricing and cart interactions consistent.", "Un thème e-commerce doit permettre aux équipes de composer les pages tout en gardant recherche, variantes, médias, prix et panier cohérents.", "Un tema de comercio debe permitir crear páginas manteniendo búsqueda, variantes, medios, precios y carrito consistentes."),
        solution: tri("The project extends Shopify’s Dawn foundation with configurable Liquid sections, collection layouts, promotional tickers, testimonials, product media, predictive search and cart interactions.", "Le projet étend Dawn avec sections Liquid configurables, collections, tickers, témoignages, médias produit, recherche prédictive et panier.", "El proyecto extiende Dawn con secciones Liquid, colecciones, tickers, testimonios, medios, búsqueda predictiva y carrito."),
        value: tri("Store managers can rearrange merchandising sections in Shopify’s theme editor while keeping the native catalogue and checkout.", "Les responsables de boutique peuvent réorganiser les sections dans l’éditeur Shopify tout en conservant le catalogue et le paiement natifs.", "Los responsables de la tienda pueden reorganizar las secciones en el editor de Shopify y conservar el catálogo y el pago nativos."),
        contribution: tri("I customized Shopify Dawn with responsive Liquid sections for featured collections, product media, promotions and testimonials.", "J’ai adapté le thème Shopify Dawn avec des sections Liquid pour les collections à la une, les galeries produit, les promotions et les avis clients.", "Personalicé Shopify Dawn con secciones de Liquid adaptables para colecciones destacadas, galerías de productos, promociones y testimonios."),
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
