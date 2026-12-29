"""Genera el CV de Franco Villagra en español y en inglés, cada uno en dos versiones: con contacto (portfolio) y sin
contacto (Workana). Uso: build_cv.py ES_CONTACTO ES_WORKANA [EN_CONTACTO EN_WORKANA]"""
import sys
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY
from reportlab.lib.colors import HexColor
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.platypus.flowables import HRFlowable
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

F = "/usr/share/fonts/truetype/crosextra/"
pdfmetrics.registerFont(TTFont("Carlito", F + "Carlito-Regular.ttf"))
pdfmetrics.registerFont(TTFont("Carlito-Bold", F + "Carlito-Bold.ttf"))
pdfmetrics.registerFont(TTFont("Carlito-Italic", F + "Carlito-Italic.ttf"))
pdfmetrics.registerFont(TTFont("Carlito-BoldItalic", F + "Carlito-BoldItalic.ttf"))
from reportlab.pdfbase.pdfmetrics import registerFontFamily
registerFontFamily("Carlito", normal="Carlito", bold="Carlito-Bold", italic="Carlito-Italic", boldItalic="Carlito-BoldItalic")

BLUE = HexColor("#1F4E79")
LINK = "#2E75B6"
GRAY = HexColor("#555555")

base = ParagraphStyle("base", fontName="Carlito", fontSize=8.5, leading=10.2, alignment=TA_JUSTIFY, textColor=HexColor("#111111"))
name = ParagraphStyle("name", parent=base, fontName="Carlito-Bold", fontSize=20, leading=23, alignment=TA_CENTER, textColor=BLUE)
role = ParagraphStyle("role", parent=base, fontSize=11.5, leading=14, alignment=TA_CENTER)
tag = ParagraphStyle("tag", parent=base, fontName="Carlito-Italic", fontSize=9.4, leading=12, alignment=TA_CENTER, textColor=GRAY)
contact = ParagraphStyle("contact", parent=base, fontSize=8.2, leading=10.4, alignment=TA_CENTER, textColor=GRAY)
h = ParagraphStyle("h", parent=base, fontName="Carlito-Bold", fontSize=10.6, leading=13, textColor=BLUE, spaceBefore=3)
ph = ParagraphStyle("ph", parent=base, fontName="Carlito-Bold", fontSize=9.4, leading=11.6, textColor=BLUE, spaceBefore=3)
note = ParagraphStyle("note", parent=base, fontName="Carlito-Italic", textColor=GRAY)
item = ParagraphStyle("item", parent=base, spaceBefore=2)


def b(t):
    return f'<font color="#1F4E79"><b>{t}</b></font>'


def link(url, text=None):
    return f'<link href="https://{url}"><font color="{LINK}">{text or url}</font></link>'


def section(story, title):
    story.append(Paragraph(title, h))
    story.append(HRFlowable(width="100%", thickness=0.8, color=BLUE, spaceBefore=1, spaceAfter=3))


