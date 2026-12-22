"""Generate only the Spanish portfolio résumé with ReportLab.

From the portfolio root, run: python cv/build_resumes.py

French and English use the approved, photo-based LaTeX exports. When updating
them, copy the non-ATS AI Engineering PDFs directly, preserving the public paths:
    Amine_Abarghaz_Ingenieur_IA_FR.pdf  -> cv/amine_abarghaz_cv_fr.pdf
    Amine_Abarghaz_AI_Engineer_EN.pdf   -> cv/amine_abarghaz_cv_en.pdf
"""

from html import escape
from io import BytesIO
from pathlib import Path

from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import HRFlowable, KeepTogether, Paragraph, SimpleDocTemplate


OUTPUT = Path(__file__).resolve().with_name("amine_abarghaz_cv_es.pdf")
NAVY = "#102B46"
BLUE = "#2166B1"
TEXT = "#252B33"
MUTED = "#506279"
RULE = "#B8C8DB"

TITLE = "Ingeniero de IA | IA generativa, sistemas de recomendación y análisis predictivo"
PROFILE = (
    "Soy ingeniero en sistemas de información y desarrollo aplicaciones de inteligencia artificial en Python. "
    "En Tessi diseñé un asistente multiagente que utiliza modelos de lenguaje locales para convertir "
    "especificaciones funcionales confidenciales en escenarios de prueba."
)

EXPERIENCE = [
    (
        "Ingeniero de IA en prácticas - Proyecto de fin de carrera",
        "Tessi, Oujda",
        "feb. 2026 - ago. 2026",
        [
            "Desarrollé Smart DI, un sistema multiagente que genera planes de pruebas y matrices de transferencia "
            "de archivos a partir de las especificaciones de los clientes.",
            "Diseñé un flujo de generación aumentada por recuperación (RAG) que segmenta documentos y recupera "
            "los fragmentos relevantes para cada tarea.",
            "Automaticé la clasificación de las reglas de facturación y coordiné los agentes con LangGraph. "
            "Ejecuté los modelos de lenguaje con Ollama en local para proteger la información del cliente.",
            "Desarrollé una API REST con FastAPI y una interfaz en React y TypeScript para supervisar los procesos, "
            "consultar registros y validar los documentos generados.",
            "Comprobé la coherencia de las facturas XML y de las plantillas JRXML antes de la revisión funcional.",
        ],
    ),
    (
        "Ingeniero y científico de datos",
        "TE Connectivity",
        "jul. 2025 - sept. 2025",
        [
            "Automaticé la recopilación, limpieza y validación de datos de recursos humanos con Python y pandas "
            "mediante procesos ETL orquestados con Apache Airflow.",
            "Diseñé un almacén de datos en PostgreSQL para comparar las competencias de cada empleado con los "
            "requisitos de los puestos e identificar las diferencias.",
            "Creé un motor de recomendación con scikit-learn para identificar los perfiles más adecuados para cada puesto.",
        ],
    ),
    (
        "Analista de datos e inteligencia de negocio",
        "Agencia de Desarrollo del Norte",
        "jul. 2024 - ago. 2024",
        [
            "Recogí las necesidades de información de los equipos y consolidé los datos de los proyectos con Talend y SQL.",
            "Creé medidas DAX y paneles de Power BI para comparar los presupuestos y seguir el avance de los proyectos.",
        ],
    ),
]

SKILLS = [
    ("IA generativa", "Modelos de lenguaje locales, LangGraph, Ollama, RAG, sistemas multiagente"),
    ("Aprendizaje automático", "Python, scikit-learn, TensorFlow, LSTM, Prophet, series temporales"),
    ("Búsqueda vectorial", "Embeddings, pgvector, HNSW, similitud del coseno, FashionSigLIP"),
    ("Ingeniería de datos", "SQL, PostgreSQL, pandas, procesos ETL, Apache Airflow, Talend"),
    ("Desarrollo y MLOps", "FastAPI, React, TypeScript, ZenML, MLflow, Docker, Git"),
    ("Idiomas", "Árabe (nativo), francés (profesional), inglés (profesional)"),
]

