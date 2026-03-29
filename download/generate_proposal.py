#!/usr/bin/env python3
"""
AI-Powered Automation Service Business Proposal
A premium, professional document for Consultoria Artificial
"""

import os
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import inch, cm
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY, TA_RIGHT
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Image, Table, TableStyle,
    PageBreak, ListFlowable, ListItem, KeepTogether
)
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase.pdfmetrics import registerFontFamily
from reportlab.graphics.shapes import Drawing, Rect, String, Line
from reportlab.graphics.charts.barcharts import VerticalBarChart
from reportlab.graphics.charts.piecharts import Pie
from reportlab.graphics.charts.linecharts import HorizontalLineChart
from reportlab.graphics.widgets.markers import makeMarker

# ========== FONT SETUP ==========
pdfmetrics.registerFont(TTFont('Times New Roman', '/usr/share/fonts/truetype/english/Times-New-Roman.ttf'))
pdfmetrics.registerFont(TTFont('Calibri', '/usr/share/fonts/truetype/english/calibri-regular.ttf'))
registerFontFamily('Times New Roman', normal='Times New Roman', bold='Times New Roman')
registerFontFamily('Calibri', normal='Calibri', bold='Calibri')

# ========== COLOR SCHEME ==========
PRIMARY_BLUE = colors.HexColor('#1A365D')
ACCENT_BLUE = colors.HexColor('#2B6CB0')
LIGHT_BLUE = colors.HexColor('#EBF8FF')
DARK_GRAY = colors.HexColor('#2D3748')
LIGHT_GRAY = colors.HexColor('#F7FAFC')
SUCCESS_GREEN = colors.HexColor('#38A169')
WARNING_ORANGE = colors.HexColor('#DD6B20')
WHITE = colors.white

# ========== PAGE SETUP ==========
PAGE_WIDTH, PAGE_HEIGHT = A4
MARGIN = 0.75 * inch

# ========== STYLES ==========
styles = getSampleStyleSheet()

# Cover page styles
cover_title = ParagraphStyle(
    'CoverTitle',
    fontName='Times New Roman',
    fontSize=36,
    leading=44,
    alignment=TA_CENTER,
    textColor=PRIMARY_BLUE,
    spaceAfter=20
)

cover_subtitle = ParagraphStyle(
    'CoverSubtitle',
    fontName='Times New Roman',
    fontSize=18,
    leading=26,
    alignment=TA_CENTER,
    textColor=ACCENT_BLUE,
    spaceAfter=30
)

# Main heading styles
heading1 = ParagraphStyle(
    'Heading1Custom',
    fontName='Times New Roman',
    fontSize=22,
    leading=28,
    alignment=TA_LEFT,
    textColor=PRIMARY_BLUE,
    spaceBefore=24,
    spaceAfter=12
)

heading2 = ParagraphStyle(
    'Heading2Custom',
    fontName='Times New Roman',
    fontSize=16,
    leading=22,
    alignment=TA_LEFT,
    textColor=ACCENT_BLUE,
    spaceBefore=16,
    spaceAfter=8
)

heading3 = ParagraphStyle(
    'Heading3Custom',
    fontName='Times New Roman',
    fontSize=13,
    leading=18,
    alignment=TA_LEFT,
    textColor=DARK_GRAY,
    spaceBefore=12,
    spaceAfter=6
)

# Body text styles
body_text = ParagraphStyle(
    'BodyText',
    fontName='Times New Roman',
    fontSize=11,
    leading=16,
    alignment=TA_JUSTIFY,
    textColor=DARK_GRAY,
    spaceBefore=4,
    spaceAfter=8,
    firstLineIndent=0
)

body_left = ParagraphStyle(
    'BodyLeft',
    fontName='Times New Roman',
    fontSize=11,
    leading=16,
    alignment=TA_LEFT,
    textColor=DARK_GRAY,
    spaceBefore=4,
    spaceAfter=8
)

# Highlighted box text
highlight_text = ParagraphStyle(
    'HighlightText',
    fontName='Times New Roman',
    fontSize=11,
    leading=16,
    alignment=TA_LEFT,
    textColor=DARK_GRAY,
    spaceBefore=4,
    spaceAfter=4
)

# Caption style
caption = ParagraphStyle(
    'Caption',
    fontName='Times New Roman',
    fontSize=10,
    leading=14,
    alignment=TA_CENTER,
    textColor=DARK_GRAY,
    spaceBefore=4,
    spaceAfter=12
)

# Table styles
table_header = ParagraphStyle(
    'TableHeader',
    fontName='Times New Roman',
    fontSize=11,
    leading=14,
    alignment=TA_CENTER,
    textColor=WHITE
)

