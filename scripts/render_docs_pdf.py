from pathlib import Path
import re

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer


ROOT = Path(__file__).resolve().parent.parent


def inline(text: str) -> str:
    text = text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    text = re.sub(r"`([^`]+)`", r"<font name='Courier'>\1</font>", text)
    return text


def build_pdf(src_name: str, dst_name: str) -> None:
    src = ROOT / src_name
    dst = ROOT / dst_name
    dst.parent.mkdir(parents=True, exist_ok=True)
    lines = src.read_text(encoding="utf-8").splitlines()

    styles = getSampleStyleSheet()
    title = ParagraphStyle(
        "TitleCustom",
        parent=styles["Title"],
        fontName="Helvetica-Bold",
        fontSize=22,
        leading=26,
        textColor=colors.HexColor("#111827"),
        alignment=TA_LEFT,
        spaceAfter=8,
    )
    h2 = ParagraphStyle(
        "H2",
        parent=styles["Heading2"],
        fontName="Helvetica-Bold",
        fontSize=15,
        leading=19,
        textColor=colors.HexColor("#1F2937"),
        spaceBefore=10,
        spaceAfter=6,
    )
    h3 = ParagraphStyle(
        "H3",
        parent=styles["Heading3"],
        fontName="Helvetica-Bold",
        fontSize=12,
        leading=16,
        textColor=colors.HexColor("#374151"),
        spaceBefore=8,
        spaceAfter=4,
    )
    body = ParagraphStyle(
        "Body",
        parent=styles["BodyText"],
        fontName="Helvetica",
        fontSize=10.5,
        leading=14,
        textColor=colors.HexColor("#111827"),
        spaceAfter=5,
    )
    bullet = ParagraphStyle(
        "Bullet",
        parent=body,
        leftIndent=12,
        bulletIndent=0,
        spaceAfter=4,
    )

    story = []
    in_code = False
    code_lines = []

    def flush_code():
        nonlocal code_lines
        if not code_lines:
            return
        code_text = "<br/>".join(inline(line) for line in code_lines)
        story.append(Paragraph(f"<font name='Courier'>{code_text}</font>", body))
        story.append(Spacer(1, 4))
        code_lines = []

    for raw in lines:
        line = raw.rstrip()

        if line.startswith("```"):
            in_code = not in_code
            if not in_code:
                flush_code()
            continue

        if in_code:
            code_lines.append(line)
            continue

        if not line.strip():
            story.append(Spacer(1, 4))
            continue

        if line.startswith("# "):
            story.append(Paragraph(inline(line[2:].strip()), title))
            continue

        if line.startswith("## "):
            story.append(Paragraph(inline(line[3:].strip()), h2))
            continue

        if line.startswith("### "):
            story.append(Paragraph(inline(line[4:].strip()), h3))
            continue

        if re.match(r"^\d+\.\s", line):
            story.append(Paragraph(inline(line), body))
            continue

        if line.startswith("- "):
            story.append(Paragraph(inline(line[2:].strip()), bullet, bulletText="-"))
            continue

        story.append(Paragraph(inline(line), body))

    doc = SimpleDocTemplate(
        str(dst),
        pagesize=A4,
        leftMargin=18 * mm,
        rightMargin=18 * mm,
        topMargin=16 * mm,
        bottomMargin=16 * mm,
        title=src.stem,
        author="OpenAI Codex",
    )
    doc.build(story)


if __name__ == "__main__":
    build_pdf("PITCH.md", "PITCH.pdf")
    build_pdf("DOCUMENTACAO_COMPLETA.md", "DOCUMENTACAO_COMPLETA.pdf")
    build_pdf("DOCUMENTACAO_COMPLETA_EN.md", "DOCUMENTACAO_COMPLETA_EN.pdf")
    build_pdf("DOCUMENTACAO_COMPLETA_EN.md", "public/docs/volition-protocol-complete-documentation-en.pdf")
