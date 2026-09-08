"""Build consistent, ATS-friendly portfolio resumes in English, French and Spanish.

Run from the portfolio root with: python cv/build_resumes.py
The generated PDFs deliberately use only text labels (rather than decorative icons)
so contact details remain readable to applicant tracking systems.
"""

from html import escape
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import HRFlowable, KeepTogether, Paragraph, SimpleDocTemplate


ROOT = Path(__file__).resolve().parent
NAVY = colors.HexColor("#102B46")
BLUE = colors.HexColor("#2166B1")
TEXT = colors.HexColor("#252B33")
MUTED = colors.HexColor("#647080")
RULE = colors.HexColor("#B8C8DB")


RESUMES = {
    "en": {
        "file": "amine_abarghaz_cv_en.pdf",
        "title": "AI Engineer | RAG, recommendation systems and computer vision",
        "contact": "Phone: +212 675 486802  |  Email: amine17abrghaze@gmail.com  |  Casablanca, Morocco",
        "links": "LinkedIn: linkedin.com/in/amine-abarghaz-670243256  |  GitHub: github.com/abrghaze  |  Portfolio: abrghaze.github.io/portfolio",
        "profile": "AI Engineer focused on document automation, recommendation systems and computer vision. I build AI applications from data preparation and retrieval to Python APIs and usable interfaces, with attention to confidentiality, traceability and clear system behavior.",
        "experience": [
            ("AI Engineer - Final-Year Internship", "TESSI, Oujda", "Feb. 2026 - Aug. 2026", [
                "Built a local LangGraph multi-agent application for document analysis and integration deliverables, using Ollama-hosted LLMs to protect confidential data.",
                "Designed a RAG workflow for extraction, chunking, contextual retrieval and generation across business and technical documents.",
                "Developed modular Python/FastAPI and React/TypeScript services with validation, logging and a processing-monitoring interface.",
            ]),
            ("Data Engineer & Data Scientist", "TE Connectivity", "Jul. 2025 - Sep. 2025", [
                "Implemented automated ETL pipelines for HR-data collection and cleaning with Python, Pandas and Airflow.",
                "Designed a PostgreSQL data warehouse and profile-recommendation algorithms with scikit-learn.",
            ]),
            ("Data Analyst & BI", "Northern Development Agency", "Jul. 2024 - Aug. 2024", [
                "Structured a decision-support data warehouse, migrated data with Talend, Python and SQL, and built Power BI / DAX reporting.",
            ]),
        ],
        "skills": [
            ("Applied AI", "Python, scikit-learn, YOLOv8, PyTorch, computer vision"),
            ("Generative AI", "LangGraph, RAG, Ollama, LLM workflows, vector retrieval"),
            ("Recommendation", "FashionSigLIP, embeddings, pgvector, HNSW, cosine similarity"),
            ("Data & delivery", "Pandas, SQL, PostgreSQL, Airflow, FastAPI, Docker, Git"),
            ("Interfaces", "React, React Native, Expo, TypeScript"),
            ("Languages", "Arabic (native), French (fluent), English (professional)"),
        ],
        "projects": [
            ("SwipeWear - Visual fashion recommendation", "Collaborative product | 2026", "Built the AI/backend architecture around FashionSigLIP image embeddings, pgvector/HNSW retrieval, preference updates and a React Native/Expo experience that adapts to swipe feedback."),
            ("Car Damage Detection", "Computer vision prototype | 2025", "Developed a YOLOv8 segmentation workflow for six vehicle-damage classes with a FastAPI inference API and React inspection interface. The output reports class, confidence and visible mask area; it does not estimate repair cost."),
            ("EventAlpha", "Event intelligence research foundation | 2026", "Built traceable event-ingestion, evidence, versioning, replay and deterministic risk-control foundations with FastAPI, PostgreSQL and Next.js. The work is for research and explicitly does not enable live trading."),
        ],
        "certifications": "Google Advanced Data Analytics Professional Certificate | Oracle: Data Science Professional, AI Vector Search Professional, Generative AI Professional, Cloud Infrastructure Certified DevOps Professional",
        "education": "Engineering Degree - AI & Information Systems | National School of Applied Sciences of Oujda (ENSAO) | 2021 - 2026",
    },
    "fr": {
        "file": "amine_abarghaz_cv_fr.pdf",
        "title": "Ingenieur IA | RAG, systemes de recommandation et vision par ordinateur",
        "contact": "Telephone : +212 675 486802  |  E-mail : amine17abrghaze@gmail.com  |  Casablanca, Maroc",
        "links": "LinkedIn : linkedin.com/in/amine-abarghaz-670243256  |  GitHub : github.com/abrghaze  |  Portfolio : abrghaze.github.io/portfolio",
        "profile": "Ingenieur IA axe sur l'automatisation documentaire, les systemes de recommandation et la vision par ordinateur. Je construis des applications IA de la preparation des donnees et du retrieval jusqu'aux API Python et interfaces utiles, avec une attention a la confidentialite, la tracabilite et la clarte du comportement systeme.",
        "experience": [
            ("Ingenieur IA - Stage de fin d'etudes", "TESSI, Oujda", "Fevr. 2026 - Aout 2026", [
                "Construction d'une application multi-agents locale avec LangGraph pour l'analyse documentaire et les livrables d'integration, avec des LLM executes par Ollama pour proteger les donnees confidentielles.",
                "Conception d'un workflow RAG couvrant extraction, decoupage, retrieval contextuel et generation sur des documents metier et techniques.",
                "Developpement de services modulaires Python/FastAPI et React/TypeScript avec validation, journalisation et interface de suivi des traitements.",
            ]),
            ("Data Engineer & Data Scientist", "TE Connectivity", "Juil. 2025 - Sept. 2025", [
                "Mise en place de pipelines ETL automatises pour la collecte et le nettoyage de donnees RH avec Python, Pandas et Airflow.",
                "Conception d'un data warehouse PostgreSQL et d'algorithmes de recommandation de profils avec scikit-learn.",
            ]),
            ("Data Analyst & BI", "Agence de Developpement du Nord", "Juil. 2024 - Aout 2024", [
                "Structuration d'un entrepot decisionnel, migration de donnees avec Talend, Python et SQL, puis creation de rapports Power BI / DAX.",
            ]),
        ],
        "skills": [
            ("IA appliquee", "Python, scikit-learn, YOLOv8, PyTorch, vision par ordinateur"),
            ("IA generative", "LangGraph, RAG, Ollama, workflows LLM, retrieval vectoriel"),
            ("Recommandation", "FashionSigLIP, embeddings, pgvector, HNSW, similarite cosinus"),
            ("Data & livraison", "Pandas, SQL, PostgreSQL, Airflow, FastAPI, Docker, Git"),
            ("Interfaces", "React, React Native, Expo, TypeScript"),
            ("Langues", "Arabe (natif), francais (courant), anglais (professionnel)"),
        ],
        "projects": [
            ("SwipeWear - Recommandation visuelle de mode", "Produit collaboratif | 2026", "Architecture IA/backend autour des embeddings d'images FashionSigLIP, du retrieval pgvector/HNSW, de la mise a jour des preferences et d'une experience React Native/Expo adaptee aux swipes."),
            ("Detection de degats automobiles", "Prototype de vision par ordinateur | 2025", "Developpement d'un workflow de segmentation YOLOv8 pour six classes de degats, avec API FastAPI et interface React d'inspection. Le resultat indique classe, confiance et surface visible ; il n'estime pas le cout de reparation."),
            ("EventAlpha", "Fondation de recherche en intelligence evenementielle | 2026", "Construction de fondations tracables d'ingestion d'evenements, preuves, versioning, replay et controles de risque deterministes avec FastAPI, PostgreSQL et Next.js. Le projet reste oriente recherche et ne permet pas de trading reel."),
        ],
        "certifications": "Google Advanced Data Analytics Professional Certificate | Oracle : Data Science Professional, AI Vector Search Professional, Generative AI Professional, Cloud Infrastructure Certified DevOps Professional",
        "education": "Diplome d'ingenieur - IA & Systemes d'Information | Ecole Nationale des Sciences Appliquees d'Oujda (ENSAO) | 2021 - 2026",
    },
    "es": {
        "file": "amine_abarghaz_cv_es.pdf",
        "title": "Ingeniero de IA | RAG, sistemas de recomendacion y vision por computador",
        "contact": "Telefono: +212 675 486802  |  Email: amine17abrghaze@gmail.com  |  Casablanca, Marruecos",
        "links": "LinkedIn: linkedin.com/in/amine-abarghaz-670243256  |  GitHub: github.com/abrghaze  |  Portafolio: abrghaze.github.io/portfolio",
        "profile": "Ingeniero de IA centrado en automatizacion documental, sistemas de recomendacion y vision por computador. Construyo aplicaciones de IA desde la preparacion de datos y la recuperacion hasta APIs Python e interfaces utiles, con atencion a la confidencialidad, la trazabilidad y un comportamiento claro del sistema.",
        "experience": [
            ("Ingeniero de IA - Practicas de fin de carrera", "TESSI, Oujda", "Feb. 2026 - Ago. 2026", [
                "Construccion de una aplicacion local multiagente con LangGraph para analisis documental y entregables de integracion, con LLM ejecutados mediante Ollama para proteger datos confidenciales.",
                "Diseno de un flujo RAG de extraccion, segmentacion, recuperacion contextual y generacion para documentos tecnicos y de negocio.",
                "Desarrollo de servicios modulares Python/FastAPI y React/TypeScript con validacion, registro e interfaz de seguimiento de procesos.",
            ]),
            ("Ingeniero de Datos & Cientifico de Datos", "TE Connectivity", "Jul. 2025 - Sep. 2025", [
                "Implementacion de pipelines ETL automatizados para recopilar y limpiar datos de RR. HH. con Python, Pandas y Airflow.",
                "Diseno de un data warehouse PostgreSQL y algoritmos de recomendacion de perfiles con scikit-learn.",
            ]),
            ("Analista de Datos & BI", "Agencia de Desarrollo del Norte", "Jul. 2024 - Ago. 2024", [
                "Estructuracion de un almacen de datos para decision, migracion con Talend, Python y SQL, y creacion de informes Power BI / DAX.",
            ]),
        ],
        "skills": [
            ("IA aplicada", "Python, scikit-learn, YOLOv8, PyTorch, vision por computador"),
            ("IA generativa", "LangGraph, RAG, Ollama, flujos LLM, recuperacion vectorial"),
            ("Recomendacion", "FashionSigLIP, embeddings, pgvector, HNSW, similitud coseno"),
            ("Datos y entrega", "Pandas, SQL, PostgreSQL, Airflow, FastAPI, Docker, Git"),
            ("Interfaces", "React, React Native, Expo, TypeScript"),
            ("Idiomas", "Arabe (nativo), frances (fluido), ingles (profesional)"),
        ],
        "projects": [
            ("SwipeWear - Recomendacion visual de moda", "Producto colaborativo | 2026", "Arquitectura de IA/backend con embeddings de imagen FashionSigLIP, recuperacion pgvector/HNSW, actualizacion de preferencias y una experiencia React Native/Expo que se adapta a los swipes."),
            ("Deteccion de danos en vehiculos", "Prototipo de vision por computador | 2025", "Desarrollo de un flujo de segmentacion YOLOv8 para seis clases de dano, con API FastAPI e interfaz React de inspeccion. La salida informa clase, confianza y area visible; no estima coste de reparacion."),
            ("EventAlpha", "Base de investigacion de inteligencia de eventos | 2026", "Construccion de bases trazables de ingesta de eventos, evidencia, versionado, replay y controles de riesgo deterministas con FastAPI, PostgreSQL y Next.js. El proyecto es de investigacion y no permite trading en vivo."),
        ],
        "certifications": "Google Advanced Data Analytics Professional Certificate | Oracle: Data Science Professional, AI Vector Search Professional, Generative AI Professional, Cloud Infrastructure Certified DevOps Professional",
        "education": "Titulo de Ingenieria - IA y Sistemas de Informacion | Escuela Nacional de Ciencias Aplicadas de Oujda (ENSAO) | 2021 - 2026",
    },
}