table_cell = ParagraphStyle(
    'TableCell',
    fontName='Times New Roman',
    fontSize=10,
    leading=14,
    alignment=TA_CENTER,
    textColor=DARK_GRAY
)

table_cell_left = ParagraphStyle(
    'TableCellLeft',
    fontName='Times New Roman',
    fontSize=10,
    leading=14,
    alignment=TA_LEFT,
    textColor=DARK_GRAY
)

# CTA style
cta_style = ParagraphStyle(
    'CTA',
    fontName='Times New Roman',
    fontSize=14,
    leading=20,
    alignment=TA_CENTER,
    textColor=WHITE,
    spaceBefore=8,
    spaceAfter=8
)

# ========== HELPER FUNCTIONS ==========

def create_highlight_box(content, bg_color=LIGHT_BLUE, border_color=ACCENT_BLUE):
    """Create a highlighted information box"""
    data = [[Paragraph(content, highlight_text)]]
    table = Table(data, colWidths=[PAGE_WIDTH - 2*MARGIN - 20])
    table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), bg_color),
        ('BOX', (0, 0), (-1, -1), 2, border_color),
        ('LEFTPADDING', (0, 0), (-1, -1), 15),
        ('RIGHTPADDING', (0, 0), (-1, -1), 15),
        ('TOPPADDING', (0, 0), (-1, -1), 12),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 12),
    ]))
    return table

def create_stat_box(stat_value, stat_label, color=PRIMARY_BLUE):
    """Create a statistics highlight box"""
    content = f'''<font size="28" color="{color.hexval()}"><b>{stat_value}</b></font><br/>
    <font size="10" color="{DARK_GRAY.hexval()}">{stat_label}</font>'''
    data = [[Paragraph(content, ParagraphStyle('StatBox', alignment=TA_CENTER))]]
    table = Table(data, colWidths=[150])
    table.setStyle(TableStyle([
        ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('TOPPADDING', (0, 0), (-1, -1), 10),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 10),
    ]))
    return table

def create_bar_chart():
    """Create a bar chart showing efficiency improvements"""
    drawing = Drawing(400, 200)
    
    bc = VerticalBarChart()
    bc.x = 50
    bc.y = 30
    bc.height = 140
    bc.width = 320
    bc.data = [
        [40, 25, 15, 10],  # Before AI
        [15, 40, 55, 60],  # After AI
    ]
    bc.strokeColor = None
    bc.categoryAxis.labels.boxAnchor = 'ne'
    bc.categoryAxis.labels.dx = 8
    bc.categoryAxis.labels.dy = -2
    bc.categoryAxis.labels.fontName = 'Times New Roman'
    bc.categoryAxis.labels.fontSize = 9
    bc.categoryAxis.categoryNames = ['Manual Tasks', 'Data Analysis', 'Customer Service', 'Report Generation']
    bc.valueAxis.valueMin = 0
    bc.valueAxis.valueMax = 70
    bc.valueAxis.valueStep = 10
    bc.valueAxis.labels.fontName = 'Times New Roman'
    bc.valueAxis.labels.fontSize = 9
    bc.bars[0].fillColor = colors.HexColor('#CBD5E0')
    bc.bars[1].fillColor = ACCENT_BLUE
    bc.barWidth = 12
    bc.groupSpacing = 20
    
    drawing.add(bc)
    
    # Legend
    drawing.add(Rect(50, 180, 12, 12, fillColor=colors.HexColor('#CBD5E0'), strokeColor=None))
    drawing.add(String(68, 182, 'Before AI', fontName='Times New Roman', fontSize=9))
    drawing.add(Rect(150, 180, 12, 12, fillColor=ACCENT_BLUE, strokeColor=None))
    drawing.add(String(168, 182, 'After AI', fontName='Times New Roman', fontSize=9))
    
    return drawing

def create_pie_chart():
    """Create a pie chart showing cost distribution"""
    drawing = Drawing(300, 200)
    
    pc = Pie()
    pc.x = 80
    pc.y = 30
    pc.width = 130
    pc.height = 130
    pc.data = [35, 25, 20, 15, 5]
    pc.labels = ['Personnel', 'Operations', 'Marketing', 'Technology', 'Other']
    pc.slices.strokeWidth = 1
    pc.slices.strokeColor = WHITE
    pc.slices[0].fillColor = PRIMARY_BLUE
    pc.slices[1].fillColor = ACCENT_BLUE
    pc.slices[2].fillColor = colors.HexColor('#4299E1')
    pc.slices[3].fillColor = colors.HexColor('#90CDF4')
    pc.slices[4].fillColor = colors.HexColor('#BEE3F8')
    pc.slices.fontName = 'Times New Roman'
    pc.slices.fontSize = 9
    
    drawing.add(pc)
    
    # Legend
    y_pos = 180
    for i, label in enumerate(['Personnel (35%)', 'Operations (25%)', 'Marketing (20%)', 'Technology (15%)', 'Other (5%)']):
        fill_colors = [PRIMARY_BLUE, ACCENT_BLUE, colors.HexColor('#4299E1'), colors.HexColor('#90CDF4'), colors.HexColor('#BEE3F8')]
        drawing.add(Rect(230, y_pos, 10, 10, fillColor=fill_colors[i], strokeColor=None))
        drawing.add(String(248, y_pos + 2, label, fontName='Times New Roman', fontSize=9))
        y_pos -= 18
    
    return drawing