# Textos de cada idioma. El inglés es la traducción del español, sin datos nuevos.
PROJECTS = {
    "es": [
        ("Escáner de vulnerabilidades web", "Escáner de seguridad web pasivo", "web-vulnerability-scanner-red.vercel.app",
         "Revisa un sitio web desde afuera y avisa qué conviene corregir: analiza cabeceras de seguridad, cookies, certificado TLS (handshake real) e "
         "información expuesta. Se protege a sí mismo: defensa contra SSRF en varias capas, límites de uso y consentimiento explícito antes de cada "
         "escaneo. 218 pruebas automáticas y CI con GitHub Actions.",
         "Next.js + TypeScript, Vitest, GitHub Actions."),
        ("Mapa de superficie de ataque", "Reconocimiento automatizado de sitios", None,
         "Mapea qué partes de un sitio están expuestas en Internet, y solo si su dueño lo autoriza: enumeración de subdominios (certificate "
         "transparency y DNS), escaneo de puertos TCP asíncrono, huellas HTTP/TLS y motor de hallazgos por severidad. Exige verificar la propiedad "
         "del dominio (DNS TXT o archivo well-known) antes de escanear, registra cada acción en un log de auditoría y no permite que el motor "
         "llegue a redes internas (SSRF). 272 pruebas automáticas y CI que levanta todo con Docker Compose.",
         "Python/FastAPI, Next.js, PostgreSQL (Supabase), Docker."),
        ("Detector de ataques web", "Detección de ataques en registros de servidor", None,
         "Lee los registros de un servidor, detecta intentos de ataque y avisa en el momento (SIEM liviano de blue team): ingiere logs de acceso, "
         "detecta ataques con seis reglas en Python (fuerza bruta, SQLi, XSS, path traversal, user agents sospechosos y anomalías de tasa) y emite "
         "alertas a un dashboard en vivo con contadores de severidad, línea de tiempo, top de IPs atacantes y feed de alertas. API Key en la ingesta "
         "y JWT en el dashboard. 760 pruebas automáticas y CI que construye la imagen y la ejecuta sin root.",
         "Python/FastAPI, Redis Streams, WebSockets, Next.js, Recharts."),
        ("Login seguro", "Sistema de autenticación y control de acceso", None,
         "Controla quién puede entrar a una aplicación y qué puede hacer cada usuario (roles USER/ADMIN); desplegado en Vercel y Supabase. "
         "Tokens JWT de 15 minutos y refresh tokens rotativos y revocables, con cierre de sesión si se reutiliza uno ya canjeado; contraseñas con "
         "bcrypt, límite de intentos con Upstash Redis y cabeceras de seguridad (CSP, HSTS). Pruebas automáticas y CI con PostgreSQL real.",
         "Next.js + TypeScript, Prisma ORM sobre PostgreSQL (Supabase, con RLS activo), Vercel."),
    ],
    "en": [
        ("Web vulnerability scanner", "Passive web security scanner", "web-vulnerability-scanner-red.vercel.app",
         "Checks a website from the outside and flags what should be fixed: it analyzes security headers, cookies, the TLS certificate (real "
         "handshake) and exposed information. It protects itself: layered SSRF defense, rate limits and explicit consent before each scan. "
         "218 automated tests and CI with GitHub Actions.",
         "Next.js + TypeScript, Vitest, GitHub Actions."),
        ("Attack surface map", "Automated website reconnaissance", None,
         "Maps which parts of a website are exposed on the internet, and only with its owner's authorization: subdomain enumeration (certificate "
         "transparency and DNS), asynchronous TCP port scanning, HTTP/TLS fingerprinting and a findings engine by severity. It requires domain "
         "ownership verification (DNS TXT or a well-known file) before scanning, records every action in an audit log and prevents the engine "
         "from reaching internal networks (SSRF). 272 automated tests and CI that spins everything up with Docker Compose.",
         "Python/FastAPI, Next.js, PostgreSQL (Supabase), Docker."),
        ("Web attack detector", "Attack detection in server logs", None,
         "Reads a server's logs, detects attack attempts and alerts in real time (a lightweight blue team SIEM): it ingests access logs, detects "
         "attacks with six Python rules (brute force, SQLi, XSS, path traversal, suspicious user agents and rate anomalies) and sends alerts to a "
         "live dashboard with severity counters, a timeline, top attacking IPs and an alert feed. API key on ingestion and JWT on the dashboard. "
         "760 automated tests and CI that builds the image and runs it as non-root.",
         "Python/FastAPI, Redis Streams, WebSockets, Next.js, Recharts."),
        ("Secure login", "Authentication and access control system", None,
         "Controls who can access an application and what each user can do (USER/ADMIN roles); deployed on Vercel and Supabase. 15-minute JWT "
         "tokens and rotating, revocable refresh tokens, with sessions closed if an already used one is reused; passwords hashed with bcrypt, "
         "rate limiting with Upstash Redis and security headers (CSP, HSTS). Automated tests and CI against a real PostgreSQL database.",
         "Next.js + TypeScript, Prisma ORM on PostgreSQL (Supabase, with RLS enabled), Vercel."),
    ],
}