def make_styles():
    styles = getSampleStyleSheet()
    return {
        "name": ParagraphStyle("name", parent=styles["Normal"], fontName="Helvetica-Bold", fontSize=22, leading=25, textColor=NAVY, alignment=TA_CENTER, spaceAfter=2),
        "title": ParagraphStyle("title", parent=styles["Normal"], fontName="Helvetica-Bold", fontSize=9.5, leading=12, textColor=BLUE, alignment=TA_CENTER, spaceAfter=5),
        "contact": ParagraphStyle("contact", parent=styles["Normal"], fontName="Helvetica", fontSize=7.7, leading=10, textColor=TEXT, alignment=TA_CENTER),
        "link": ParagraphStyle("link", parent=styles["Normal"], fontName="Helvetica", fontSize=7.2, leading=9, textColor=BLUE, alignment=TA_CENTER, spaceAfter=5),
        "section": ParagraphStyle("section", parent=styles["Normal"], fontName="Helvetica-Bold", fontSize=9.2, leading=11, textColor=NAVY, spaceBefore=4, spaceAfter=2),
        "body": ParagraphStyle("body", parent=styles["Normal"], fontName="Helvetica", fontSize=7.8, leading=10.1, textColor=TEXT, spaceAfter=2),
        "entry": ParagraphStyle("entry", parent=styles["Normal"], fontName="Helvetica", fontSize=7.8, leading=9.6, textColor=TEXT, spaceAfter=1),
        "bullet": ParagraphStyle("bullet", parent=styles["Normal"], fontName="Helvetica", fontSize=7.55, leading=9.4, textColor=TEXT, leftIndent=8, firstLineIndent=-5, spaceAfter=0.5),
        "skills": ParagraphStyle("skills", parent=styles["Normal"], fontName="Helvetica", fontSize=7.55, leading=9.6, textColor=TEXT, spaceAfter=1.2),
        "project": ParagraphStyle("project", parent=styles["Normal"], fontName="Helvetica", fontSize=7.65, leading=9.7, textColor=TEXT, spaceAfter=1.5),
    }


