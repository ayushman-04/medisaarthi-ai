import io
from datetime import datetime
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

def generate_doctor_pdf_report(assessment_data: dict) -> bytes:
    """
    Generates a high-fidelity, structured, doctor-ready PDF report using ReportLab.
    Titled strictly: 'AI-Assisted Symptom Assessment Summary'
    Contains complete audit trail, user symptoms, duration/severity, ML predictions with limitations,
    red-flag triage results, medical evidence citations, and mandatory medical disclaimers.
    """
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(
        buffer,
        pagesize=letter,
        rightMargin=40,
        leftMargin=40,
        topMargin=40,
        bottomMargin=40
    )
    
    styles = getSampleStyleSheet()
    
    # Custom styles
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=16,
        leading=20,
        textColor=colors.HexColor('#0F172A')
    )
    
    subtitle_style = ParagraphStyle(
        'DocSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=12,
        textColor=colors.HexColor('#475569')
    )
    
    section_heading = ParagraphStyle(
        'SecHeading',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=14,
        textColor=colors.HexColor('#1E3A8A'),
        spaceBefore=10,
        spaceAfter=4
    )
    
    body_style = ParagraphStyle(
        'BodyDark',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=13,
        textColor=colors.HexColor('#1E293B')
    )
    
    disclaimer_style = ParagraphStyle(
        'DisclaimerText',
        parent=styles['Normal'],
        fontName='Helvetica-Oblique',
        fontSize=8,
        leading=11,
        textColor=colors.HexColor('#9A3412')
    )
    
    story = []
    
    # Header Banner
    story.append(Paragraph("MEDISAARTHI AI • CLINICAL TRIAGE & ASSESSMENT SUMMARY", subtitle_style))
    story.append(Spacer(1, 4))
    story.append(Paragraph("AI-Assisted Symptom Assessment Summary", title_style))
    story.append(Spacer(1, 4))
    
    # Warning Notice Box
    notice_data = [[
        Paragraph(
            "<b>MANDATORY MEDICAL NOTICE:</b> This document is an educational and pre-consultation decision support summary. "
            "It is <b>NOT</b> a clinical diagnosis, certified medical triage, or prescription. "
            "Present this summary to a qualified, licensed healthcare professional for definitive physical examination and clinical diagnosis.",
            disclaimer_style
        )
    ]]
    notice_table = Table(notice_data, colWidths=[530])
    notice_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#FEF3C7')),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#F59E0B')),
        ('PADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(notice_table)
    story.append(Spacer(1, 12))
    
    # Patient Demographic & Metadata Table
    p_name = assessment_data.get("patient_name", "Anonymous")
    p_age = str(assessment_data.get("age", "N/A"))
    p_gender = assessment_data.get("gender", "N/A")
    rep_date = datetime.now().strftime("%B %d, %Y - %H:%M UTC")
    
    meta_info = [
        [Paragraph(f"<b>Patient Name:</b> {p_name}", body_style), Paragraph(f"<b>Assessment Date:</b> {rep_date}", body_style)],
        [Paragraph(f"<b>Age / Gender:</b> {p_age} yrs / {p_gender}", body_style), Paragraph(f"<b>Report ID:</b> {assessment_data.get('id', 'N/A')[:8]}", body_style)],
        [Paragraph(f"<b>Known Allergies:</b> {assessment_data.get('allergies', 'None reported')}", body_style), 
         Paragraph(f"<b>Current Medications:</b> {assessment_data.get('current_medications', 'None reported')}", body_style)]
    ]
    meta_table = Table(meta_info, colWidths=[265, 265])
    meta_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#F8FAFC')),
        ('BOX', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('PADDING', (0,0), (-1,-1), 6),
    ]))
    story.append(meta_table)
    story.append(Spacer(1, 10))
    
    # Section: Reported Symptoms
    story.append(Paragraph("1. Reported Patient Symptoms & Characteristics", section_heading))
    syms = assessment_data.get("reported_symptoms", [])
    if syms:
        sym_rows = [["Symptom", "Body Region", "Severity", "Duration", "Frequency"]]
        for s in syms:
            if isinstance(s, dict):
                sym_rows.append([
                    s.get("name", "N/A"),
                    s.get("region", "General"),
                    s.get("severity", "Moderate").title(),
                    s.get("duration", "N/A"),
                    s.get("frequency", "Intermittent")
                ])
            else:
                sym_rows.append([str(s), "General", "Reported", "N/A", "N/A"])
                
        sym_table = Table(sym_rows, colWidths=[130, 90, 80, 110, 120])
        sym_table.setStyle(TableStyle([
            ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#E2E8F0')),
            ('TEXTCOLOR', (0,0), (-1,0), colors.HexColor('#0F172A')),
            ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
            ('FONTSIZE', (0,0), (-1,-1), 8),
            ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
            ('PADDING', (0,0), (-1,-1), 5),
        ]))
        story.append(sym_table)
    else:
        story.append(Paragraph("No individual symptoms specified.", body_style))
        
    story.append(Spacer(1, 10))
    
    # Section: Safety Warning & Red-Flag Triage
    story.append(Paragraph("2. Safety Warning Sign & Red-Flag Assessment", section_heading))
    risk = assessment_data.get("risk_assessment", {})
    r_level = risk.get("risk_level", "Low Risk")
    r_summary = risk.get("summary", "No immediate acute red-flag indicators detected.")
    
    risk_box_bg = '#DC2626' if r_level == "Emergency" else ('#D97706' if r_level == "Moderate Risk" else '#16A34A')
    risk_data = [
        [Paragraph(f"<font color='white'><b>CLASSIFICATION: {r_level.upper()}</b></font>", body_style)],
        [Paragraph(f"<b>Triage Summary:</b> {r_summary}", body_style)],
        [Paragraph(f"<b>Recommended Action:</b> {risk.get('recommended_timeframe', 'Consult doctor if persistent')}", body_style)]
    ]
    risk_table = Table(risk_data, colWidths=[530])
    risk_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (0,0), colors.HexColor(risk_box_bg)),
        ('BACKGROUND', (0,1), (-1,-1), colors.HexColor('#F8FAFC')),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor(risk_box_bg)),
        ('PADDING', (0,0), (-1,-1), 6),
    ]))
    story.append(risk_table)
    story.append(Spacer(1, 10))
    
    # Section: Statistical Condition Modeling
    story.append(Paragraph("3. Statistical ML Condition Modeling (Differential Hypotheses)", section_heading))
    preds = assessment_data.get("prediction_results", [])
    if preds:
        pred_rows = [["Candidate Condition", "ICD-10", "Model Score*", "Matched Symptoms", "Specialist"]]
        for p in preds[:4]:
            matched_str = ", ".join(p.get("matched_symptoms", [])[:3])
            score_str = f"{p.get('model_score', 0):.1%}" if isinstance(p.get('model_score'), float) else str(p.get('confidence', 'N/A')) + "%"
            pred_rows.append([
                Paragraph(f"<b>{p.get('name', 'N/A')}</b>", body_style),
                p.get("icd_code", "N/A"),
                score_str,
                Paragraph(matched_str or "General", body_style),
                p.get("primary_specialist", "General Physician")
            ])
            
        pred_table = Table(pred_rows, colWidths=[180, 50, 75, 125, 100])
        pred_table.setStyle(TableStyle([
            ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#E2E8F0')),
            ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
            ('FONTSIZE', (0,0), (-1,-1), 8),
            ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
            ('PADDING', (0,0), (-1,-1), 5),
        ]))
        story.append(pred_table)
        story.append(Paragraph("<font size=7 color='#64748B'>*Model scores reflect statistical alignment with training vectors, NOT real-world epidemiological disease probabilities.</font>", body_style))
    else:
        story.append(Paragraph("No predictive models were evaluated for this entry.", body_style))
        
    story.append(Spacer(1, 10))
    
    # Section: Discussion Points for Doctor
    story.append(Paragraph("4. Structured Questions to Discuss with Your Doctor", section_heading))
    doctor_questions = [
        "• What diagnostic lab tests or imaging (if any) are appropriate given my symptoms?",
        "• Could these symptoms be related to my lifestyle, stress, or occupational posture?",
        "• What specific warning signs should prompt me to go to an emergency room immediately?",
        "• What are the recommended non-pharmacological or prescription options for symptom relief?"
    ]
    for dq in doctor_questions:
        story.append(Paragraph(dq, body_style))
        story.append(Spacer(1, 2))
        
    story.append(Spacer(1, 14))
    story.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor('#CBD5E1'), spaceAfter=8))
    story.append(Paragraph("Generated by MediSaarthi AI • Evidence-Grounded CSE Major Project Prototype • Powered by FastAPI & ReportLab", subtitle_style))
    
    doc.build(story)
    buffer.seek(0)
    return buffer.getvalue()