T = {
    "es": dict(
        subject="Pentester web y desarrollador full stack",
        role="Pentester web y desarrollador full stack",
        tagline="Construyo aplicaciones web seguras y herramientas de seguridad ofensiva y defensiva.",
        place="Buenos Aires · Remoto",
        place_workana="Buenos Aires, Argentina · Trabajo remoto",
        h_profile="PERFIL PROFESIONAL",
        profile="Pentester web y desarrollador full stack. Reviso la seguridad de apps web antes del lanzamiento y construyo herramientas ofensivas "
        "(escáner de vulnerabilidades, reconocimiento automatizado) y defensivas (detección de ataques y autenticación) con TypeScript/Next.js y "
        "Python/FastAPI. Practico pentesting web en PortSwigger Web Security Academy y reviso la seguridad de mis propios proyectos, "
        "corrigiendo y documentando los hallazgos. 8 años como auditor gubernamental.",
        h_services="SERVICIOS",
        s1_title="Revisión de seguridad de tu app web",
        s1=" antes del lanzamiento, para apps con Next.js, Supabase y Vercel: reviso código, configuración "
        "(incluidas las políticas RLS) y dependencias, y entrego en 7 días hábiles un informe priorizado con plan de corrección y una llamada de "
        "devolución de 30 minutos. Alcance escrito, acceso de solo lectura y NDA a pedido; pruebas en producción solo con autorización escrita.",
        s2_title="Desarrollo y corrección de apps web",
        s2=" con Next.js, React, TypeScript, Python/FastAPI y Supabase: nuevas funciones, integraciones con "
        "APIs, inicio de sesión y permisos, y arreglo de errores, con el código entregado en tu repositorio.",
        h_projects="PROYECTOS",
        proj_note="Código a pedido, bajo NDA. Detalle y demos en el portfolio: ",
        proj_note_workana="Código a pedido, bajo NDA. Demos disponibles a pedido.",
        portfolio_url="francoverse.fvillagra-dev.workers.dev",
        h_exp="EXPERIENCIA PROFESIONAL",
        exp1="Pentester web y desarrollador full stack", exp1_where=" — Freelance · <i>2026 – Presente</i>",
        exp1_text="Revisiones de seguridad y desarrollo de apps web por proyecto, en remoto.",
        exp2="Auditor gubernamental", exp2_where=" — Sector público · <i>2018 – Presente</i>",
        h_stack="STACK TÉCNICO",
        stack=[
            ("Lenguajes", "TypeScript, JavaScript, Python"),
            ("Frontend y Backend", "Next.js, React, Tailwind CSS · FastAPI, Node.js, APIs REST"),
            ("Seguridad", "OWASP Top 10, revisión de código y dependencias, políticas RLS, pentesting web (práctica en PortSwigger), reconocimiento y "
                          "enumeración, análisis de vulnerabilidades, prevención de SSRF, cabeceras de seguridad, JWT, hardening de APIs, análisis de logs"),
            ("Bases de datos", "PostgreSQL; nociones de MySQL y MongoDB"),
            ("Infraestructura y deploy", "Vercel, Railway, Supabase, Upstash (Redis), Cloudflare"),
            ("Herramientas", "Git/GitHub, GitHub Actions, Prisma ORM, Zod, Winston, Vitest"),
        ],
        h_edu="FORMACIÓN",
        edu=[
            "<b>Diplomatura en Desarrollo Full Stack</b> — Universidad Tecnológica Nacional (UTN) · Finalizada en 2023",
            "<b>Licenciatura en Ciberdefensa</b> — Facultad de Defensa Nacional (FADENA) · Iniciada en 2025, a distancia",
        ],
        h_certs="CERTIFICACIONES",
        certs=[
            "<b>Curso Universitario de Ciberseguridad (Módulo III) y Taller</b> — Facultad de Ingeniería del Ejército (UNDEF) · Finalizado en 2026",
            "<b>PortSwigger Web Security Academy</b> (pentesting web) — laboratorios prácticos para identificar vulnerabilidades web típicas "
            "(inyección SQL, XSS, CSRF, SSRF, fallas de autenticación y de control de acceso) y entender cómo prevenirlas",
        ],
        h_lang="IDIOMAS",
        lang_line=("Español:", "nativo", "Inglés:", "básico (lectura técnica y documentación)"),
    ),
    "en": dict(
        subject="Web pentester and full stack developer",
        role="Web pentester and full stack developer",
        tagline="I build secure web applications and offensive and defensive security tools.",
        place="Buenos Aires · Remote",
        place_workana="Buenos Aires, Argentina · Remote work",
        h_profile="PROFESSIONAL PROFILE",
        profile="Web pentester and full stack developer. I review the security of web apps before launch and build offensive tools "
        "(vulnerability scanner, automated reconnaissance) and defensive tools (attack detection and authentication) with TypeScript/Next.js and "
        "Python/FastAPI. I practice web pentesting on PortSwigger Web Security Academy and review the security of my own projects, "
        "fixing and documenting the findings. 8 years as a government auditor.",
        h_services="SERVICES",
        s1_title="Security review of your web app",
        s1=" before launch, for apps built with Next.js, Supabase and Vercel: I review code, configuration "
        "(including RLS policies) and dependencies, and deliver within 7 business days a prioritized report with a remediation plan and a "
        "30-minute debrief call. Written scope, read-only access and NDA on request; production testing only with written authorization.",
        s2_title="Web app development and fixes",
        s2=" with Next.js, React, TypeScript, Python/FastAPI and Supabase: new features, API integrations, "
        "sign-in and permissions, and bug fixes, with the code delivered to your repository.",
        h_projects="PROJECTS",
        proj_note="Code on request, under NDA. Details and demos on the portfolio: ",
        proj_note_workana="Code on request, under NDA. Demos available on request.",
        portfolio_url="francoverse.fvillagra-dev.workers.dev/en",
        h_exp="PROFESSIONAL EXPERIENCE",
        exp1="Web pentester and full stack developer", exp1_where=" — Freelance · <i>2026 – Present</i>",
        exp1_text="Project-based security reviews and web app development, remote.",
        exp2="Government auditor", exp2_where=" — Public sector · <i>2018 – Present</i>",
        h_stack="TECHNICAL STACK",
        stack=[
            ("Languages", "TypeScript, JavaScript, Python"),
            ("Frontend and Backend", "Next.js, React, Tailwind CSS · FastAPI, Node.js, REST APIs"),
            ("Security", "OWASP Top 10, code and dependency review, RLS policies, web pentesting (practice on PortSwigger), reconnaissance and "
                         "enumeration, vulnerability analysis, SSRF prevention, security headers, JWT, API hardening, log analysis"),
            ("Databases", "PostgreSQL; basic knowledge of MySQL and MongoDB"),
            ("Infrastructure and deployment", "Vercel, Railway, Supabase, Upstash (Redis), Cloudflare"),
            ("Tools", "Git/GitHub, GitHub Actions, Prisma ORM, Zod, Winston, Vitest"),
        ],
        h_edu="EDUCATION",
        edu=[
            "<b>Full Stack Development Diploma</b> — Universidad Tecnológica Nacional (UTN) · Completed in 2023",
            "<b>Bachelor's degree in Cyber Defense</b> (Licenciatura en Ciberdefensa) — Facultad de Defensa Nacional (FADENA) · Started in 2025, distance learning",
        ],
        h_certs="CERTIFICATIONS",
        certs=[
            "<b>University Cybersecurity Course (Module III) and Workshop</b> — Facultad de Ingeniería del Ejército (UNDEF) · Completed in 2026",
            "<b>PortSwigger Web Security Academy</b> (web pentesting) — hands-on labs to identify common web vulnerabilities "
            "(SQL injection, XSS, CSRF, SSRF, authentication and access control flaws) and understand how to prevent them",
        ],
        h_lang="LANGUAGES",
        lang_line=("Spanish:", "native", "English:", "basic (technical reading and documentation)"),
    ),
}


