"""Genera el CV de Franco Villagra en dos versiones: con contacto (portfolio) y sin contacto (Workana)."""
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


def build(out, with_contact):
    doc = SimpleDocTemplate(out, pagesize=A4, leftMargin=36, rightMargin=36, topMargin=28, bottomMargin=22,
                            title="Franco Villagra · CV", author="Franco Villagra",
                            subject="Pentester web y desarrollador full stack")
    s = []
    s.append(Paragraph("FRANCO VILLAGRA", name))
    s.append(Paragraph("Pentester web y desarrollador full stack", role))
    s.append(Paragraph("Construyo aplicaciones web seguras y herramientas de seguridad ofensiva y defensiva.", tag))
    if with_contact:
        s.append(Paragraph(
            "Buenos Aires · Remoto · fvillagra.dev@gmail.com · " + link("linkedin.com/in/franco-villagra") + " · "
            + link("github.com/francovillagra") + " · " + link("francoverse.fvillagra-dev.workers.dev"), contact))
    else:
        s.append(Paragraph("Buenos Aires, Argentina · Trabajo remoto", contact))

    section(s, "PERFIL PROFESIONAL")
    s.append(Paragraph(
        "Pentester web y desarrollador full stack. Reviso la seguridad de apps web antes del lanzamiento y construyo herramientas ofensivas "
        "(escáner de vulnerabilidades, reconocimiento automatizado) y defensivas (detección de ataques y autenticación) con TypeScript/Next.js y "
        "Python/FastAPI. Practico pentesting web en PortSwigger Web Security Academy y reviso la seguridad de mis propios proyectos, "
        "corrigiendo y documentando los hallazgos. 8 años como auditor gubernamental.", base))

    section(s, "SERVICIOS")
    s.append(Paragraph(
        b("Revisión de seguridad de tu app web") + " antes del lanzamiento, para apps con Next.js, Supabase y Vercel: reviso código, configuración "
        "(incluidas las políticas RLS) y dependencias, y entrego en 7 días hábiles un informe priorizado con plan de corrección y una llamada de "
        "devolución de 30 minutos. Alcance escrito, acceso de solo lectura y NDA a pedido; pruebas en producción solo con autorización escrita.", item))
    s.append(Paragraph(
        b("Desarrollo y corrección de apps web") + " con Next.js, React, TypeScript, Python/FastAPI y Supabase: nuevas funciones, integraciones con "
        "APIs, inicio de sesión y permisos, y arreglo de errores, con el código entregado en tu repositorio.", item))

    section(s, "PROYECTOS")
    if with_contact:
        s.append(Paragraph("Código a pedido, bajo NDA. Detalle y demos en el portfolio: " + link("francoverse.fvillagra-dev.workers.dev"), note))
    else:
        s.append(Paragraph("Código a pedido, bajo NDA. Demos disponibles a pedido.", note))

    projects = [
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
    ]
    for title, sub, url, text, stack in projects:
        s.append(Paragraph(f'{title} <font name="Carlito-Italic" color="#555555">— {sub}</font>', ph))
        if url and with_contact:
            s.append(Paragraph(link(url), base))
        s.append(Paragraph(text, base))
        s.append(Paragraph("<b>Stack:</b> " + stack, base))

    section(s, "EXPERIENCIA PROFESIONAL")
    s.append(Paragraph(b("Pentester web y desarrollador full stack") + ' — Freelance · <i>2026 – Presente</i>', item))
    s.append(Paragraph("Revisiones de seguridad y desarrollo de apps web por proyecto, en remoto.", base))
    s.append(Paragraph(b("Auditor gubernamental") + ' — Sector público · <i>2018 – Presente</i>', item))

    section(s, "STACK TÉCNICO")
    for k, v in [
        ("Lenguajes", "TypeScript, JavaScript, Python"),
        ("Frontend y Backend", "Next.js, React, Tailwind CSS · FastAPI, Node.js, APIs REST"),
        ("Seguridad", "OWASP Top 10, revisión de código y dependencias, políticas RLS, pentesting web (práctica en PortSwigger), reconocimiento y "
                      "enumeración, análisis de vulnerabilidades, prevención de SSRF, cabeceras de seguridad, JWT, hardening de APIs, análisis de logs"),
        ("Bases de datos", "PostgreSQL; nociones de MySQL y MongoDB"),
        ("Infraestructura y deploy", "Vercel, Railway, Supabase, Upstash (Redis), Cloudflare"),
        ("Herramientas", "Git/GitHub, GitHub Actions, Prisma ORM, Zod, Winston, Vitest"),
    ]:
        s.append(Paragraph(f'{b(k + ":")} {v}', base))

    section(s, "FORMACIÓN")
    s.append(Paragraph("<b>Diplomatura en Desarrollo Full Stack</b> — Universidad Tecnológica Nacional (UTN) · Finalizada en 2023", base))
    s.append(Paragraph("<b>Licenciatura en Ciberdefensa</b> — Facultad de Defensa Nacional (FADENA) · Iniciada en 2025, a distancia", base))

    section(s, "CERTIFICACIONES")
    s.append(Paragraph("<b>Curso Universitario de Ciberseguridad (Módulo III) y Taller</b> — Facultad de Ingeniería del Ejército (UNDEF) · Finalizado en 2026", base))
    s.append(Paragraph("<b>PortSwigger Web Security Academy</b> (pentesting web) — laboratorios prácticos para identificar vulnerabilidades web típicas "
                       "(inyección SQL, XSS, CSRF, SSRF, fallas de autenticación y de control de acceso) y entender cómo prevenirlas", base))

    section(s, "IDIOMAS")
    s.append(Paragraph(f'{b("Español:")} nativo&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{b("Inglés:")} básico (lectura técnica y documentación)', base))

    doc.build(s)


if __name__ == "__main__":
    build(sys.argv[1], True)
    build(sys.argv[2], False)