def create_line_chart():
    """Create a line chart showing ROI over time"""
    drawing = Drawing(400, 180)
    
    lc = HorizontalLineChart()
    lc.x = 50
    lc.y = 30
    lc.height = 120
    lc.width = 320
    lc.data = [
        [100, 120, 180, 260, 380, 520],  # Investment return
    ]
    lc.joinedLines = 1
    lc.lines[0].strokeColor = SUCCESS_GREEN
    lc.lines[0].strokeWidth = 3
    lc.lines[0].symbol = makeMarker('FilledCircle')
    lc.lines[0].symbol.size = 6
    lc.lines[0].symbol.fillColor = SUCCESS_GREEN
    lc.categoryAxis.labels.boxAnchor = 'ne'
    lc.categoryAxis.labels.fontName = 'Times New Roman'
    lc.categoryAxis.labels.fontSize = 9
    lc.categoryAxis.categoryNames = ['Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5', 'Month 6']
    lc.valueAxis.valueMin = 0
    lc.valueAxis.valueMax = 600
    lc.valueAxis.valueStep = 100
    lc.valueAxis.labels.fontName = 'Times New Roman'
    lc.valueAxis.labels.fontSize = 9
    
    drawing.add(lc)
    
    # Title
    drawing.add(String(200, 165, 'ROI Growth Over 6 Months', fontName='Times New Roman', fontSize=11, textAnchor='middle'))
    
    return drawing

def add_image_with_caption(story, image_path, caption_text, width=None):
    """Add an image with a caption"""
    if os.path.exists(image_path):
        if width is None:
            width = PAGE_WIDTH - 2*MARGIN - 40
        img = Image(image_path, width=width, height=width*0.6)
        img.hAlign = 'CENTER'
        story.append(img)
        story.append(Paragraph(f"<i>{caption_text}</i>", caption))
    else:
        story.append(Paragraph(f"[Image: {caption_text}]", caption))

# ========== MAIN DOCUMENT BUILDER ==========