def build(out, with_contact, lang="es"):
    t = T[lang]
    doc = SimpleDocTemplate(out, pagesize=A4, leftMargin=36, rightMargin=36, topMargin=28, bottomMargin=22,
                            title="Franco Villagra · CV", author="Franco Villagra", subject=t["subject"])
    s = []
    s.append(Paragraph("FRANCO VILLAGRA", name))
    s.append(Paragraph(t["role"], role))
    s.append(Paragraph(t["tagline"], tag))
    if with_contact:
        s.append(Paragraph(
            t["place"] + " · fvillagra.dev@gmail.com · " + link("linkedin.com/in/franco-villagra") + " · "
            + link("github.com/francovillagra") + " · " + link(t["portfolio_url"]), contact))
    else:
        s.append(Paragraph(t["place_workana"], contact))

    section(s, t["h_profile"])
    s.append(Paragraph(t["profile"], base))

    section(s, t["h_services"])
    s.append(Paragraph(b(t["s1_title"]) + t["s1"], item))
    s.append(Paragraph(b(t["s2_title"]) + t["s2"], item))

    section(s, t["h_projects"])
    if with_contact:
        s.append(Paragraph(t["proj_note"] + link(t["portfolio_url"]), note))
    else:
        s.append(Paragraph(t["proj_note_workana"], note))

    for title, sub, url, text, stack in PROJECTS[lang]:
        s.append(Paragraph(f'{title} <font name="Carlito-Italic" color="#555555">— {sub}</font>', ph))
        if url and with_contact:
            s.append(Paragraph(link(url), base))
        s.append(Paragraph(text, base))
        s.append(Paragraph("<b>Stack:</b> " + stack, base))

    section(s, t["h_exp"])
    s.append(Paragraph(b(t["exp1"]) + t["exp1_where"], item))
    s.append(Paragraph(t["exp1_text"], base))
    s.append(Paragraph(b(t["exp2"]) + t["exp2_where"], item))

    section(s, t["h_stack"])
    for k, v in t["stack"]:
        s.append(Paragraph(f'{b(k + ":")} {v}', base))

    section(s, t["h_edu"])
    for line in t["edu"]:
        s.append(Paragraph(line, base))

    section(s, t["h_certs"])
    for line in t["certs"]:
        s.append(Paragraph(line, base))

    section(s, t["h_lang"])
    l1, v1, l2, v2 = t["lang_line"]
    s.append(Paragraph(f'{b(l1)} {v1}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{b(l2)} {v2}', base))

    doc.build(s)


if __name__ == "__main__":
    build(sys.argv[1], True, "es")
    build(sys.argv[2], False, "es")
    if len(sys.argv) >= 5:
        build(sys.argv[3], True, "en")
        build(sys.argv[4], False, "en")