def section(story, label, styles):
    story.append(Paragraph(escape(label.upper()), styles["section"]))
    story.append(HRFlowable(width="100%", thickness=0.55, color=RULE, spaceBefore=0, spaceAfter=2))


def build_resume(language, data):
    output = ROOT / data["file"]
    doc = SimpleDocTemplate(
        str(output),
        pagesize=A4,
        leftMargin=15 * mm,
        rightMargin=15 * mm,
        topMargin=12 * mm,
        bottomMargin=11 * mm,
        title=f"Amine Abarghaz - {data['title']}",
        author="Amine Abarghaz",
    )
    styles = make_styles()
    story = [
        Paragraph("AMINE ABARGHAZ", styles["name"]),
        Paragraph(escape(data["title"]), styles["title"]),
        Paragraph(escape(data["contact"]), styles["contact"]),
        Paragraph(escape(data["links"]), styles["link"]),
    ]

    section(story, {"en": "Profile", "fr": "Profil", "es": "Perfil"}[language], styles)
    story.append(Paragraph(escape(data["profile"]), styles["body"]))

    section(story, {"en": "Professional experience", "fr": "Experiences professionnelles", "es": "Experiencia profesional"}[language], styles)
    for role, company, dates, bullets in data["experience"]:
        heading = f"<b>{escape(role)}</b> <font color='#647080'>| {escape(company)} | {escape(dates)}</font>"
        entry = [Paragraph(heading, styles["entry"])]
        entry.extend(Paragraph(f"&bull; {escape(bullet)}", styles["bullet"]) for bullet in bullets)
        story.append(KeepTogether(entry))

    section(story, {"en": "Key skills", "fr": "Competences cles", "es": "Competencias clave"}[language], styles)
    for label, details in data["skills"]:
        story.append(Paragraph(f"<b>{escape(label)}:</b> {escape(details)}", styles["skills"]))

    section(story, {"en": "Selected projects", "fr": "Projets selectionnes", "es": "Proyectos seleccionados"}[language], styles)
    for title, type_and_year, description in data["projects"]:
        text = f"<b>{escape(title)}</b> <font color='#2166B1'>| {escape(type_and_year)}</font><br/>{escape(description)}"
        story.append(Paragraph(text, styles["project"]))

    section(story, {"en": "Certifications", "fr": "Certifications", "es": "Certificaciones"}[language], styles)
    story.append(Paragraph(escape(data["certifications"]), styles["body"]))

    section(story, {"en": "Education", "fr": "Formation", "es": "Formacion"}[language], styles)
    story.append(Paragraph(escape(data["education"]), styles["body"]))

    doc.build(story)
    return output


if __name__ == "__main__":
    for language, resume in RESUMES.items():
        pdf = build_resume(language, resume)
        print(pdf.name)