def build_proposal():
    output_path = "/home/z/my-project/download/AI_Automation_Service_Proposal.pdf"
    
    doc = SimpleDocTemplate(
        output_path,
        pagesize=A4,
        leftMargin=MARGIN,
        rightMargin=MARGIN,
        topMargin=MARGIN,
        bottomMargin=MARGIN,
        title="AI_Automation_Service_Proposal",
        author="Z.ai",
        creator="Z.ai",
        subject="Professional AI-Powered Automation Service Business Proposal"
    )
    
    story = []
    
    # ========== COVER PAGE ==========
    story.append(Spacer(1, 60))
    
    # Hero image
    hero_path = "/home/z/my-project/download/proposal_images/hero_ai_automation.png"
    if os.path.exists(hero_path):
        hero_img = Image(hero_path, width=PAGE_WIDTH - 2*MARGIN, height=200)
        hero_img.hAlign = 'CENTER'
        story.append(hero_img)
    
    story.append(Spacer(1, 30))
    
    # Title
    story.append(Paragraph("<b>AI-Powered Automation</b>", cover_title))
    story.append(Paragraph("<b>Transforming Business Operations</b>", cover_title))
    story.append(Spacer(1, 20))
    
    # Subtitle
    story.append(Paragraph("A Strategic Proposal for Digital Transformation", cover_subtitle))
    story.append(Paragraph("Prepared by Consultoria Artificial", cover_subtitle))
    
    story.append(Spacer(1, 40))
    
    # Key value props
    value_props = [
        ["Reduce operational costs by up to 60%", "Increase productivity by 300%"],
        ["24/7 automated customer support", "Real-time data analytics & insights"]
    ]
    value_table = Table(value_props, colWidths=[(PAGE_WIDTH - 2*MARGIN)/2 - 10]*2)
    value_table.setStyle(TableStyle([
        ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
        ('FONTNAME', (0, 0), (-1, -1), 'Times New Roman'),
        ('FONTSIZE', (0, 0), (-1, -1), 11),
        ('TEXTCOLOR', (0, 0), (-1, -1), DARK_GRAY),
        ('TOPPADDING', (0, 0), (-1, -1), 8),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 8),
    ]))
    story.append(value_table)
    
    story.append(Spacer(1, 50))
    
    # Website and contact
    contact_style = ParagraphStyle('Contact', fontName='Times New Roman', fontSize=12, alignment=TA_CENTER, textColor=ACCENT_BLUE)
    story.append(Paragraph('<link href="https://www.consultoriartificial.com/"><b>www.consultoriartificial.com</b></link>', contact_style))
    
    story.append(PageBreak())
    
    # ========== EXECUTIVE SUMMARY ==========
    story.append(Paragraph("<b>Executive Summary</b>", heading1))
    
    exec_summary = """
    In today's rapidly evolving business landscape, companies face unprecedented challenges in maintaining operational efficiency while managing costs. 
    Traditional manual processes are no longer sufficient to meet the demands of modern consumers and competitive markets. 
    Our AI-powered automation service provides a comprehensive solution that transforms how businesses operate, enabling organizations 
    to achieve remarkable efficiency gains while significantly reducing operational expenses.
    """
    story.append(Paragraph(exec_summary.strip(), body_text))
    
    story.append(Spacer(1, 12))
    
    highlight_content = """
    <b>Key Value Proposition:</b> Our automation solutions deliver measurable ROI within 90 days, with clients reporting an average 
    cost reduction of 45% and productivity improvements exceeding 250%. We combine cutting-edge artificial intelligence 
    with industry-specific expertise to create customized automation workflows that seamlessly integrate with your existing systems.
    """
    story.append(create_highlight_box(highlight_content))
    
    story.append(Spacer(1, 18))
    
    # ========== THE CHALLENGE ==========
    story.append(Paragraph("<b>The Challenge: Why Businesses Need AI Automation</b>", heading1))
    
    challenge_intro = """
    Modern businesses across all industries are grappling with a fundamental disconnect between their operational capabilities 
    and market demands. The digital transformation wave has fundamentally altered customer expectations, creating a gap that 
    traditional processes cannot bridge. Organizations that fail to adapt risk losing market share to more agile competitors 
    who have embraced automation technologies. This section examines the critical challenges facing businesses today and 
    explains how AI-powered automation provides the solution.
    """
    story.append(Paragraph(challenge_intro.strip(), body_text))
    
    story.append(Paragraph("<b>Current Business Challenges</b>", heading2))
    
    challenges = [
        ("<b>Manual Process Inefficiency:</b> Employees spend up to 40% of their time on repetitive, low-value tasks that could be automated. This represents a massive opportunity cost, as talented professionals are diverted from strategic initiatives that drive business growth. The cumulative effect of these inefficiencies compounds over time, resulting in missed opportunities and reduced competitive advantage.",),
        ("<b>Rising Operational Costs:</b> Labor costs continue to increase while profit margins shrink. Companies struggle to maintain service quality while managing expenses, often leading to a compromise on customer experience. The traditional approach of hiring more staff to handle growing workloads is no longer economically sustainable.",),
        ("<b>Customer Expectations:</b> Modern consumers demand instant responses, personalized experiences, and 24/7 availability. Traditional business hours and manual support systems cannot meet these expectations, leading to customer dissatisfaction and churn. Studies show that 67% of customers will switch brands after a poor service experience.",),
        ("<b>Data Overload:</b> Organizations collect vast amounts of data but lack the tools to extract actionable insights. Without proper analysis, this data remains a liability rather than an asset. The inability to leverage data effectively puts businesses at a significant disadvantage in making informed decisions.",),
    ]
    
    for challenge in challenges:
        story.append(Paragraph("• " + challenge[0], body_left))
    
    story.append(Spacer(1, 12))
    
    # Add transformation image
    trans_path = "/home/z/my-project/download/proposal_images/business_transformation.png"
    add_image_with_caption(story, trans_path, "Figure 1: Digital transformation enables businesses to bridge the gap between traditional operations and modern market demands")
    
    # ========== THE SOLUTION ==========
    story.append(Paragraph("<b>Our Solution: Comprehensive AI Automation</b>", heading1))
    
    solution_intro = """
    Consultoria Artificial delivers a complete ecosystem of AI-powered automation solutions designed to address the specific 
    challenges facing modern businesses. Our approach combines advanced machine learning algorithms, natural language processing, 
    and robotic process automation (RPA) to create intelligent workflows that adapt and improve over time. Unlike off-the-shelf 
    solutions, our platform is designed to integrate seamlessly with your existing infrastructure, minimizing disruption while 
    maximizing results.
    """
    story.append(Paragraph(solution_intro.strip(), body_text))
    
    story.append(Paragraph("<b>Core Service Components</b>", heading2))
    
    # Services table
    services_data = [
        [Paragraph('<b>Service</b>', table_header), Paragraph('<b>Description</b>', table_header), Paragraph('<b>Key Benefits</b>', table_header)],
        [Paragraph('Intelligent Process Automation', table_cell_left), 
         Paragraph('Automate repetitive tasks with AI-powered workflows that learn and optimize continuously', table_cell_left),
         Paragraph('70% time savings, 95% accuracy, scalable operations', table_cell)],
        [Paragraph('AI Customer Support', table_cell_left),
         Paragraph('24/7 intelligent chatbots and virtual assistants that handle inquiries with human-like understanding', table_cell_left),
         Paragraph('Instant responses, 60% cost reduction, improved satisfaction', table_cell)],
        [Paragraph('Predictive Analytics', table_cell_left),
         Paragraph('Advanced data analysis that forecasts trends and identifies opportunities before competitors', table_cell_left),
         Paragraph('Data-driven decisions, competitive advantage, risk mitigation', table_cell)],
        [Paragraph('Document Processing', table_cell_left),
         Paragraph('Intelligent extraction and processing of documents, invoices, and contracts with minimal human intervention', table_cell_left),
         Paragraph('80% faster processing, error reduction, compliance assured', table_cell)],
        [Paragraph('Workflow Optimization', table_cell_left),
         Paragraph('AI-driven analysis and improvement of business processes for maximum efficiency', table_cell_left),
         Paragraph('Streamlined operations, reduced bottlenecks, enhanced productivity', table_cell)],
    ]
    
    services_table = Table(services_data, colWidths=[130, 200, 130])
    services_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), PRIMARY_BLUE),
        ('TEXTCOLOR', (0, 0), (-1, 0), WHITE),
        ('BACKGROUND', (0, 1), (-1, 1), WHITE),
        ('BACKGROUND', (0, 2), (-1, 2), LIGHT_GRAY),
        ('BACKGROUND', (0, 3), (-1, 3), WHITE),
        ('BACKGROUND', (0, 4), (-1, 4), LIGHT_GRAY),
        ('BACKGROUND', (0, 5), (-1, 5), WHITE),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#E2E8F0')),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
        ('TOPPADDING', (0, 0), (-1, -1), 8),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 8),
    ]))
    story.append(services_table)
    story.append(Paragraph("<i>Table 1: Comprehensive AI Automation Services Portfolio</i>", caption))
    
    # ========== BENEFITS SECTION ==========
    story.append(Paragraph("<b>Proven Benefits & Measurable Results</b>", heading1))
    
    benefits_intro = """
    Our AI automation solutions deliver transformative results that directly impact your bottom line. We measure success 
    through concrete metrics and provide transparent reporting on all key performance indicators. The following data 
    represents average results from our client portfolio, demonstrating the substantial value our services deliver 
    across multiple dimensions of business operations.
    """
    story.append(Paragraph(benefits_intro.strip(), body_text))
    
    story.append(Spacer(1, 12))
    
    # Stats row
    stats_data = [
        [create_stat_box("60%", "Cost Reduction"), 
         create_stat_box("300%", "Productivity Increase", SUCCESS_GREEN),
         create_stat_box("24/7", "Availability"),
         create_stat_box("90%", "Customer Satisfaction", SUCCESS_GREEN)]
    ]
    stats_table = Table(stats_data, colWidths=[(PAGE_WIDTH - 2*MARGIN)/4]*4)
    stats_table.setStyle(TableStyle([
        ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
    ]))
    story.append(stats_table)
    
    story.append(Spacer(1, 18))
    
    # Time Savings
    story.append(Paragraph("<b>Time Savings Analysis</b>", heading2))
    
    time_text = """
    One of the most immediate and impactful benefits of AI automation is the dramatic reduction in time spent on routine tasks. 
    Our analysis across diverse industries reveals consistent patterns of time savings that translate directly into cost 
    reductions and capacity increases. Employees previously burdened with repetitive data entry, document processing, and 
    routine customer inquiries can redirect their expertise toward high-value strategic initiatives.
    """
    story.append(Paragraph(time_text.strip(), body_text))
    
    # Time savings chart
    story.append(create_bar_chart())
    story.append(Paragraph("<i>Figure 2: Time Allocation Comparison - Before vs After AI Implementation (percentage of workday)</i>", caption))
    
    story.append(Spacer(1, 12))
    
    # Cost Savings
    story.append(Paragraph("<b>Cost Savings Breakdown</b>", heading2))
    
    cost_text = """
    AI automation delivers substantial cost savings across multiple operational areas. The following analysis shows the 
    typical cost distribution before automation and the significant reductions achieved after implementation. These savings 
    compound over time, with many clients achieving full return on investment within the first 90 days of deployment.
    """
    story.append(Paragraph(cost_text.strip(), body_text))
    
    # Cost savings image
    cost_path = "/home/z/my-project/download/proposal_images/cost_savings.png"
    add_image_with_caption(story, cost_path, "Figure 3: Cost optimization through intelligent automation creates sustainable financial advantages", width=280)
    
    # ROI Chart
    story.append(Paragraph("<b>Return on Investment Timeline</b>", heading2))
    
    roi_text = """
    Our clients consistently achieve positive ROI within the first quarter of implementation. The following projection 
    illustrates the typical investment return trajectory over a six-month period, based on aggregate client data. 
    Initial investments are typically recovered within 60-90 days, with compounding returns accelerating thereafter 
    as the AI systems continue to learn and optimize processes.
    """
    story.append(Paragraph(roi_text.strip(), body_text))
    
    story.append(create_line_chart())
    story.append(Paragraph("<i>Figure 4: Cumulative ROI Growth Over Implementation Period (indexed to initial investment = 100)</i>", caption))
    
    # ========== REAL WORLD EXAMPLE ==========
    story.append(Paragraph("<b>Real-World Success Story</b>", heading1))
    
    case_intro = """
    The following case study demonstrates the transformative impact of our AI automation solutions in a real business 
    context. This mid-sized retail company faced challenges common to many organizations: increasing customer service 
    demands, rising operational costs, and difficulty scaling operations efficiently. Their journey with AI automation 
    provides a concrete example of the benefits achievable through strategic implementation.
    """
    story.append(Paragraph(case_intro.strip(), body_text))
    
    story.append(Paragraph("<b>Client Profile: Regional Retail Chain</b>", heading2))
    
    client_details = """
    <b>Industry:</b> Retail & E-commerce<br/>
    <b>Size:</b> 150 employees, 12 locations<br/>
    <b>Challenge:</b> Customer service overwhelmed during peak periods, manual inventory management causing stockouts, 
    data entry consuming 800+ hours monthly, inability to scale customer support cost-effectively<br/>
    <b>Goals:</b> Reduce operational costs by 40%, improve customer satisfaction scores, automate routine processes, 
    and enable data-driven decision making across the organization
    """
    story.append(create_highlight_box(client_details, LIGHT_GRAY, ACCENT_BLUE))
    
    story.append(Spacer(1, 12))
    
    story.append(Paragraph("<b>Implementation & Results</b>", heading2))
    
    # Results table
    results_data = [
        [Paragraph('<b>Metric</b>', table_header), Paragraph('<b>Before AI</b>', table_header), Paragraph('<b>After AI</b>', table_header), Paragraph('<b>Improvement</b>', table_header)],
        [Paragraph('Monthly Customer Inquiries Handled', table_cell), Paragraph('5,000', table_cell), Paragraph('25,000', table_cell), Paragraph('<b>400%</b>', table_cell)],
        [Paragraph('Average Response Time', table_cell), Paragraph('4 hours', table_cell), Paragraph('< 1 minute', table_cell), Paragraph('<b>99.6%</b>', table_cell)],
        [Paragraph('Customer Satisfaction Score', table_cell), Paragraph('72%', table_cell), Paragraph('94%', table_cell), Paragraph('<b>+22 pts</b>', table_cell)],
        [Paragraph('Monthly Data Entry Hours', table_cell), Paragraph('800', table_cell), Paragraph('120', table_cell), Paragraph('<b>85% reduction</b>', table_cell)],
        [Paragraph('Inventory Accuracy', table_cell), Paragraph('78%', table_cell), Paragraph('98%', table_cell), Paragraph('<b>+20 pts</b>', table_cell)],
        [Paragraph('Annual Cost Savings', table_cell), Paragraph('-', table_cell), Paragraph('$420,000', table_cell), Paragraph('<b>New savings</b>', table_cell)],
    ]
    
    results_table = Table(results_data, colWidths=[160, 90, 90, 100])
    results_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), PRIMARY_BLUE),
        ('TEXTCOLOR', (0, 0), (-1, 0), WHITE),
        ('BACKGROUND', (0, 1), (-1, 1), WHITE),
        ('BACKGROUND', (0, 2), (-1, 2), LIGHT_GRAY),
        ('BACKGROUND', (0, 3), (-1, 3), WHITE),
        ('BACKGROUND', (0, 4), (-1, 4), LIGHT_GRAY),
        ('BACKGROUND', (0, 5), (-1, 5), WHITE),
        ('BACKGROUND', (0, 6), (-1, 6), LIGHT_GRAY),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#E2E8F0')),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
        ('TOPPADDING', (0, 0), (-1, -1), 8),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 8),
    ]))
    story.append(results_table)
    story.append(Paragraph("<i>Table 2: Measurable Business Impact - Client Success Metrics</i>", caption))
    
    # Team success image
    team_path = "/home/z/my-project/download/proposal_images/team_success.png"
    add_image_with_caption(story, team_path, "Figure 5: Empowered teams focus on strategic initiatives while AI handles routine operations")
    
    testimonial = """
    <b>Client Testimonial:</b><br/>
    <i>"Implementing Consultoria Artificial's automation solutions transformed our operations. We've not only achieved 
    our cost reduction targets but discovered new capabilities we didn't know were possible. Our team now focuses on 
    strategic growth initiatives instead of drowning in paperwork. The ROI exceeded our projections within the first 
    two months."</i><br/>
    — Operations Director, Regional Retail Chain
    """
    story.append(create_highlight_box(testimonial))
    
    # ========== SERVICE PACKAGES ==========
    story.append(Paragraph("<b>Service Packages & Pricing</b>", heading1))
    
    pricing_intro = """
    We offer flexible service tiers designed to meet the diverse needs of organizations at different stages of their 
    automation journey. Each package includes our core AI technology platform, with varying levels of customization, 
    support, and advanced features. Our transparent pricing model ensures you know exactly what you're getting, 
    with no hidden fees or surprise charges.
    """
    story.append(Paragraph(pricing_intro.strip(), body_text))
    
    story.append(Spacer(1, 12))
    
    # Pricing table
    pricing_data = [
        [Paragraph('<b>Feature</b>', table_header), 
         Paragraph('<b>Starter</b>', table_header), 
         Paragraph('<b>Professional</b>', table_header), 
         Paragraph('<b>Enterprise</b>', table_header)],
        [Paragraph('AI Chatbot Agents', table_cell_left), Paragraph('1', table_cell), Paragraph('5', table_cell), Paragraph('Unlimited', table_cell)],
        [Paragraph('Process Automation Workflows', table_cell_left), Paragraph('3', table_cell), Paragraph('15', table_cell), Paragraph('Unlimited', table_cell)],
        [Paragraph('Monthly AI Interactions', table_cell_left), Paragraph('5,000', table_cell), Paragraph('50,000', table_cell), Paragraph('Unlimited', table_cell)],
        [Paragraph('Document Processing (pages/month)', table_cell_left), Paragraph('1,000', table_cell), Paragraph('10,000', table_cell), Paragraph('Unlimited', table_cell)],
        [Paragraph('Analytics Dashboard', table_cell_left), Paragraph('Basic', table_cell), Paragraph('Advanced', table_cell), Paragraph('Custom + API', table_cell)],
        [Paragraph('Integration Support', table_cell_left), Paragraph('Email', table_cell), Paragraph('Priority', table_cell), Paragraph('Dedicated Team', table_cell)],
        [Paragraph('Implementation Time', table_cell_left), Paragraph('2 weeks', table_cell), Paragraph('4 weeks', table_cell), Paragraph('Custom', table_cell)],
        [Paragraph('Training Sessions', table_cell_left), Paragraph('2', table_cell), Paragraph('5', table_cell), Paragraph('Unlimited', table_cell)],
        [Paragraph('Support Availability', table_cell_left), Paragraph('Business hours', table_cell), Paragraph('Extended', table_cell), Paragraph('24/7', table_cell)],
        [Paragraph('<b>Monthly Investment</b>', table_cell_left), Paragraph('<b>$1,499</b>', table_cell), Paragraph('<b>$4,999</b>', table_cell), Paragraph('<b>Custom</b>', table_cell)],
    ]
    
    pricing_table = Table(pricing_data, colWidths=[160, 90, 90, 100])
    pricing_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), PRIMARY_BLUE),
        ('TEXTCOLOR', (0, 0), (-1, 0), WHITE),
        ('BACKGROUND', (0, 1), (-1, -1), WHITE),
        ('BACKGROUND', (1, 1), (1, -1), colors.HexColor('#F0FFF4')),
        ('BACKGROUND', (2, 1), (2, -1), colors.HexColor('#EBF8FF')),
        ('BACKGROUND', (3, 1), (3, -1), colors.HexColor('#FAF5FF')),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#E2E8F0')),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
        ('TOPPADDING', (0, 0), (-1, -1), 6),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(pricing_table)
    story.append(Paragraph("<i>Table 3: Service Package Comparison - Choose the tier that matches your automation needs</i>", caption))
    
    # Package highlights
    story.append(Spacer(1, 12))
    
    starter_note = """
    <b>Starter Package:</b> Perfect for small businesses and teams beginning their automation journey. Ideal for 
    automating specific processes or piloting AI capabilities before broader rollout.
    """
    story.append(create_highlight_box(starter_note, colors.HexColor('#F0FFF4'), SUCCESS_GREEN))
    
    story.append(Spacer(1, 8))
    
    pro_note = """
    <b>Professional Package:</b> Designed for growing organizations with multiple departments and complex workflows. 
    Most popular choice for businesses seeking comprehensive automation across operations.
    """
    story.append(create_highlight_box(pro_note, LIGHT_BLUE, ACCENT_BLUE))
    
    story.append(Spacer(1, 8))
    
    enterprise_note = """
    <b>Enterprise Package:</b> Full-scale automation transformation for large organizations. Includes custom 
    development, dedicated support team, and unlimited scalability. Contact us for custom pricing.
    """
    story.append(create_highlight_box(enterprise_note, colors.HexColor('#FAF5FF'), colors.HexColor('#805AD5')))
    
    # ========== IMPLEMENTATION PROCESS ==========
    story.append(Paragraph("<b>Implementation Process</b>", heading1))
    
    impl_intro = """
    Our structured implementation methodology ensures smooth deployment with minimal disruption to your operations. 
    We follow a proven four-phase approach that has been refined through hundreds of successful deployments across 
    diverse industries. Each phase includes defined milestones, deliverables, and success criteria to ensure 
    transparency and accountability throughout the process.
    """
    story.append(Paragraph(impl_intro.strip(), body_text))
    
    # Implementation phases
    phases = [
        ("<b>Phase 1: Discovery & Assessment (Week 1-2)</b>", 
         "Comprehensive analysis of your current processes, pain points, and automation opportunities. We conduct stakeholder interviews, process mapping, and technology assessment to create a detailed implementation roadmap tailored to your specific needs and objectives."),
        ("<b>Phase 2: Solution Design (Week 2-3)</b>", 
         "Custom configuration of AI models and automation workflows based on your requirements. Our team designs the optimal solution architecture, defines integration points with your existing systems, and creates detailed documentation for all automated processes."),
        ("<b>Phase 3: Implementation & Testing (Week 3-4)</b>", 
         "Deployment of automation solutions in a controlled environment with rigorous testing. We validate accuracy, performance, and reliability before production rollout, ensuring all systems meet our quality standards and your business requirements."),
        ("<b>Phase 4: Launch & Optimization (Ongoing)</b>", 
         "Production deployment with real-time monitoring and continuous improvement. Our AI systems learn from every interaction, constantly improving performance. Regular optimization reviews ensure maximum value extraction from your automation investment."),
    ]
    
    for phase_title, phase_desc in phases:
        story.append(Paragraph(phase_title, heading3))
        story.append(Paragraph(phase_desc, body_text))
    
    # ========== CALL TO ACTION ==========
    story.append(Spacer(1, 20))
    story.append(Paragraph("<b>Ready to Transform Your Business?</b>", heading1))
    
    cta_text = """
    The future of business operations is intelligent, automated, and data-driven. Organizations that embrace AI 
    automation today will lead their industries tomorrow. Consultoria Artificial is ready to guide your transformation 
    journey with proven solutions, expert support, and measurable results.
    """
    story.append(Paragraph(cta_text.strip(), body_text))
    
    story.append(Spacer(1, 12))
    
    # CTA Box
    cta_box_content = """
    <b>Schedule Your Free Consultation Today</b><br/><br/>
    Our automation experts are ready to analyze your business processes and identify opportunities for transformation.<br/><br/>
    <b>Visit:</b> <link href="https://www.consultoriartificial.com/">www.consultoriartificial.com</link><br/>
    <b>Email:</b> contact@consultoriartificial.com<br/><br/>
    <i>Free process assessment • Custom solution design • ROI projection</i>
    """
    
    cta_data = [[Paragraph(cta_box_content, ParagraphStyle('CTABox', fontName='Times New Roman', fontSize=12, 
                                                           alignment=TA_CENTER, textColor=WHITE, leading=18))]]
    cta_table = Table(cta_data, colWidths=[PAGE_WIDTH - 2*MARGIN - 40])
    cta_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), PRIMARY_BLUE),
        ('BOX', (0, 0), (-1, -1), 0, WHITE),
        ('LEFTPADDING', (0, 0), (-1, -1), 20),
        ('RIGHTPADDING', (0, 0), (-1, -1), 20),
        ('TOPPADDING', (0, 0), (-1, -1), 20),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 20),
    ]))
    story.append(cta_table)
    
    story.append(Spacer(1, 20))
    
    # Final note
    final_note = """
    <b>Our Guarantee:</b> We are committed to your success. If our solutions don't deliver the promised results within 
    the first 90 days, we'll work with you to optimize performance or refund your investment. Your satisfaction is our priority.
    """
    story.append(create_highlight_box(final_note, colors.HexColor('#FFF5F5'), colors.HexColor('#E53E3E')))
    
    # Build document
    doc.build(story)
    print(f"PDF created successfully: {output_path}")
    return output_path

if __name__ == "__main__":
    build_proposal()