PROJECTS = [
    (
        "SwipeWear",
        "Recomendación visual de prendas",
        2026,
        "https://github.com/hamza-bouda/SwipeWear",
        "Diseñé un motor que codifica imágenes con FashionSigLIP y busca prendas similares mediante un índice HNSW "
        "en pgvector. El sistema ajusta el orden de los resultados según el presupuesto y las preferencias del usuario.",
    ),
    (
        "Smart Supply Chain",
        "Previsión de la demanda por producto",
        2025,
        "https://github.com/abrghaze/Smart-Supply-Chain",
        "Extraje las ventas de Odoo mediante XML-RPC y preparé las series temporales por producto. En este prototipo "
        "entrené una red LSTM con TensorFlow para estimar la demanda a corto plazo y usé Prophet para modelar la estacionalidad.",
    ),
    (
        "House Price Prediction",
        "Estimación del precio de la vivienda",
        2025,
        "https://github.com/abrghaze/house_prices_predictor",
        "Orquesté la preparación de los datos y el entrenamiento de un modelo de regresión lineal con ZenML. Integré "
        "MLflow para registrar los experimentos y ejecutar predicciones por lotes en local.",
    ),
]

CERTIFICATIONS = [
    ("Google", [
        ("Business Intelligence", "https://www.coursera.org/account/accomplishments/specialization/06N8DL61KQ0R"),
        ("Advanced Data Analytics", "https://www.coursera.org/account/accomplishments/specialization/1PYMOR73Y5DI"),
    ]),
    ("Oracle", [
        ("Analytics Cloud Professional", "https://catalog-education.oracle.com/pls/certview/sharebadge?id=B7AEA2BC97CA128D3C6896674CD42984612FA84A0653E87D237BEE8334B1A3BB"),
        ("OCI DevOps Professional", "https://catalog-education.oracle.com/pls/certview/sharebadge?id=E573188067EDCC83E15BFA824F4B829B0E18C04FB5DD8B21B31B7119C2D5E2BF"),
        ("Generative AI Professional", "https://catalog-education.oracle.com/pls/certview/sharebadge?id=4A6BF7FCCB4D2A9C3913F2A4180DCD7F23CDF5E13E7D49B9A9EDA3BFFB81729A"),
    ]),
    ("", [
        ("Data Science Professional", "https://catalog-education.oracle.com/pls/certview/sharebadge?id=43D88AC432E72C91C1E42A343AB68198551BEC60AA85C4DAAC97A88EE7ACB98E"),
        ("AI Vector Search Professional", "https://catalog-education.oracle.com/pls/certview/sharebadge?id=74216642D4F0E255CE1F8CC50758461A73760751FB3CDB46701CDBA3AAFFA207"),
    ]),
    ("Salesforce", [
        ("Sales Operations", "https://www.coursera.org/account/accomplishments/specialization/GPO5ZPKPLAK5"),
    ]),
]


def font(name, size, leading, *, bold=False, color=TEXT, **kwargs):
    return ParagraphStyle(
        name, fontName="Helvetica-Bold" if bold else "Helvetica",
        fontSize=size, leading=leading, textColor=color, **kwargs,
    )


def link(text, url):
    return f'<a href="{escape(url)}" color="{BLUE}">{escape(text)}</a>'


