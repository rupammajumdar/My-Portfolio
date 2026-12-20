from io import BytesIO
from typing import Any
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import (
    HRFlowable,
    ListFlowable,
    ListItem,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)


def _safe(text: Any) -> str:
    return escape(str(text or "").strip())


def build_profile_pdf_bytes(profile: dict[str, Any], focus: str = "full") -> bytes:
    """Generate a clean, modern monochrome editorial PDF from Rupam's profile JSON."""
    buf = BytesIO()
    doc = SimpleDocTemplate(
        buf,
        pagesize=A4,
        leftMargin=16 * mm,
        rightMargin=16 * mm,
        topMargin=15 * mm,
        bottomMargin=15 * mm,
        title=f"{profile.get('basic', {}).get('full_name', 'Rupam Mazumder')} — Profile",
        author="Ask Rupam AI",
    )

    styles = getSampleStyleSheet()
    name_style = ParagraphStyle(
        "NameStyle",
        parent=styles["Title"],
        fontName="Helvetica-Bold",
        fontSize=24,
        leading=28,
        textColor=colors.HexColor("#09090b"),
        spaceAfter=2,
        alignment=0,
    )
    tagline_style = ParagraphStyle(
        "TaglineStyle",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=10,
        leading=14,
        textColor=colors.HexColor("#52525b"),
        spaceAfter=6,
    )
    meta_style = ParagraphStyle(
        "MetaStyle",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=8.5,
        leading=12.5,
        textColor=colors.HexColor("#27272a"),
    )
    section_style = ParagraphStyle(
        "SectionStyle",
        parent=styles["Heading2"],
        fontName="Helvetica-Bold",
        fontSize=11,
        leading=14,
        textColor=colors.HexColor("#09090b"),
        spaceBefore=12,
        spaceAfter=4,
    )
    item_title_style = ParagraphStyle(
        "ItemTitle",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=9.6,
        leading=13,
        textColor=colors.HexColor("#09090b"),
    )
    item_sub_style = ParagraphStyle(
        "ItemSub",
        parent=styles["Normal"],
        fontName="Helvetica-Oblique",
        fontSize=8.4,
        leading=11.5,
        textColor=colors.HexColor("#52525b"),
    )
    body_style = ParagraphStyle(
        "BodyStyle",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=9,
        leading=13,
        textColor=colors.HexColor("#27272a"),
    )
    bullet_style = ParagraphStyle(
        "BulletStyle",
        parent=body_style,
        fontSize=8.9,
        leading=12.5,
    )

    basic = profile.get("basic", {})
    prof = profile.get("professional", {})
    contact = profile.get("contact", {})
    personal = profile.get("personal", {})

    story = []

    # Header block
    story.append(Paragraph(_safe(basic.get("full_name", "Rupam Mazumder")), name_style))
    story.append(Paragraph(_safe(basic.get("tagline", "")), tagline_style))

    contact_parts = []
    if basic.get("location"):
        contact_parts.append(f"Location: {_safe(basic['location'])}")
    if contact.get("phone"):
        contact_parts.append(f"Phone: {_safe(contact['phone'])}")
    if contact.get("email"):
        contact_parts.append(f"Email: {_safe(contact['email'])}")
    if contact.get("resume_email") and contact.get("resume_email") != contact.get("email"):
        contact_parts.append(f"Alt Email: {_safe(contact['resume_email'])}")

    links_parts = []
    if contact.get("github"):
        links_parts.append(f"GitHub: {_safe(contact['github'])}")
    if contact.get("linkedin"):
        links_parts.append(f"LinkedIn: {_safe(contact['linkedin'])}")
    if contact.get("instagram"):
        links_parts.append(f"Instagram: {_safe(contact['instagram'])}")

    if contact_parts:
        story.append(Paragraph("  •  ".join(contact_parts), meta_style))
    if links_parts:
        story.append(Paragraph("  •  ".join(links_parts), meta_style))

    story.append(Spacer(1, 5))
    story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor("#09090b"), spaceAfter=8))

    def add_section_header(title: str) -> None:
        story.append(Paragraph(title.upper(), section_style))
        story.append(HRFlowable(width="100%", thickness=0.6, color=colors.HexColor("#d4d4d8"), spaceAfter=5))

    focus_key = (focus or "full").strip().lower()
    show_all = focus_key in ("full", "all", "complete", "resume", "")

    # Summary
    if show_all or "summary" in focus_key or "about" in focus_key:
        add_section_header("Summary")
        story.append(Paragraph(_safe(prof.get("summary") or basic.get("short_bio", "")), body_style))

    # Education
    if (show_all or "edu" in focus_key) and prof.get("education"):
        add_section_header("Education")
        for edu in prof["education"]:
            degree_line = f"{_safe(edu.get('degree', ''))}"
            if edu.get("score"):
                degree_line += f" — Score: {_safe(edu['score'])}"
            story.append(Paragraph(degree_line, item_title_style))
            date_range = " - ".join(filter(None, [edu.get("start"), edu.get("end") or edu.get("status")]))
            story.append(Paragraph(f"{_safe(edu.get('institution', ''))}  |  {_safe(date_range)}", item_sub_style))
            story.append(Spacer(1, 4))

    # Skills
    if (show_all or "skill" in focus_key) and prof.get("skills"):
        add_section_header("Skills & Languages")
        skill_text = "  •  ".join(_safe(s) for s in prof["skills"])
        story.append(Paragraph(skill_text, body_style))
        if basic.get("languages"):
            story.append(Spacer(1, 3))
            lang_text = "<b>Languages:</b> " + ", ".join(_safe(l) for l in basic["languages"])
            story.append(Paragraph(lang_text, body_style))

    # Experience
    if (show_all or "exp" in focus_key or "work" in focus_key) and prof.get("experience"):
        add_section_header("Experience & Leadership")
        for exp in prof["experience"]:
            story.append(
                Paragraph(
                    f"{_safe(exp.get('role', ''))} — {_safe(exp.get('organization', ''))}",
                    item_title_style,
                )
            )
            sub_bits = [exp.get("duration", "")]
            if exp.get("location"):
                sub_bits.append(exp["location"])
            story.append(Paragraph("  |  ".join(_safe(b) for b in sub_bits if b), item_sub_style))
            if exp.get("description"):
                story.append(Paragraph(_safe(exp["description"]), body_style))
            story.append(Spacer(1, 4))

    # Projects
    if (show_all or "proj" in focus_key) and prof.get("projects"):
        add_section_header("Projects")
        for proj in prof["projects"]:
            title_line = f"{_safe(proj.get('name', ''))}"
            if proj.get("category"):
                title_line += f"  ({ _safe(proj['category']) })"
            story.append(Paragraph(title_line, item_title_style))
            if proj.get("description"):
                story.append(Paragraph(_safe(proj["description"]), body_style))
            links = []
            if proj.get("live_url"):
                links.append(f"Live: {_safe(proj['live_url'])}")
            if proj.get("github"):
                links.append(f"GitHub: {_safe(proj['github'])}")
            if links:
                story.append(Paragraph("  |  ".join(links), item_sub_style))
            story.append(Spacer(1, 4))

    # Achievements & Certifications
    if (show_all or "achiev" in focus_key or "cert" in focus_key) and (
        prof.get("achievements") or prof.get("certifications")
    ):
        add_section_header("Achievements & Certifications")
        bullets = []
        for a in prof.get("achievements", []):
            bullets.append(ListItem(Paragraph(_safe(a), bullet_style)))
        for c in prof.get("certifications", []):
            bullets.append(ListItem(Paragraph(_safe(c), bullet_style)))
        story.append(ListFlowable(bullets, bulletType="bullet", leftIndent=14, spaceAfter=2))

    # Fun facts / initiatives
    if show_all and (personal.get("fun_facts") or prof.get("open_to")):
        add_section_header("Highlights & Open To")
        rows = []
        if personal.get("fun_facts"):
            rows.append([
                Paragraph("<b>Highlights</b>", body_style),
                Paragraph("<br/>".join(f"• {_safe(f)}" for f in personal["fun_facts"]), body_style),
            ])
        if prof.get("open_to"):
            rows.append([
                Paragraph("<b>Open To</b>", body_style),
                Paragraph(", ".join(_safe(o) for o in prof["open_to"]), body_style),
            ])
        table = Table(rows, colWidths=[34 * mm, 144 * mm])
        table.setStyle(
            TableStyle([
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LINEBELOW", (0, 0), (-1, -2), 0.4, colors.HexColor("#e4e4e7")),
                ("TOPPADDING", (0, 0), (-1, -1), 4),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
            ])
        )
        story.append(table)

    story.append(Spacer(1, 10))
    story.append(
        Paragraph(
            "Generated on demand by <b>Ask Rupam AI</b>  •  Personal Digital Twin Portfolio",
            ParagraphStyle(
                "FooterNote",
                parent=styles["Normal"],
                fontName="Helvetica",
                fontSize=7.5,
                textColor=colors.HexColor("#71717a"),
                alignment=1,
            ),
        )
    )

    doc.build(story)
    return buf.getvalue()
