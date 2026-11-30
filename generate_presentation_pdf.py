import os
import sys
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

def build_presentation_pdf(output_path):
    doc = SimpleDocTemplate(
        output_path,
        pagesize=letter,
        rightMargin=36,
        leftMargin=36,
        topMargin=36,
        bottomMargin=36
    )
    
    styles = getSampleStyleSheet()
    
    primary_color = colors.HexColor('#0F294A') # Navy
    accent_color = colors.HexColor('#0D9488')  # Teal
    dark_text = colors.HexColor('#1E293B')     # Slate-800
    muted_text = colors.HexColor('#64748B')    # Slate-500
    card_bg = colors.HexColor('#F8FAFC')       # Slate-50
    border_color = colors.HexColor('#CBD5E1')  # Slate-300
    
    header_style = ParagraphStyle(
        'HeaderStyle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8,
        leading=10,
        textColor=muted_text
    )
    
    main_title = ParagraphStyle(
        'MainTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=18,
        leading=22,
        textColor=primary_color,
        spaceAfter=4
    )
    
    sub_title = ParagraphStyle(
        'SubTitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        leading=14,
        textColor=accent_color,
        spaceAfter=12
    )
    
    sec_heading = ParagraphStyle(
        'SecHeading',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=15,
        textColor=primary_color,
        spaceBefore=10,
        spaceAfter=4
    )
    
    sub_heading = ParagraphStyle(
        'SubHeading',
        parent=styles['Heading3'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=13,
        textColor=accent_color,
        spaceBefore=6,
        spaceAfter=2
    )
    
    body_text = ParagraphStyle(
        'BodyTextDark',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11.5,
        textColor=dark_text
    )
    
    body_bold = ParagraphStyle(
        'BodyTextBold',
        parent=body_text,
        fontName='Helvetica-Bold'
    )
    
    callout_text = ParagraphStyle(
        'CalloutText',
        parent=styles['Normal'],
        fontName='Helvetica-Oblique',
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor('#0F766E')
    )
    
    table_cell = ParagraphStyle(
        'TableCell',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8,
        leading=10.5,
        textColor=dark_text
    )
    
    table_cell_bold = ParagraphStyle(
        'TableCellBold',
        parent=table_cell,
        fontName='Helvetica-Bold',
        textColor=primary_color
    )
    
    table_header = ParagraphStyle(
        'TableHeader',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8,
        leading=10.5,
        textColor=colors.white
    )
    
    q_style = ParagraphStyle(
        'QStyle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.5,
        leading=11.5,
        textColor=colors.HexColor('#B91C1C')
    )
    
    ans_style = ParagraphStyle(
        'AnsStyle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11.5,
        textColor=dark_text
    )

    story = []
    
    # Header Banner
    story.append(Paragraph("B.TECH FINAL YEAR CSE MAJOR PROJECT • COMPREHENSIVE VIVA & PRESENTATION BRIEFING", header_style))
    story.append(Spacer(1, 4))
    story.append(Paragraph("AI-Based Disease Prediction & Intelligent Healthcare Assistant", main_title))
    story.append(Paragraph("Product: MediSaarthi AI • System Architecture, Data Pipeline, 6-Member Roles & Panel Defense Guide", sub_title))
    
    # Institution / Metadata Box
    inst_data = [
        [
            Paragraph("<b>Institution:</b> Allenhouse Group of Institutions, Rooma, Kanpur (AKTU)", body_text),
            Paragraph("<b>Team Size:</b> 6 Members (B.Tech CSE)", body_text)
        ],
        [
            Paragraph("<b>Core Philosophy:</b> 'From symptoms to structured health understanding'", body_text),
            Paragraph("<b>Status:</b> Fully Functional (FastAPI + React + Scikit-Learn)", body_text)
        ]
    ]
    inst_table = Table(inst_data, colWidths=[270, 270])
    inst_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), card_bg),
        ('BOX', (0,0), (-1,-1), 0.5, border_color),
        ('PADDING', (0,0), (-1,-1), 5),
    ]))
    story.append(inst_table)
    story.append(Spacer(1, 8))
    
    # Section 1: Executive Summary & Core Problem Statement
    story.append(Paragraph("1. Executive Summary & Core Healthcare Problem Statement", sec_heading))
    p1 = (
        "<b>MediSaarthi AI</b> is an intelligent, evidence-grounded, and explainable healthcare assessment platform "
        "engineered to bridge the critical gap between unverified internet self-diagnosis searches and formal clinical consultations. "
        "Rather than serving as an autonomous diagnostic authority, the platform guides individuals through structured clinical intake, "
        "adaptive follow-up questions, explainable multi-condition screening, rule-based emergency triage, and doctor-ready PDF summary reporting."
    )
    story.append(Paragraph(p1, body_text))
    story.append(Spacer(1, 4))
    
    # Core Positioning Box
    pos_data = [[
        Paragraph(
            "<b>Core Positioning for Evaluators:</b> MediSaarthi AI is a <i>clinical pre-screening and patient-preparation decision support system</i>, "
            "<b>NOT</b> a certified diagnostic medical device. It reinforces strict safety boundaries while helping patients organize symptoms clearly "
            "prior to an in-person clinical examination.",
            callout_text
        )
    ]]
    pos_table = Table(pos_data, colWidths=[540])
    pos_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#CCFBF1')),
        ('BOX', (0,0), (-1,-1), 1, accent_color),
        ('PADDING', (0,0), (-1,-1), 6),
    ]))
    story.append(pos_table)
    story.append(Spacer(1, 6))
    
    # Real World Gaps Addressed
    story.append(Paragraph("<b>Real-World Healthcare Gaps Addressed:</b>", sub_heading))
    gaps = [
        "• <b>Scattered & Unstructured Information:</b> Patients search isolated symptoms on Google without tracking duration, severity, or chronology.",
        "• <b>Black-Box Machine Learning:</b> Typical college ML projects return a single disease label without explaining which features drove the result.",
        "• <b>Unclear Urgency & Triage:</b> Laypersons cannot differentiate between self-limiting mild viral illnesses and life-threatening red flags.",
        "• <b>Unprepared Clinic Consultations:</b> Patients routinely forget symptom timelines during 5-minute OPD doctor visits, hindering diagnostic accuracy.",
        "• <b>Accessibility & Language Barriers:</b> Text-heavy medical applications exclude non-English speakers and elderly individuals."
    ]
    for g in gaps:
        story.append(Paragraph(g, body_text))
        story.append(Spacer(1, 1.5))
        
    story.append(Spacer(1, 6))
    
    # Section 2: Why Our Platform Stands Out Against ChatGPT & Generic AI
    story.append(Paragraph("2. Why MediSaarthi AI Stands Out Against ChatGPT & Generic AI Chatbots", sec_heading))
    
    diff_rows = [
        [
            Paragraph("Evaluation Dimension", table_header),
            Paragraph("Generic AI Chatbots (ChatGPT / Bard)", table_header),
            Paragraph("MediSaarthi AI Healthcare Platform", table_header)
        ],
        [
            Paragraph("<b>Intake Structure</b>", table_cell_bold),
            Paragraph("Relies on user typing free-form prompts; frequently misses secondary and negative symptoms.", table_cell),
            Paragraph("Guided multi-step clinical intake combining searchable library, 3D anatomical map, and negation-aware NLP.", table_cell)
        ],
        [
            Paragraph("<b>Explainability (XAI)</b>", table_cell_bold),
            Paragraph("Generates conversational prose without mathematical feature importance or attribution.", table_cell),
            Paragraph("Visualizes true log-odds feature contributions: positive likelihood drivers vs. absent penalizing symptoms.", table_cell)
        ],
        [
            Paragraph("<b>Triage & Safety</b>", table_cell_bold),
            Paragraph("Can bury urgent emergency warnings inside lengthy paragraphs of text.", table_cell),
            Paragraph("Independent rule-based AHA/WHO emergency red-flag engine that strictly overrides ML predictions.", table_cell)
        ],
        [
            Paragraph("<b>Clinical Continuity</b>", table_cell_bold),
            Paragraph("Ephemeral, unstructured chat sessions without actionable clinical handoff documents.", table_cell),
            Paragraph("Generates standardized, doctor-ready ReportLab PDF summaries and maintains SQLite assessment audits.", table_cell)
        ],
        [
            Paragraph("<b>Accessibility</b>", table_cell_bold),
            Paragraph("Primarily English text prompts requiring advanced medical vocabulary.", table_cell),
            Paragraph("Interactive 3D body raycaster, full Hindi/English dynamic localization, and accessible 'AA' font scaling.", table_cell)
        ]
    ]
    diff_table = Table(diff_rows, colWidths=[100, 210, 230])
    diff_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), primary_color),
        ('GRID', (0,0), (-1,-1), 0.5, border_color),
        ('PADDING', (0,0), (-1,-1), 4),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('BACKGROUND', (0,1), (-1,1), colors.white),
        ('BACKGROUND', (0,2), (-1,2), card_bg),
        ('BACKGROUND', (0,3), (-1,3), colors.white),
        ('BACKGROUND', (0,4), (-1,4), card_bg),
        ('BACKGROUND', (0,5), (-1,5), colors.white),
    ]))
    story.append(diff_table)
    
    story.append(PageBreak()) # PAGE 2
    
    # Section 3: Technology Architecture & Implementation
    story.append(Paragraph("3. Technology Architecture & Full-Stack Implementation", sec_heading))
    tech_data = [
        [Paragraph("<b>Frontend:</b>", table_cell_bold), Paragraph("React 18.3, Vite 7.3, Tailwind CSS, React Router v6, Three.js (@react-three/fiber), Lucide Icons, Recharts", table_cell)],
        [Paragraph("<b>Backend API:</b>", table_cell_bold), Paragraph("Python 3.11, FastAPI 0.110, Uvicorn, Pydantic v2 (Strict Data Validation Schemas), CORS Middleware", table_cell)],
        [Paragraph("<b>Machine Learning:</b>", table_cell_bold), Paragraph("Scikit-Learn 1.4.2, Pandas 2.2, NumPy 1.26, Joblib 1.4.0 (Multinomial Naive Bayes, Decision Tree, Random Forest)", table_cell)],
        [Paragraph("<b>Database & Reports:</b>", table_cell_bold), Paragraph("SQLite (Embedded Relational DB) via SQLAlchemy 2.0 ORM; ReportLab 4.1 for server-side Doctor PDF generation", table_cell)],
        [Paragraph("<b>Quality Assurance:</b>", table_cell_bold), Paragraph("Pytest 8.1.1 (9 Comprehensive Automated Unit & Integration Tests Passed in 10.84s; 100% Pass Rate)", table_cell)]
    ]
    tech_table = Table(tech_data, colWidths=[110, 430])
    tech_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), card_bg),
        ('GRID', (0,0), (-1,-1), 0.5, border_color),
        ('PADDING', (0,0), (-1,-1), 4),
    ]))
    story.append(tech_table)
    story.append(Spacer(1, 6))
    
    # Section 4: Data Engineering, Training Pipeline & Model Benchmarking
    story.append(Paragraph("4. Data Engineering, Training Pipeline & Accuracy Determination", sec_heading))
    p_data = (
        "<b>Data Provenance:</b> Calibrated from disease-symptom association matrices synthesized from <b>New York-Presbyterian Hospital "
        "patient discharge records</b> and <b>ICD-10 clinical definitions</b> (methodology inspired by Gandhi et al.). "
        "The training set contains 1,600 clinical observation vectors across 20 canonical symptoms and 8 primary differential condition categories, "
        "incorporating biological presentation variance and realistic non-core background noise."
    )
    story.append(Paragraph(p_data, body_text))
    story.append(Spacer(1, 4))
    
    # Model Benchmarking Table
    ml_rows = [
        [
            Paragraph("Machine Learning Classifier", table_header),
            Paragraph("Accuracy", table_header),
            Paragraph("Weighted Precision", table_header),
            Paragraph("Weighted Recall", table_header),
            Paragraph("Weighted F1-Score", table_header),
            Paragraph("Evaluation Split", table_header)
        ],
        [
            Paragraph("<b>Multinomial Naive Bayes (Primary)</b>", table_cell_bold),
            Paragraph("<b>95.63%</b>", table_cell_bold),
            Paragraph("<b>95.99%</b>", table_cell_bold),
            Paragraph("<b>95.63%</b>", table_cell_bold),
            Paragraph("<b>0.9558</b>", table_cell_bold),
            Paragraph("80/20 Stratified (Seed 42)", table_cell)
        ],
        [
            Paragraph("Random Forest (100 Trees, Depth 10)", table_cell),
            Paragraph("93.75%", table_cell),
            Paragraph("93.95%", table_cell),
            Paragraph("93.75%", table_cell),
            Paragraph("0.9373", table_cell),
            Paragraph("80/20 Stratified (Seed 42)", table_cell)
        ],
        [
            Paragraph("Decision Tree Classifier (Depth 12)", table_cell),
            Paragraph("84.69%", table_cell),
            Paragraph("84.94%", table_cell),
            Paragraph("84.69%", table_cell),
            Paragraph("0.8456", table_cell),
            Paragraph("80/20 Stratified (Seed 42)", table_cell)
        ]
    ]
    ml_table = Table(ml_rows, colWidths=[150, 65, 85, 75, 80, 85])
    ml_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), primary_color),
        ('GRID', (0,0), (-1,-1), 0.5, border_color),
        ('PADDING', (0,0), (-1,-1), 3.5),
        ('ALIGN', (1,0), (-1,-1), 'CENTER'),
        ('BACKGROUND', (0,1), (-1,1), colors.HexColor('#F0FDFA')),
        ('BACKGROUND', (0,2), (-1,2), colors.white),
        ('BACKGROUND', (0,3), (-1,3), card_bg),
    ]))
    story.append(ml_table)
    story.append(Paragraph("<font size=7 color='#64748B'>*Note: Model probabilities are presented to users strictly as statistical alignment scores, preventing deceptive claims of clinical certainty.</font>", body_text))
    story.append(Spacer(1, 6))
    
    # Section 5: Role-Based Division for All 6 Team Members
    story.append(Paragraph("5. Role-Based Division for All 6 Team Members", sec_heading))
    story.append(Paragraph("Each team member owns a specific engineering domain and dedicated Git feature branch:", body_text))
    story.append(Spacer(1, 3))
    
    roles_rows = [
        [
            Paragraph("Member", table_header),
            Paragraph("Owned Module & Git Branch", table_header),
            Paragraph("Engineering Deliverables & Presentation Topic", table_header)
        ],
        [
            Paragraph("<b>Member 1 (Lead)</b>", table_cell_bold),
            Paragraph("Core Architecture & Integration<br/><code>main / feat/core-layout</code>", table_cell),
            Paragraph("Full-stack integration, React 18 shell, shared context state (<code>HealthContext.jsx</code>), FastAPI startup, and live demo coordination.", table_cell)
        ],
        [
            Paragraph("<b>Member 2</b>", table_cell_bold),
            Paragraph("Symptom Intake & Negation NLP<br/><code>feat/symptom-bodymap</code>", table_cell),
            Paragraph("5-step intake wizard, Three.js 3D body raycaster, and rule-based NLP parser in <code>symptom_extractor.py</code> handling present vs. negated symptoms.", table_cell)
        ],
        [
            Paragraph("<b>Member 3</b>", table_cell_bold),
            Paragraph("ML Pipeline & Evaluation<br/><code>feat/prediction-engine</code>", table_cell),
            Paragraph("Clinical dataset preparation, train/test stratified split, model benchmarking (MNB vs Tree vs RF), and artifact serialization in <code>train.py</code>.", table_cell)
        ],
        [
            Paragraph("<b>Member 4</b>", table_cell_bold),
            Paragraph("Explainable AI (XAI) & Safety<br/><code>feat/xai-risk-scorecard</code>", table_cell),
            Paragraph("Model log-odds feature contributions in <code>prediction_service.py</code>, Recharts visualizations, and independent AHA/WHO red-flag emergency triage.", table_cell)
        ],
        [
            Paragraph("<b>Member 5</b>", table_cell_bold),
            Paragraph("Evidence & Doctor PDF Reports<br/><code>feat/reports-doctors</code>", table_cell),
            Paragraph("WHO/CDC/MedlinePlus citations in <code>evidence_service.py</code>, SQLite persistence, and ReportLab clinical summary PDF generation.", table_cell)
        ],
        [
            Paragraph("<b>Member 6</b>", table_cell_bold),
            Paragraph("Chatbot, Accessibility & i18n<br/><code>feat/chatbot-voice-ui</code>", table_cell),
            Paragraph("Evidence-grounded medical chat assistant, complete dynamic Hindi-English translation (<code>translations.js</code>), and accessible 'AA' font scaling.", table_cell)
        ]
    ]
    roles_table = Table(roles_rows, colWidths=[90, 140, 310])
    roles_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), primary_color),
        ('GRID', (0,0), (-1,-1), 0.5, border_color),
        ('PADDING', (0,0), (-1,-1), 3.5),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('BACKGROUND', (0,1), (-1,1), colors.white),
        ('BACKGROUND', (0,2), (-1,2), card_bg),
        ('BACKGROUND', (0,3), (-1,3), colors.white),
        ('BACKGROUND', (0,4), (-1,4), card_bg),
        ('BACKGROUND', (0,5), (-1,5), colors.white),
        ('BACKGROUND', (0,6), (-1,6), card_bg),
    ]))
    story.append(roles_table)
    
    story.append(PageBreak()) # PAGE 3
    
    # Section 6: End-to-End Pipeline & Working Mechanics
    story.append(Paragraph("6. End-to-End Pipeline & System Working Mechanics", sec_heading))
    flow_steps = [
        "<b>Step 1: Patient Symptom Ingestion:</b> The user enters symptoms via text search, selects regions on the interactive 3D Body Map, or types natural language in the NLP box (e.g., <i>'Severe headache and fever, but no cough'</i>).",
        "<b>Step 2: Negation-Aware NLP Parsing:</b> The regex-based clinical parser splits clauses across negation boundaries (`no`, `not`, `without`, `denies`), segregating `fever` into `present_symptoms` and strictly excluding `cough`.",
        "<b>Step 3: Adaptive Clarification:</b> The follow-up question engine dynamically identifies missing clinical indicators (e.g., temperature threshold, sputum character, chest sensation) without overwhelming the user.",
        "<b>Step 4: Independent Emergency Triage:</b> Concurrently, the safety triage engine screens for critical red flags (myocardial infarction, stroke FAST signs, hypoxemia, syncope). <b>Safety Principle:</b> Red-flag emergency detection strictly overrides statistical condition scores.",
        "<b>Step 5: Statistical ML Modeling & XAI:</b> Inputs are vectorized across 20 canonical features. The Multinomial Naive Bayes classifier outputs ranked candidate conditions with ICD-10 codes, along with exact feature log-odds attributions.",
        "<b>Step 6: Clinical Report Generation:</b> The user downloads a structured, doctor-ready ReportLab PDF summary ready to hand to an attending clinician at the hospital or clinic."
    ]
    for fs in flow_steps:
        story.append(Paragraph(fs, body_text))
        story.append(Spacer(1, 2))
        
    story.append(Spacer(1, 6))
    
    # Section 7: 90-Second Live Demonstration Script
    story.append(Paragraph("7. 90-Second Live Demonstration Script for Evaluators", sec_heading))
    demo_data = [
        [
            Paragraph("Timestamp", table_header),
            Paragraph("Demonstration Action on Screen", table_header),
            Paragraph("Evaluator Speaking Script", table_header)
        ],
        [
            Paragraph("<b>00s – 15s</b>", table_cell_bold),
            Paragraph("Dashboard (<code>/dashboard</code>)", table_cell),
            Paragraph("<i>'Notice our professional clinical dashboard featuring the official MediSaarthi emblem logo, accessible text-size controller (AA), and dynamic Hindi/English language toggle.'</i>", table_cell)
        ],
        [
            Paragraph("<b>15s – 40s</b>", table_cell_bold),
            Paragraph("Symptom Checker (<code>/symptom-checker</code>)", table_cell),
            Paragraph("<i>'In Step 2, watch our NLP engine in action: typing \"Severe headache and fever, but no cough\" extracts headache and fever while excluding cough, avoiding false positive feature inflation.'</i>", table_cell)
        ],
        [
            Paragraph("<b>40s – 60s</b>", table_cell_bold),
            Paragraph("Predictions & XAI (<code>/disease-predictions</code>)", table_cell),
            Paragraph("<i>'Our backend FastAPI server returns statistical differential conditions. In Explainable AI, we unpack the model log-probabilities showing exact positive drivers vs. penalizing absent features.'</i>", table_cell)
        ],
        [
            Paragraph("<b>60s – 75s</b>", table_cell_bold),
            Paragraph("Risk Triage (<code>/risk-assessment</code>)", table_cell),
            Paragraph("<i>'Safety is decoupled from machine learning. If acute red-flag symptoms occur, our independent triage engine immediately flags high-urgency care, overriding statistical scores.'</i>", table_cell)
        ],
        [
            Paragraph("<b>75s – 90s</b>", table_cell_bold),
            Paragraph("Clinical PDF (<code>/health-reports</code>)", table_cell),
            Paragraph("<i>'Clicking Download Doctor PDF produces a server-generated ReportLab document containing demographics, symptoms timeline, differential hypotheses, and discussion points for a physician.'</i>", table_cell)
        ]
    ]
    demo_table = Table(demo_data, colWidths=[65, 140, 335])
    demo_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), primary_color),
        ('GRID', (0,0), (-1,-1), 0.5, border_color),
        ('PADDING', (0,0), (-1,-1), 3.5),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('BACKGROUND', (0,1), (-1,1), colors.white),
        ('BACKGROUND', (0,2), (-1,2), card_bg),
        ('BACKGROUND', (0,3), (-1,3), colors.white),
        ('BACKGROUND', (0,4), (-1,4), card_bg),
        ('BACKGROUND', (0,5), (-1,5), colors.white),
    ]))
    story.append(demo_table)
    story.append(Spacer(1, 6))
    
    # Section 8: Anticipated Panel Cross-Questions & Model Defense
    story.append(Paragraph("8. Anticipated Panel Cross-Questions & Model Defense", sec_heading))
    qas = [
        (
            "Q1: How is your system different from asking ChatGPT or Google?",
            "Google provides ungrounded, panic-inducing links, and ChatGPT produces conversational text that lacks clinical structure and can bury emergency warnings. MediSaarthi AI enforces a structured clinical intake: negation-aware parsing, targeted adaptive questions, differential probabilities with feature-level XAI, independent emergency triage, and a doctor-ready PDF summary."
        ),
        (
            "Q2: What if your AI predicts the wrong condition and harms a patient?",
            "Safety is decoupled from the ML classifier. The system never outputs a definitive single diagnosis; it presents differential hypotheses labeled as model scores. Every screen contains a clear medical disclaimer. Most importantly, our independent rule-based emergency triage checks for red flags (chest pain, stroke FAST signs) and directs users to emergency care, overriding ML scores."
        ),
        (
            "Q3: Why did you choose Multinomial Naive Bayes over deep learning or complex neural networks?",
            "For discrete, binary clinical symptom vectors, Multinomial Naive Bayes is mathematically optimal, prevents catastrophic overfitting on tabular data, and executes in sub-millisecond inference time. Furthermore, MNB enables transparent feature log-odds computation (log P(x_i | c_k)), which directly powers our Explainable AI view without requiring opaque neural representations."
        ),
        (
            "Q4: How does your system handle negation, like 'I have fever but no headache'?",
            "Our NLP engine splits patient input into syntactic clauses and applies negation boundary patterns (`no`, `not`, `denies`, `without`). It identifies `fever` as present and adds it to the feature vector, while identifying `headache` as denied and excluding it, preventing false positive feature inflation."
        ),
        (
            "Q5: What are the project limitations and future enhancements?",
            "Current limitations include reliance on patient self-reported data without physical sensory telemetry (such as pulse oximetry or ECG) and lack of clinical trial validation. In future work, we plan to integrate Ayushman Bharat Digital Mission (ABDM) electronic health records, wearable IoT telemetry ingestion, and low-bandwidth WhatsApp messaging integration."
        )
    ]
    for q, a in qas:
        story.append(Paragraph(q, q_style))
        story.append(Paragraph(f"<b>Defense:</b> {a}", ans_style))
        story.append(Spacer(1, 3))
        
    story.append(Spacer(1, 6))
    story.append(HRFlowable(width="100%", thickness=0.5, color=border_color, spaceAfter=4))
    story.append(Paragraph("Generated for Allenhouse Group of Institutions B.Tech CSE Final Year Major Project • MediSaarthi AI System", header_style))
    
    doc.build(story)
    print(f"Presentation PDF successfully built at: {output_path}")

if __name__ == '__main__':
    target_path = "D:/Projects/AIHealthProject/MediSaarthi_AI_Presentation_and_Viva_Guide.pdf"
    build_presentation_pdf(target_path)