def build_spanish():
    # Render in memory so a second page cannot replace the approved single-page PDF.
    buffer = BytesIO()
    doc = SimpleDocTemplate(
        buffer, pagesize=A4, invariant=1, leftMargin=15 * mm, rightMargin=15 * mm,
        topMargin=11 * mm, bottomMargin=10 * mm, title=f"Amine Abarghaz - {TITLE}",
        author="Amine Abarghaz", lang="es",
    )
    name = font("name", 22, 25, bold=True, color=NAVY, alignment=TA_CENTER, spaceAfter=2)
    title = font("title", 10.5, 13, bold=True, color=BLUE, alignment=TA_CENTER, spaceAfter=4)
    contact = font("contact", 9, 12, alignment=TA_CENTER)
    profiles = font("profiles", 8.5, 12, alignment=TA_CENTER)
    heading = font("heading", 10, 13, bold=True, color=NAVY, spaceBefore=6, spaceAfter=1)
    body = font("body", 9, 11.5, spaceAfter=2)
    entry = font("entry", 9.1, 12, spaceAfter=1.5, spaceBefore=3)
    bullet = font("bullet", 9, 11.5, leftIndent=9, firstLineIndent=-5.5, spaceAfter=1.5)
    email = "amine17abrghaze@gmail.com"
    contact_line = " &nbsp; | &nbsp; ".join([
        link("+212 675 486 802", "tel:+212675486802"),
        link(email, "mailto:" + email),
        "Casablanca, Marruecos",
    ])
    profile_line = " &nbsp; | &nbsp; ".join([
        link("linkedin.com/in/amine-abarghaz-670243256", "https://www.linkedin.com/in/amine-abarghaz-670243256/"),
        link("github.com/abrghaze", "https://github.com/abrghaze"),
        link("abrghaze.github.io/portfolio", "https://abrghaze.github.io/portfolio/"),
    ])
    story = [
        Paragraph("AMINE ABARGHAZ", name),
        Paragraph(escape(TITLE), title),
        Paragraph(contact_line, contact),
        Paragraph(profile_line, profiles),
    ]

    def section(label):
        story.append(Paragraph(label.upper(), heading))
        story.append(HRFlowable(width="100%", thickness=0.6, color=RULE, spaceAfter=3))

    section("Perfil")
    story.append(Paragraph(PROFILE, body))
    section("Experiencia profesional")
    for role, company, dates, details in EXPERIENCE:
        label = f"<b>{role}</b> <font color='{MUTED}'>| {company} | {dates}</font>"
        group = [Paragraph(label, entry)]
        group.extend(Paragraph(f"- {line}", bullet) for line in details)
        story.append(KeepTogether(group))

    section("Competencias clave")
    for field, value in SKILLS:
        story.append(Paragraph(f"<b>{field}</b> &nbsp; {value}", body))

    section("Proyectos personales")
    for project, field, year, url, details in PROJECTS:
        label = f"<b>{link(project, url)}</b> <font color='{MUTED}'>| {field} | {year}</font>"
        story.extend([Paragraph(label, entry), Paragraph(details, body)])

    section("Certificaciones")
    continuation = font("continuation", 9, 11.5, leftIndent=34, spaceAfter=2)
    for issuer, credentials in CERTIFICATIONS:
        links = " &nbsp; | &nbsp; ".join(link(label, url) for label, url in credentials)
        if issuer:
            story.append(Paragraph(f"<b>{issuer}</b> &nbsp; {links}", body))
        else:
            story.append(Paragraph(links, continuation))

    section("Formación")
    story.append(Paragraph(
        "<b>Diploma de Ingeniería en Gestión y Gobernanza de los Sistemas de Información (MGSI)</b><br/>"
        "Escuela Nacional de Ciencias Aplicadas de Oujda (ENSAO) | 2021 - 2026", body,
    ))
    story.append(Paragraph(
        "<b>Bachillerato en Ciencias Físicas con mención de sobresaliente</b> | Lycée Ali Ben Berry, Taza | 2021", body,
    ))

    doc.build(story)
    if doc.page != 1:
        raise ValueError(f"Expected a one-page Spanish résumé, got {doc.page} pages")
    return buffer.getvalue()


if __name__ == "__main__":
    OUTPUT.write_bytes(build_spanish())
    print(OUTPUT.name)
