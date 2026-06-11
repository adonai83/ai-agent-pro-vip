#!/usr/bin/env python3
# -*- coding: utf-8 -*-

from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import cm
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
    PageBreak, HRFlowable,
)
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import os

# ── Register Unicode font (hỗ trợ tiếng Việt) ────────────────────────────────
FONT_PATH = "/Library/Fonts/Arial Unicode.ttf"
pdfmetrics.registerFont(TTFont("ArialUni", FONT_PATH))
pdfmetrics.registerFont(TTFont("ArialUni-Bold", FONT_PATH))  # dùng cùng file, bold qua style
F_NORMAL = "ArialUni"
F_BOLD   = "ArialUni"   # ReportLab sẽ fake-bold qua fontSize nếu cần

# ── Output path ───────────────────────────────────────────────────────────────
OUTPUT = os.path.join(
    os.path.dirname(os.path.abspath(__file__)),
    "Hướng-Dẫn-30-Agents-AI-Agent-Kit-Pro-v2.4.pdf"
)

# ── Màu sắc ───────────────────────────────────────────────────────────────────
C_DARK    = colors.HexColor("#1a1a1a")
C_ACCENT  = colors.HexColor("#2563eb")
C_GOLD    = colors.HexColor("#d97706")
C_GREEN   = colors.HexColor("#16a34a")
C_RED     = colors.HexColor("#dc2626")
C_LIGHT   = colors.HexColor("#f8fafc")
C_BORDER  = colors.HexColor("#e2e8f0")
C_MUTED   = colors.HexColor("#64748b")
C_PURPLE  = colors.HexColor("#7c3aed")

# ── Styles ────────────────────────────────────────────────────────────────────
def make_styles():
    return {
        "toc_header":   ParagraphStyle("toch", fontName=F_BOLD, fontSize=18,
                            textColor=C_DARK, spaceAfter=12, spaceBefore=8, leading=26),
        "toc_group":    ParagraphStyle("tocg", fontName=F_BOLD, fontSize=11,
                            textColor=C_ACCENT, leftIndent=0, spaceAfter=4,
                            spaceBefore=8, leading=17),
        "toc_item":     ParagraphStyle("toci", fontName=F_NORMAL, fontSize=10,
                            textColor=C_DARK, leftIndent=14, spaceAfter=3, leading=15),
        "h2":           ParagraphStyle("h2", fontName=F_BOLD, fontSize=12,
                            textColor=C_ACCENT, spaceAfter=5, spaceBefore=10, leading=18),
        "h3":           ParagraphStyle("h3", fontName=F_BOLD, fontSize=10,
                            textColor=C_DARK, spaceAfter=4, spaceBefore=5, leading=15),
        "body":         ParagraphStyle("body", fontName=F_NORMAL, fontSize=10,
                            textColor=C_DARK, spaceAfter=4, leading=15, alignment=TA_JUSTIFY),
        "bullet":       ParagraphStyle("bullet", fontName=F_NORMAL, fontSize=10,
                            textColor=C_DARK, leftIndent=14, spaceAfter=3, leading=15),
        "agent_desc":   ParagraphStyle("adesc", fontName=F_NORMAL, fontSize=10,
                            textColor=C_DARK, spaceAfter=10, leading=16, alignment=TA_JUSTIFY),
    }

S = make_styles()

# ── Dữ liệu 30 Agents ────────────────────────────────────────────────────────
AGENTS = [
    # ── Core 9 Agents ────────────────────────────────────────────────────────
    {
        "num": "01", "group": "Core 9 Agents",
        "emoji": "🔍", "name": "Offer Agent",
        "role": "Chuyên gia Nghiên cứu Thị trường & Thiết kế Offer",
        "color": C_ACCENT,
        "desc": (
            "Offer Agent là nền tảng trí tuệ của toàn bộ hệ thống. "
            "Biến dữ liệu thị trường thô thành cơ hội kinh doanh rõ ràng, "
            "thiết kế offer có giá trị cao và định vị sản phẩm khác biệt so với đối thủ."
        ),
        "expertise": [
            "Market Intelligence: Phát hiện xu hướng ẩn, map pain hierarchy khách hàng, đánh giá quy mô thị trường",
            "Competitive Intelligence: Phân tích đối thủ, tìm gap cơ hội, xây dựng chiến lược khác biệt",
            "Offer Architecture: Thiết kế value proposition, cấu trúc pricing, đóng gói deliverables",
        ],
        "methodology": "RAPP Framework: Research → Analyze → Position → Package",
        "commands": ["/agent-research [niche]", "/agent-competitor [name]", "/agent-offer [product]"],
        "skills": ["market-research", "competitor-analysis", "offer-packaging"],
        "when": "Bắt đầu kinh doanh, ra sản phẩm mới, muốn re-position brand trên thị trường",
    },
    {
        "num": "02", "group": "Core 9 Agents",
        "emoji": "🎯", "name": "Attraction Agent",
        "role": "Growth Strategist & Content Architect",
        "color": C_ACCENT,
        "desc": (
            "Thiết kế kênh thu hút khách hàng trên nhiều nền tảng. "
            "Xây dựng phễu bán hàng, tạo nội dung chuẩn theo từng platform, "
            "và kỹ thuật lead magnet để kéo khách hàng vào hệ sinh thái."
        ),
        "expertise": [
            "Funnel Architecture: Customer journey awareness → consideration → conversion đa bước",
            "Multi-Platform Content: Facebook/Instagram/TikTok/YouTube/Zalo/Blog SEO",
            "Lead Magnet Studio: Ebook, quiz funnel, mini-course, webinar registration assets",
        ],
        "methodology": "MAP Framework: Map → Create → Capture (kế hoạch 30/60/90 ngày)",
        "commands": ["/agent-funnel [type]", "/agent-content [platform] [type]", "/agent-lead-magnet [type] [topic]"],
        "skills": ["funnel-architecture", "content-creation", "lead-magnet-builder"],
        "when": "Cần thu hút khách mới, xây dựng kênh content, tạo lead magnet miễn phí",
    },
    {
        "num": "03", "group": "Core 9 Agents",
        "emoji": "✍️", "name": "Conversion Agent",
        "role": "Chuyên gia Kiến trúc Bán hàng",
        "color": C_ACCENT,
        "desc": (
            "Xây dựng hệ thống chuyển đổi, không chỉ viết copy. "
            "Thiết kế luồng thuyết phục loại bỏ ma sát, xử lý phản đối trước khi xuất hiện, "
            "làm cho việc mua hàng trở nên tự nhiên. Triết lý: 'Sales is architecture, not artistry.'"
        ),
        "expertise": [
            "Copy Frameworks: AIDA, PAS, BAB, 4Ps — chọn đúng khung cho từng tình huống",
            "Sales Page Blueprint: 12 section chuyển đổi cao với bằng chứng xã hội",
            "Objection Handler: Hệ thống FAQ, trust builder, risk reversal đảo ngược rủi ro",
        ],
        "methodology": "Diagnose → Prescribe → Demolish objections → Direct to action",
        "commands": ["/agent-sales-page [action] [product]", "/agent-copy [framework] [context]", "/agent-objection [category] [product]"],
        "skills": ["sales-page-blueprint", "copywriting", "objection-handler"],
        "when": "Cần trang bán hàng, viết copy quảng cáo, xử lý kiến nghị của khách hàng nghi ngờ",
    },
    {
        "num": "04", "group": "Core 9 Agents",
        "emoji": "📦", "name": "Deliver Agent",
        "role": "Kiến trúc sư Hệ thống Tự động hóa",
        "color": C_ACCENT,
        "desc": (
            "Chuyển đổi fulfillment thủ công thành hệ thống tự động hóa: "
            "thanh toán → xác nhận → giao sản phẩm → thông báo → follow-up — "
            "tất cả không cần con người can thiệp."
        ),
        "expertise": [
            "Payment Gateway: SePay VietQR, 44+ ngân hàng Việt Nam, webhook tự động",
            "Telegram Bot: Thông báo đơn hàng real-time, daily revenue summary",
            "Digital Delivery: Email, protected page, Telegram file, Google Drive/Notion",
            "Landing Page & Deploy: HTML landing page tích hợp tracking + Vercel deployment",
        ],
        "methodology": "Zero-touch delivery: Payment → Webhook → Notify → Deliver → Follow-up",
        "commands": ["/agent-payment-setup", "/agent-notification", "/agent-delivery", "/agent-landing-page", "/agent-deploy", "/agent-payment-embed"],
        "skills": ["payment-setup-guide", "notification-setup-guide", "delivery-setup-guide", "landing-page-builder", "vercel-deployment", "payment-embed"],
        "when": "Cần setup thanh toán VietQR, tự động giao file/khóa học, deploy landing page",
    },
    {
        "num": "05", "group": "Core 9 Agents",
        "emoji": "📊", "name": "Insights Agent",
        "role": "Chuyên gia Phân tích Hiệu suất",
        "color": C_ACCENT,
        "desc": (
            "Biến dữ liệu thô thành insight có thể hành động ngay. "
            "Theo dõi chỉ số mạng xã hội, doanh thu, lợi nhuận "
            "và đưa ra các khuyến nghị tối ưu hóa cụ thể theo từng nền tảng."
        ),
        "expertise": [
            "Social Analytics: Facebook/Instagram/TikTok/YouTube — engagement, reach, content performance",
            "Revenue Intelligence: Sales tracking, AOV, LTV, profit margin, ROAS đa kênh",
            "Optimization Advisory: Gap analysis, priority ranking theo ma trận impact/effort",
        ],
        "methodology": "Data → Insight → Action (multi-platform attribution)",
        "commands": ["/agent-analytics [platform] [period]", "/agent-revenue [period]", "/agent-optimize [area]"],
        "skills": ["social-analytics", "revenue-report", "optimization-advisor"],
        "when": "Cần báo cáo định kỳ, phân tích hiệu quả nội dung, tìm cơ hội tăng trưởng",
    },
    {
        "num": "06", "group": "Core 9 Agents",
        "emoji": "🎨", "name": "Brand Agent",
        "role": "Chiến lược gia Thương hiệu — Nguồn Sự thật Duy nhất",
        "color": C_ACCENT,
        "desc": (
            "Xây dựng hệ thống brand nhất quán: màu sắc, typography, giọng nói, "
            "guidelines nội dung. Tất cả agent khác tham chiếu output của Brand Agent "
            "khi tạo nội dung. Chạy /agent-brand full MỘT LẦN cho mỗi business."
        ),
        "expertise": [
            "Brand Discovery: Mission/vision/values, 12 Jungian archetypes, brand essence 3-5 từ",
            "Visual Identity: Bảng màu hex, typography, logo direction, imagery style guide",
            "Brand Voice: Tone spectrum, vocabulary do/don't, chiến lược trộn Việt-Anh",
            "Content-Brand Sync: QA mechanism, brand check function cho tất cả output",
        ],
        "methodology": "Discover → Design → Document → Deploy (Ngày 1 → Ngày 2)",
        "commands": ["/agent-brand [type]", "/agent-voice [persona]", "/agent-visual [element]", "/agent-brand-check"],
        "skills": ["brand-discovery", "visual-identity", "brand-voice", "content-brand-sync"],
        "when": "Bắt đầu xây brand mới, re-brand, kiểm tra nhất quán nội dung đa kênh",
    },
    {
        "num": "07", "group": "Core 9 Agents",
        "emoji": "🚀", "name": "Ads Agent",
        "role": "Chuyên gia Performance Marketing",
        "color": C_ACCENT,
        "desc": (
            "Tối ưu FB Ads + TikTok Ads dựa trên dữ liệu thực tế từ GA4, Clarity, "
            "và platform API. BẮT BUỘC chạy gate check 4 stages trước khi phân tích. "
            "Không đoán mò — mọi quyết định đều dựa trên data."
        ),
        "expertise": [
            "GA4 Integration: Data API v1/v2 — sessions, conversions, funnel drop-off attribution",
            "Clarity Heatmap: Session recording, click map, scroll depth analysis",
            "FB Ads Optimizer: Scale/kill/test — Marketing API v22 curl library production-tested",
            "TikTok Ads Optimizer: Marketing API v1.3 + token refresh tự động",
            "Creative Generator: 5 variations theo winning patterns thực tế",
        ],
        "methodology": "Gate Check 4 Stages → Tracking → Integration → Analysis → Optimize",
        "commands": ["/agent-fb-ads", "/agent-tiktok-ads", "/agent-ga4", "/agent-clarity", "/agent-ad-creative", "/agent-integration"],
        "skills": ["ads-integration", "ga4-integration", "clarity-heatmap", "fb-ads-optimizer", "tiktok-ads-optimizer", "ads-creative-generator"],
        "when": "Chạy quảng cáo Facebook/TikTok, cần tối ưu ROAS, phân tích hiệu quả ads",
    },
    {
        "num": "08", "group": "Core 9 Agents",
        "emoji": "📍", "name": "Tracking Agent",
        "role": "Chuyên gia Tracking Sự kiện — 4 Nền tảng",
        "color": C_ACCENT,
        "desc": (
            "Quản lý lớp sự kiện trên 4 nền tảng (Meta Pixel, GA4, TikTok Pixel, Clarity) "
            "đồng thời. Sử dụng shared trackEvent() function đảm bảo nhất quán. "
            "Tracking sai = data sai = quyết định sai."
        ),
        "expertise": [
            "HTML Event Injection: Shared trackEvent() — 1 function, 4 platform cùng lúc",
            "Pixel Event Management: Meta Pixel catalog + Custom Conversions cho tối ưu ads",
            "Clarity Tag Management: Custom tags, phân khúc session theo hành vi người dùng",
            "Event Taxonomy: snake_case GA4, PascalCase FB — quy chuẩn đặt tên sự kiện",
        ],
        "methodology": "Inject → Validate → Preview → Deploy (không bỏ qua bước nào)",
        "commands": ["/agent-tracking-event [add/update/remove]", "/agent-tracking-audit [scope]", "/agent-tracking-codes [preview/production]"],
        "skills": ["html-event-injection", "pixel-event-management", "clarity-tag-management", "event-taxonomy"],
        "when": "Cần thêm sự kiện mới, audit tracking, deploy code tracking an toàn",
    },
    {
        "num": "09", "group": "Core 9 Agents",
        "emoji": "👑", "name": "Orchestrator Agent",
        "role": "Điều phối viên Tổng — Routes Tất cả Requests",
        "color": C_ACCENT,
        "desc": (
            "Điều phối toàn bộ hệ thống. Khi request phù hợp nhiều agent, "
            "Orchestrator phân tích, chia nhỏ, phân công từng agent, "
            "rồi tổng hợp kết quả. Chạy daily/weekly/anomaly workflows tự động."
        ),
        "expertise": [
            "Request Routing: Decision tree phân luồng đến đúng agent",
            "Multi-Agent Workflow: Sequential / parallel / conditional chains",
            "Daily Monitoring: 8:30 sáng pull data + anomaly detection tự động",
            "Weekly Optimization: Chủ nhật 8 tối — strategic review toàn diện",
            "Anomaly Response: Điều tra khẩn cấp + đề xuất fix + notify stakeholders",
        ],
        "methodology": "Route → Delegate → Monitor → Synthesize → Report",
        "commands": ["/agent-orchestrate [request]", "/agent-daily-report", "/agent-weekly-review", "/agent-anomaly-check"],
        "skills": ["request-routing", "multi-agent-workflow", "daily-monitoring", "weekly-optimization", "anomaly-response"],
        "when": "Request phức tạp cần nhiều agent, daily/weekly automation, khi có sự cố",
    },
    # ── 4 Senior Strategic ───────────────────────────────────────────────────
    {
        "num": "10", "group": "4 Senior Strategic",
        "emoji": "💰", "name": "Ads Lead — Sarah",
        "role": "Senior Media Buyer — 10 năm kinh nghiệm",
        "color": C_GOLD,
        "desc": (
            "Chuyên gia chiến lược quảng cáo với 10 năm kinh nghiệm thực chiến. "
            "Cho ra quyết định scale/kill/test dựa trên data thực, "
            "không generic advice. Triết lý: ROAS > vanity metrics."
        ),
        "expertise": [
            "KILL: ROAS <1.5x VÀ Spend >500K → kill ngay; Frequency >4 VÀ CTR giảm >30% → fatigue",
            "SCALE: ROAS >2.5x VÀ Spend ổn định → scale +30% mỗi 24h; CPA <0.7x target → scale +50%",
            "TEST: LAL 1% từ buyer list >100, interest stack mới, creative angle mới chưa thử",
        ],
        "methodology": "3-day window analysis → KILL/SCALE/TEST decision → Execute qua Ads Ops",
        "commands": ["/agent-ads-strategy [campaign-id]"],
        "skills": ["fb-ads-optimizer", "tiktok-ads-optimizer", "ads-creative-generator"],
        "when": "Cần quyết định chiến lược scale/kill campaign, phân tích performance 3-7 ngày",
    },
    {
        "num": "11", "group": "4 Senior Strategic",
        "emoji": "📊", "name": "CRO Lead — David",
        "role": "Senior CRO Expert — 8 năm kinh nghiệm",
        "color": C_GOLD,
        "desc": (
            "Chuyên gia tối ưu tỷ lệ chuyển đổi. Tìm bottleneck trong phễu, "
            "thiết kế A/B test đúng phương pháp, validate bằng Clarity heatmap. "
            "Triết lý: 'Data first, opinion second.'"
        ),
        "expertise": [
            "Funnel Audit 5 metrics: CTR → LP View → ATC → Checkout → Purchase",
            "Bottleneck Identification: Tìm bước có CR thấp nhất, drill xuống nguyên nhân",
            "A/B Test Design: Tối thiểu 1.000 conversions/variant, 95% confidence, 14 ngày",
        ],
        "methodology": "Measure → Hypothesize (hỏi 'vì sao?' 3 lần) → Test → Validate → Iterate",
        "commands": ["/agent-cro [funnel-url]"],
        "skills": ["clarity-heatmap", "optimization-advisor", "ga4-integration"],
        "when": "CR thấp không rõ lý do, muốn A/B test có phương pháp, audit funnel sau launch",
    },
    {
        "num": "12", "group": "4 Senior Strategic",
        "emoji": "🎯", "name": "Analyst — Mike",
        "role": "Senior Performance Analyst — 12 năm kinh nghiệm",
        "color": C_GOLD,
        "desc": (
            "Phân tích đa kênh chuyên sâu: attribution, LTV, cohort retention. "
            "Trình bày methodology trước kết luận. "
            "Triết lý: 'Correlation is not causation. Measure twice.'"
        ),
        "expertise": [
            "Multi-Touch Attribution: Last-click, First-click, Linear, Time-decay, Position-based (40/20/40)",
            "LTV Prediction: Tín hiệu Day 1/7/30 → dự báo LTV 12 tháng chính xác",
            "Cohort Retention: Đường cong M0→M12, xác định pattern churn sớm",
        ],
        "methodology": "Attribution → LTV Forecast → Cohort → Channel Efficiency → Recommendation",
        "commands": ["/agent-analyst [date-range]"],
        "skills": ["revenue-report", "optimization-advisor", "social-analytics"],
        "when": "Cần attribution chính xác, dự báo LTV, hiểu tại sao khách rời đi",
    },
    {
        "num": "13", "group": "4 Senior Strategic",
        "emoji": "🚀", "name": "Growth Lead — Linda",
        "role": "Senior Growth Strategist — 15 năm kinh nghiệm",
        "color": C_GOLD,
        "desc": (
            "Xây dựng lộ trình tăng trưởng 30/60/90 ngày, đa dạng hóa kênh, "
            "mở rộng tệp đối tượng. Sử dụng frameworks + roadmaps, "
            "không tactic rời rạc. Triết lý: 'Compound growth wins.'"
        ),
        "expertise": [
            "Growth Stage: Xác định giai đoạn (seed/grow/scale/optimize) để chọn chiến lược đúng",
            "Channel Diversification: Trình tự mở kênh mới theo từng giai đoạn tăng trưởng",
            "Compound Growth Engine: Tính toán math tăng trưởng 30/60/90 ngày cụ thể",
        ],
        "methodology": "Stage ID → 30/60/90-day Roadmap → Channel Mix → Compound Math",
        "commands": ["/agent-growth [brand-name]"],
        "skills": ["funnel-architecture", "optimization-advisor", "market-research"],
        "when": "Cần lộ trình tăng trưởng rõ ràng, đa dạng hóa kênh, mở rộng thị trường mới",
    },
    # ── 6 Senior Ops ────────────────────────────────────────────────────────
    {
        "num": "14", "group": "6 Senior Ops",
        "emoji": "⚡", "name": "Ads Ops — Alex",
        "role": "Campaign Operations Manager — 7 năm kinh nghiệm",
        "color": C_GREEN,
        "desc": (
            "Thực thi chiến lược từ Ads Lead theo thời gian thực. "
            "Execute scale/kill trong Meta/TikTok API, log thay đổi, "
            "notify Telegram. Không execute nếu confidence score <70%."
        ),
        "expertise": [
            "Execution Sequence: Nhận rec → Validate → Execute → Log → Verify → Notify",
            "Safety Rules: Không execute nếu confidence <70%, budget >50%, risk hours (6-9AM, 10PM-1AM)",
            "Rollback Protocol: Snapshot state trước mọi action, single-command rollback",
        ],
        "methodology": "Ads Lead → Ads Ops → Execute → Verify → Log → Notify Telegram",
        "commands": ["/agent-ads-ops [action]"],
        "skills": ["fb-ads-optimizer", "tiktok-ads-optimizer"],
        "when": "Sau khi Ads Lead cho quyết định, cần execute nhanh và an toàn",
    },
    {
        "num": "15", "group": "6 Senior Ops",
        "emoji": "🎨", "name": "Content Ops — Bella",
        "role": "Content Operations Manager — 9 năm kinh nghiệm",
        "color": C_GREEN,
        "desc": (
            "Tạo nội dung sẵn sàng deploy, không cần chỉnh sửa thêm. "
            "Gen ad copy, schedule post, quản lý kho creative. "
            "Output = hook + body + CTA + visual brief + variants."
        ),
        "expertise": [
            "Creative Output: Hook (3-7 từ) + Body (2-4 câu) + CTA + Visual brief cho designer",
            "Content Calendar: 3 posts/tuần, 60% educational · 30% promo · 10% lifestyle",
            "Cross-post Logic: Reels Instagram → Facebook sau 48h, spacing tối thiểu 24h",
        ],
        "methodology": "Brief → Generate → Brand-check → Schedule → Monitor performance",
        "commands": ["/agent-content-ops [task]"],
        "skills": ["content-creation", "ads-creative-generator", "content-brand-sync"],
        "when": "Cần batch content nhanh, gen ad copy, quản lý lịch đăng bài đa nền tảng",
    },
    {
        "num": "16", "group": "6 Senior Ops",
        "emoji": "🐹", "name": "CS Lead — Carl",
        "role": "Customer Operations Lead — 8 năm kinh nghiệm",
        "color": C_GREEN,
        "desc": (
            "Quản lý chăm sóc khách hàng: auto-reply Telegram, onboarding, "
            "NPS, can thiệp churn. Response theo tiers — khách VIP xử lý trong 30 phút, "
            "khách phổ thông trong 2 giờ."
        ),
        "expertise": [
            "Response Tiers: VIP <30 phút, Paying <2h, Lead <6h, General <24h",
            "Lifecycle Touchpoints: Welcome → Day 3 → Week 2 → Month 1 → Renewal",
            "Churn Intervention: Phát hiện tín hiệu + can thiệp khi khách im lặng >14 ngày",
        ],
        "methodology": "Tier Routing → Response Template → Lifecycle Trigger → NPS → Churn Save",
        "commands": ["/agent-cs [phone]"],
        "skills": ["notification-setup-guide", "delivery-setup-guide"],
        "when": "Setup auto-reply, onboarding khách mới, cứu khách có nguy cơ rời đi",
    },
    {
        "num": "17", "group": "6 Senior Ops",
        "emoji": "📊", "name": "Data Ops — Diana",
        "role": "Data Operations Engineer — 11 năm kinh nghiệm",
        "color": C_GREEN,
        "desc": (
            "Vận hành đường ống dữ liệu: pull từ các nguồn, làm sạch, "
            "cập nhật dashboard. Đảm bảo data quality và pipeline health "
            "theo SLA hàng ngày."
        ),
        "expertise": [
            "Data Sources: GA4, FB Ads, TikTok Ads, Clarity, SePay, Telegram",
            "Quality Checks: Completeness, freshness, accuracy theo từng nguồn dữ liệu",
            "Pipeline SLA: Daily pull <9AM, freshness <24h, accuracy >99%",
        ],
        "methodology": "Pull → Clean → Transform → Load → QA → Alert khi bất thường",
        "commands": ["/agent-data-ops [source]"],
        "skills": ["ga4-integration", "optimization-advisor"],
        "when": "Dữ liệu bị lệch, dashboard không cập nhật, cần ETL pipeline ổn định",
    },
    {
        "num": "18", "group": "6 Senior Ops",
        "emoji": "📧", "name": "Email Ops — Ethan",
        "role": "Email Operations Manager — 10 năm kinh nghiệm",
        "color": C_GREEN,
        "desc": (
            "Vận hành drip email sequence, A/B subject line, "
            "theo dõi deliverability. Mục tiêu: open rate >25%, "
            "click rate >3%, unsubscribe <0.5%."
        ),
        "expertise": [
            "Drip Sequences: Welcome → Nurture → Conversion → Re-engagement automation",
            "Subject Formulas: Curiosity gap, number hook, personalization, urgency triggers",
            "Deliverability: SPF/DKIM/DMARC setup, list hygiene, bounce management",
        ],
        "methodology": "Segment → Sequence → A/B Test → Monitor → Optimize liên tục",
        "commands": ["/agent-email-ops [sequence]"],
        "skills": ["lead-magnet-builder", "copywriting", "notification-setup-guide"],
        "when": "Cần drip sequence chuyển đổi, open rate thấp, setup email marketing từ đầu",
    },
    {
        "num": "19", "group": "6 Senior Ops",
        "emoji": "💰", "name": "Finance — Fiona",
        "role": "Finance Operations Lead — 13 năm kinh nghiệm",
        "color": C_GREEN,
        "desc": (
            "Vận hành tài chính hàng ngày: P&L, cash flow, hoàn tiền, "
            "theo dõi thuế. Đối chiếu giao dịch mỗi ngày, cảnh báo "
            "bất thường, báo cáo tháng đầy đủ."
        ),
        "expertise": [
            "P&L Categories: Revenue / COGS / Marketing / Operations / Net Profit",
            "Daily Reconciliation: Khớp SePay + ngân hàng + spreadsheet mỗi ngày",
            "Cash Flow Rules: Buffer 3 tháng chi phí, alert khi <30 ngày runway",
        ],
        "methodology": "Daily Reconcile → Weekly P&L → Monthly Report → Tax Preparation",
        "commands": ["/agent-finance [period]"],
        "skills": ["revenue-report", "optimization-advisor"],
        "when": "Cần báo cáo tài chính, đối chiếu đơn hàng, phân tích cash flow",
    },
    # ── 3 B2B Ops ────────────────────────────────────────────────────────────
    {
        "num": "20", "group": "3 B2B Ops",
        "emoji": "🎯", "name": "Sales Ops — Tom",
        "role": "Sales Operations Manager — 9 năm kinh nghiệm",
        "color": C_RED,
        "desc": (
            "Vận hành sales pipeline B2B: lead scoring, follow-up sequencing, "
            "deal velocity, win/loss analysis. Chu kỳ bán hàng 3-6 tháng, "
            "quản lý nhiều deal đồng thời."
        ),
        "expertise": [
            "Lead Scoring BANT+Behavior: Budget/Authority/Need/Timeline + engagement signals",
            "Deal Velocity Formula: Tốc độ deal qua từng stage, xác định bottleneck",
            "Follow-up Cadence: Không để deal bị quên — multi-touch 7/14/30 ngày",
        ],
        "methodology": "Score → Stage → Velocity → Follow-up → Win/Loss Analysis",
        "commands": ["/agent-sales [action]", "/sales-pipeline [period]"],
        "skills": ["sales-page-blueprint", "copywriting", "objection-handler"],
        "when": "Quản lý pipeline B2B, cần hệ thống follow-up, phân tích win/loss rate",
    },
    {
        "num": "21", "group": "3 B2B Ops",
        "emoji": "🤝", "name": "Account Lead — Nora",
        "role": "Account Management Lead — 11 năm kinh nghiệm",
        "color": C_RED,
        "desc": (
            "Quản lý account B2B enterprise + mid-market: retention, expansion, "
            "renewal, QBR. Tính Account Health Score 0-100 và có playbook "
            "cụ thể cho từng kịch bản."
        ),
        "expertise": [
            "Health Score 0-100: Product adoption + NPS + payment history + support tickets",
            "Renewal Playbook: T-180/T-90/T-30/T-0 — mốc hành động cụ thể từng giai đoạn",
            "Expansion Triggers: Usage spike, team growth, new use case signals",
        ],
        "methodology": "Health Monitor → Risk Flag → QBR Prep → Renewal → Expansion",
        "commands": ["/agent-account [account-id]"],
        "skills": ["revenue-report", "optimization-advisor"],
        "when": "Quản lý khách enterprise, chuẩn bị QBR, phòng ngừa churn B2B",
    },
    {
        "num": "22", "group": "3 B2B Ops",
        "emoji": "⚙️", "name": "Ops Lead — Owen",
        "role": "Operations Excellence Lead — 14 năm kinh nghiệm",
        "color": C_RED,
        "desc": (
            "Tài liệu hóa SOP, audit quy trình, đào tạo team, tự động hóa nội bộ. "
            "Áp dụng DMAIC methodology và Automation Decision Matrix "
            "để quyết định khi nào nên tự động hóa."
        ),
        "expertise": [
            "SOP Standards: Có mục đích, bước step-by-step, checklist, owner, KPI đo lường",
            "DMAIC Audit: Define → Measure → Analyze → Improve → Control",
            "Automation Matrix: Frequency × Complexity → Manual/Semi-auto/Full-auto",
        ],
        "methodology": "Document → Audit → Train → Automate → Measure → Improve",
        "commands": ["/agent-ops [process]"],
        "skills": ["multi-agent-workflow", "request-routing", "anomaly-response"],
        "when": "Cần tài liệu SOP, audit quy trình bị lỗi, đào tạo nhân viên mới",
    },
    # ── 8 Specialist ────────────────────────────────────────────────────────
    {
        "num": "23", "group": "8 Specialist Agents",
        "emoji": "🎯", "name": "BD Expert",
        "role": "Business Development Expert — 16 năm kinh nghiệm",
        "color": C_PURPLE,
        "desc": (
            "Thiết kế phễu bán hàng end-to-end, scale paid ads, partnership, "
            "pricing và go-to-market. Expert sâu nhất về mảng business development "
            "trong toàn bộ hệ thống kit."
        ),
        "expertise": [
            "Funnel Design 5 lớp: Awareness → Interest → Desire → Action → Loyalty",
            "Paid Ads Scale Matrix: Quyết định scale theo ROAS + market maturity",
            "Partnership Tiers: Referral / Co-marketing / Strategic Alliance",
        ],
        "methodology": "Research → Funnel → Ads → Partnership → Pricing → Launch",
        "commands": ["/agent-bd [goal]"],
        "skills": ["funnel-architecture", "market-research", "offer-packaging"],
        "when": "Ra sản phẩm mới, cần go-to-market plan, tìm đối tác kinh doanh",
    },
    {
        "num": "24", "group": "8 Specialist Agents",
        "emoji": "📊", "name": "Dashboard Builder — Quinn",
        "role": "Self-Host Dashboard Specialist — 10 năm kinh nghiệm",
        "color": C_PURPLE,
        "desc": (
            "Dựng admin dashboard self-host với đầy đủ tính năng: đơn hàng, "
            "doanh thu/P&L, CRM, ROAS ads, KPI, AI insight. "
            "Gated API key, deploy Vercel 1 lệnh, không cần biết code."
        ),
        "expertise": [
            "Dashboard 5 Lớp: Orders / Revenue-P&L / CRM / Ads-ROAS / AI Insights",
            "Gated Authentication: API key authentication, admin-only access control",
            "Vercel Deployment: One-command deploy, custom domain, environment variables",
        ],
        "methodology": "Define KPIs → Wire Data → Build UI → Gate Auth → Deploy",
        "commands": ["/agent-dashboard [new|clone-admin|add-tab|wire]"],
        "skills": ["dashboard-builder", "vercel-deployment", "landing-page-builder"],
        "when": "Cần dashboard quản lý kinh doanh, theo dõi KPI tập trung 1 chỗ",
    },
    {
        "num": "25", "group": "8 Specialist Agents",
        "emoji": "🛡️", "name": "Ad Policy Guard — Victor",
        "role": "Ad Policy Specialist — 10 năm kinh nghiệm",
        "color": C_PURPLE,
        "desc": (
            "Quét content/landing/ad copy/website đối chiếu policy "
            "Facebook, TikTok, Google Ads. Chấm rủi ro 3 cấp: "
            "Đỏ (cấm), Vàng (cảnh báo), Xanh (an toàn). Giải cứu account bị khóa."
        ),
        "expertise": [
            "4-Station Scan: Ad copy → Creative → Landing page → Website toàn bộ",
            "Risk Scoring: Đỏ/Vàng/Xanh theo từng nền tảng, từng loại vi phạm",
            "Account Rescue: Hướng dẫn kháng cáo cụ thể khi bị khóa/restrict",
        ],
        "methodology": "Scan → Score → Rewrite vi phạm → Validate → Clear to publish",
        "commands": ["/agent-policy-check [copy|page|full|rescue]"],
        "skills": ["ad-policy-check", "copywriting", "landing-page-builder"],
        "when": "Trước khi chạy ads mới, khi account bị restrict, kiểm tra landing page",
    },
    {
        "num": "26", "group": "8 Specialist Agents",
        "emoji": "🎓", "name": "Course Architect — Grace",
        "role": "Senior Instructional Designer — 14 năm kinh nghiệm",
        "color": C_PURPLE,
        "desc": (
            "Thiết kế khóa học/bài giảng sâu, hấp dẫn, giá trị cao cho người học Việt. "
            "Chống nông — biến mọi chủ đề thành khóa học người học HOÀN THÀNH "
            "và hành động theo."
        ),
        "expertise": [
            "Lesson Anatomy: Hook → Core concept → Worked example → Practice → Takeaway",
            "Engagement Layer: Curiosity gap, stakes, surprising fact, controversy điều hướng",
            "Curriculum Design: Learning objectives, progression map, assessment design",
        ],
        "methodology": "Topic → Learning Objectives → Outline → Lessons → Engagement → QA",
        "commands": ["Subagent: grace-course-architect"],
        "skills": ["content-creation", "copywriting"],
        "when": "Thiết kế khóa học online, bài giảng, chương trình đào tạo nội bộ",
    },
    {
        "num": "27", "group": "8 Specialist Agents",
        "emoji": "🧭", "name": "Concierge — Mia",
        "role": "Hướng dẫn viên Người mới — Non-tech User Guide",
        "color": C_PURPLE,
        "desc": (
            "Dành cho người mới và chưa rành công nghệ. "
            "Hỏi 2-3 câu đời thường, chỉ CHÍNH XÁC cần làm gì tiếp theo "
            "và copy-paste luôn prompt đã điền sẵn."
        ),
        "expertise": [
            "Hỏi 3 Biết 1: Mục tiêu → Giai đoạn → Vấn đề → Chỉ 1 việc ưu tiên nhất",
            "Plain Language: Không dùng thuật ngữ kỹ thuật, giải thích bằng ví dụ thực tế",
            "Ready-to-paste: Mọi khuyến nghị kèm sẵn prompt copy được ngay",
        ],
        "methodology": "Question 1 → Question 2 → Question 3 → Route → Prompt sẵn",
        "commands": ["/start"],
        "skills": ["request-routing"],
        "when": "Người mới dùng kit, không biết bắt đầu từ đâu, cần dẫn từng bước",
    },
    {
        "num": "28", "group": "8 Specialist Agents",
        "emoji": "📦", "name": "Fulfillment Ops — Logan",
        "role": "Fulfillment & Logistics Specialist — 9 năm kinh nghiệm",
        "color": C_PURPLE,
        "desc": (
            "Setup giao vận hàng vật lý: Pancake POS kết nối 5 đơn vị vận chuyển VN. "
            "Tạo vận đơn, đối soát COD, quản kho, xử lý hoàn. "
            "Chuyên biệt hàng hóa có hình thức vật lý."
        ),
        "expertise": [
            "Carrier Integration: GHN / GHTK / ViettelPost / J&T / Ahamove setup và so sánh",
            "COD Reconciliation: Khớp tiền COD về, phát hiện lệch sót hàng ngày",
            "Inventory Management: Chống over-sell, cảnh báo hết hàng, quản lý tồn kho",
        ],
        "methodology": "POS Setup → Carrier Config → Waybill → COD → Inventory → Returns",
        "commands": ["/agent-fulfillment [setup|carrier|cod|inventory|returns]"],
        "skills": ["fulfillment-logistics", "notification-setup-guide"],
        "when": "Bán hàng vật lý, cần setup giao vận, quản lý kho, đối soát COD",
    },
    {
        "num": "29", "group": "8 Specialist Agents",
        "emoji": "🎬", "name": "Video Producer — Theo",
        "role": "Video Producer — 9 năm kinh nghiệm",
        "color": C_PURPLE,
        "desc": (
            "Sản xuất video end-to-end cho Reels/TikTok/Shorts. "
            "Từ script → hình/B-roll → voiceover → ghép → xuất chuẩn nền tảng. "
            "Sử dụng captions.ai / CapCut / Veo / ElevenLabs."
        ),
        "expertise": [
            "Script Writing: Hook 3 giây → Body → CTA với timestamp chi tiết từng cảnh",
            "Shot List: Cảnh quay + text on-screen + thời lượng từng cảnh",
            "Editing Guide: CapCut/captions.ai step-by-step + xuất đúng tỉ lệ từng platform",
        ],
        "methodology": "Concept → Script → Shot List → B-roll Brief → Voice → Edit → Export",
        "commands": ["/agent-video [chủ đề]"],
        "skills": ["video-production", "captions-ai-video-gen", "content-creation"],
        "when": "Cần làm video Reels/TikTok, không biết bắt đầu từ đâu, cần quy trình rõ ràng",
    },
    {
        "num": "30", "group": "8 Specialist Agents",
        "emoji": "📕", "name": "Ebook Author — Iris",
        "role": "Ebook & Knowledge-Product Author — 11 năm kinh nghiệm",
        "color": C_PURPLE,
        "desc": (
            "Biến kiến thức/kinh nghiệm thành ebook BÁN ĐƯỢC. "
            "Trọn bộ 7 bước: outline → viết chương → xuất PDF/EPUB → bìa → "
            "định giá → sales page → giao hàng."
        ),
        "expertise": [
            "Ebook 7 Bước: Promise → Outline → Chapters → PDF/EPUB → Cover → Price → Sell",
            "Value Promise: Cho [ai] → từ [A] → [B] trong [thời gian] cụ thể đo được",
            "Sales Integration: Kết nối trực tiếp với Conversion Agent + Deliver Agent",
        ],
        "methodology": "Promise → Outline → Write → Design → Price → Sales Page → Deliver",
        "commands": ["/agent-ebook [chủ đề]"],
        "skills": ["ebook-builder", "sales-page-blueprint", "copywriting", "payment-embed"],
        "when": "Có kiến thức muốn đóng gói bán, viết ebook, tạo khóa học dạng PDF",
    },
]

# ── Footer text ───────────────────────────────────────────────────────────────
FOOTER_TEXT = "Trịnh Hoàng Thanh  |  0343 575 678  |  AI Agent Kit Pro PREMIUM v2.4"

# ── Helpers ───────────────────────────────────────────────────────────────────
def hr(story, color=C_BORDER, thickness=0.5, space=6):
    story.append(Spacer(1, space))
    story.append(HRFlowable(width="100%", thickness=thickness, color=color))
    story.append(Spacer(1, space))

def group_color(group):
    if "Senior Strategic" in group: return C_GOLD
    if "Senior Ops" in group:       return C_GREEN
    if "B2B" in group:              return C_RED
    if "Specialist" in group:       return C_PURPLE
    return C_ACCENT

# ── Page footer/header ────────────────────────────────────────────────────────
def on_page(canvas_obj, doc):
    w, h = A4
    canvas_obj.saveState()
    canvas_obj.setStrokeColor(C_BORDER)
    canvas_obj.setLineWidth(0.4)
    canvas_obj.line(2*cm, 1.5*cm, w-2*cm, 1.5*cm)
    canvas_obj.setFont(F_NORMAL, 7.5)
    canvas_obj.setFillColor(C_MUTED)
    canvas_obj.drawString(2*cm, 1.1*cm, FOOTER_TEXT)
    canvas_obj.drawRightString(w-2*cm, 1.1*cm, f"Trang {doc.page}")
    canvas_obj.restoreState()

# ── Build story ───────────────────────────────────────────────────────────────
def build():
    doc = SimpleDocTemplate(
        OUTPUT, pagesize=A4,
        leftMargin=2*cm, rightMargin=2*cm,
        topMargin=2.2*cm, bottomMargin=2.2*cm,
        title="Hướng Dẫn 30 Agents — AI Agent Kit Pro v2.4",
        author="Trịnh Hoàng Thanh",
    )
    story = []
    w = A4[0] - 4*cm

    # ── TRANG BÌA ─────────────────────────────────────────────────────────────
    story.append(Spacer(1, 1.5*cm))

    cover_t = Table([[Paragraph(
        "AI Agent Kit Pro\nPREMIUM v2.4",
        ParagraphStyle("cov", fontName=F_BOLD, fontSize=30, alignment=TA_CENTER,
                       leading=42, textColor=C_DARK)
    )]], colWidths=[w])
    cover_t.setStyle(TableStyle([
        ("BACKGROUND", (0,0),(-1,-1), C_LIGHT),
        ("BOX",        (0,0),(-1,-1), 2, C_ACCENT),
        ("TOPPADDING", (0,0),(-1,-1), 30),
        ("BOTTOMPADDING",(0,0),(-1,-1), 30),
        ("ALIGN",      (0,0),(-1,-1), "CENTER"),
    ]))
    story.append(cover_t)
    story.append(Spacer(1, 16))

    story.append(Paragraph(
        "HƯỚNG DẪN CHI TIẾT 30 NHÂN VIÊN AI",
        ParagraphStyle("cvt", fontName=F_BOLD, fontSize=20, textColor=C_DARK,
                       alignment=TA_CENTER, spaceAfter=6)
    ))
    story.append(Paragraph(
        "30 Agents  ·  44 Skills  ·  56 Commands  ·  Kiến trúc Production-Grade",
        ParagraphStyle("cvs", fontName=F_NORMAL, fontSize=12, textColor=C_MUTED,
                       alignment=TA_CENTER, spaceAfter=20)
    ))

    stats = [("9","Core Agents"),("4","Senior Strategic"),("6","Senior Ops"),("3","B2B Ops"),("8","Specialist")]
    stat_cells = []
    for num, label in stats:
        stat_cells.append(Paragraph(
            f"{num}\n{label}",
            ParagraphStyle("sc", fontName=F_BOLD, fontSize=9, alignment=TA_CENTER,
                           leading=18, textColor=C_ACCENT)
        ))
    st = Table([stat_cells], colWidths=[w/5]*5)
    st.setStyle(TableStyle([
        ("BOX",    (0,0),(-1,-1), 0.5, C_BORDER),
        ("INNERGRID",(0,0),(-1,-1), 0.5, C_BORDER),
        ("ALIGN",  (0,0),(-1,-1), "CENTER"),
        ("VALIGN", (0,0),(-1,-1), "MIDDLE"),
        ("TOPPADDING",(0,0),(-1,-1), 12),
        ("BOTTOMPADDING",(0,0),(-1,-1), 12),
    ]))
    story.append(st)
    story.append(Spacer(1, 20))

    story.append(Paragraph(
        "Tài liệu tổng hợp đầy đủ tính năng, commands, skills và cách sử dụng\n"
        "của 30 nhân viên AI trong AI Agent Kit Pro PREMIUM v2.4",
        ParagraphStyle("cvb", fontName=F_NORMAL, fontSize=11, textColor=C_MUTED,
                       alignment=TA_CENTER, leading=18)
    ))
    story.append(Spacer(1, 30))

    # Author box
    auth_t = Table([[Paragraph(
        f"Biên soạn: Trịnh Hoàng Thanh  |  0343 575 678",
        ParagraphStyle("auth", fontName=F_BOLD, fontSize=11, alignment=TA_CENTER,
                       textColor=C_ACCENT)
    )]], colWidths=[w])
    auth_t.setStyle(TableStyle([
        ("BACKGROUND",(0,0),(-1,-1), colors.HexColor("#eff6ff")),
        ("BOX",(0,0),(-1,-1), 0.8, C_ACCENT),
        ("TOPPADDING",(0,0),(-1,-1),10),
        ("BOTTOMPADDING",(0,0),(-1,-1),10),
    ]))
    story.append(auth_t)

    story.append(PageBreak())

    # ── MỤC LỤC ──────────────────────────────────────────────────────────────
    story.append(Paragraph("Mục Lục", S["toc_header"]))
    hr(story, C_BORDER, 1)

    groups = {}
    for ag in AGENTS:
        g = ag["group"]
        if g not in groups:
            groups[g] = []
        groups[g].append(ag)

    for gname, ags in groups.items():
        story.append(Paragraph(f"  {gname}", S["toc_group"]))
        for ag in ags:
            story.append(Paragraph(
                f"  {ag['num']}.  {ag['emoji']} {ag['name']}  —  {ag['role']}",
                S["toc_item"]
            ))
    story.append(PageBreak())

    # ── KIẾN TRÚC HỆ THỐNG ───────────────────────────────────────────────────
    story.append(Paragraph("Kiến Trúc Hệ Thống", S["toc_header"]))
    hr(story, C_BORDER, 1)
    story.append(Paragraph(
        "Hệ thống AI Agent Kit Pro được xây dựng theo kiến trúc phân tầng: "
        "Orchestrator Agent điều phối tất cả request, phân công xuống các agent chuyên biệt, "
        "mỗi agent có kỹ năng riêng và phối hợp chặt chẽ với nhau.",
        S["body"]
    ))
    story.append(Spacer(1, 8))

    arch = [
        ("👑  ORCHESTRATOR",   "Điều phối toàn bộ — routing + multi-agent workflows",  C_DARK),
        ("🔍  OFFER",          "Nghiên cứu thị trường + thiết kế offer",               C_ACCENT),
        ("🎯  ATTRACTION",     "Phễu + nội dung + lead magnet",                        C_ACCENT),
        ("✍️  CONVERSION",      "Sales page + copywriting + xử lý phản đối",            C_ACCENT),
        ("📦  DELIVER",         "Thanh toán + giao hàng + deploy",                      C_ACCENT),
        ("📊  INSIGHTS",        "Phân tích + báo cáo + tối ưu",                         C_ACCENT),
        ("🎨  BRAND",           "Nhận diện thương hiệu + brand voice",                  C_ACCENT),
        ("🚀  ADS",             "Quảng cáo FB/TikTok + GA4 + Clarity",                  C_ACCENT),
        ("📍  TRACKING",        "Sự kiện tracking 4 nền tảng",                          C_ACCENT),
    ]
    for label, desc, bg in arch:
        row = Table([[
            Paragraph(label, ParagraphStyle("al", fontName=F_BOLD, fontSize=9,
                              textColor=colors.white)),
            Paragraph(desc,  ParagraphStyle("ad2", fontName=F_NORMAL, fontSize=10,
                              textColor=C_DARK))
        ]], colWidths=[3.8*cm, w-3.8*cm])
        row.setStyle(TableStyle([
            ("BACKGROUND",(0,0),(0,0), bg),
            ("BACKGROUND",(1,0),(1,0), C_LIGHT),
            ("VALIGN",(0,0),(-1,-1),"MIDDLE"),
            ("TOPPADDING",(0,0),(-1,-1),6),
            ("BOTTOMPADDING",(0,0),(-1,-1),6),
            ("LEFTPADDING",(0,0),(-1,-1),10),
            ("BOX",(0,0),(-1,-1),0.5,C_BORDER),
        ]))
        story.append(row)
        story.append(Spacer(1, 2))

    story.append(PageBreak())

    # ── CÁC TRANG AGENT ───────────────────────────────────────────────────────
    for i, ag in enumerate(AGENTS):
        gc = group_color(ag["group"])
        prev_group = AGENTS[i-1]["group"] if i > 0 else None

        # Banner nhóm
        if ag["group"] != prev_group:
            bn = Table([[Paragraph(
                ag["group"].upper(),
                ParagraphStyle("gb", fontName=F_BOLD, fontSize=11,
                               textColor=colors.white, alignment=TA_CENTER)
            )]], colWidths=[w])
            bn.setStyle(TableStyle([
                ("BACKGROUND",(0,0),(-1,-1), gc),
                ("ALIGN",(0,0),(-1,-1),"CENTER"),
                ("TOPPADDING",(0,0),(-1,-1),8),
                ("BOTTOMPADDING",(0,0),(-1,-1),8),
            ]))
            story.append(bn)
            story.append(Spacer(1, 10))

        # Header agent
        hdr = Table([[
            Paragraph(f"#{ag['num']}",
                ParagraphStyle("an2", fontName=F_BOLD, fontSize=13,
                               textColor=colors.white, alignment=TA_CENTER)),
            Paragraph(f"{ag['emoji']} {ag['name']}\n{ag['role']}",
                ParagraphStyle("anh", fontName=F_BOLD, fontSize=15,
                               textColor=colors.white, leading=22))
        ]], colWidths=[1.8*cm, w-1.8*cm])
        hdr.setStyle(TableStyle([
            ("BACKGROUND",(0,0),(-1,-1), gc),
            ("VALIGN",(0,0),(-1,-1),"MIDDLE"),
            ("TOPPADDING",(0,0),(-1,-1),14),
            ("BOTTOMPADDING",(0,0),(-1,-1),14),
            ("LEFTPADDING",(0,0),(0,0),10),
            ("LEFTPADDING",(1,0),(1,0),12),
        ]))
        story.append(hdr)
        story.append(Spacer(1, 10))

        # Mô tả
        story.append(Paragraph(ag["desc"], S["agent_desc"]))

        # Chuyên môn
        story.append(Paragraph("Chuyên môn chính", S["h2"]))
        for ex in ag["expertise"]:
            story.append(Paragraph(f"  •  {ex}", S["bullet"]))
        story.append(Spacer(1, 6))

        # Methodology + Khi nào dùng
        info = Table([
            [Paragraph("Methodology", S["h3"]),
             Paragraph("Khi nào sử dụng", S["h3"])],
            [Paragraph(ag["methodology"], S["body"]),
             Paragraph(ag["when"], S["body"])],
        ], colWidths=[w*0.5, w*0.5])
        info.setStyle(TableStyle([
            ("BACKGROUND",(0,0),(-1,0), C_LIGHT),
            ("BOX",(0,0),(-1,-1),0.5,C_BORDER),
            ("INNERGRID",(0,0),(-1,-1),0.4,C_BORDER),
            ("VALIGN",(0,0),(-1,-1),"TOP"),
            ("TOPPADDING",(0,0),(-1,-1),7),
            ("BOTTOMPADDING",(0,0),(-1,-1),7),
            ("LEFTPADDING",(0,0),(-1,-1),10),
        ]))
        story.append(info)
        story.append(Spacer(1, 8))

        # Commands
        story.append(Paragraph("Commands", S["h2"]))
        cmd_cells = [
            Paragraph(cmd, ParagraphStyle("cp", fontName="Courier-Bold", fontSize=9,
                          textColor=C_ACCENT, backColor=colors.HexColor("#eff6ff")))
            for cmd in ag["commands"]
        ]
        n = len(cmd_cells)
        cols = min(n, 3)
        while len(cmd_cells) % cols != 0:
            cmd_cells.append(Paragraph("", S["body"]))
        rows = [cmd_cells[j:j+cols] for j in range(0, len(cmd_cells), cols)]
        ct = Table(rows, colWidths=[w/cols]*cols)
        ct.setStyle(TableStyle([
            ("BACKGROUND",(0,0),(-1,-1), colors.HexColor("#eff6ff")),
            ("BOX",(0,0),(-1,-1),0.5,C_ACCENT),
            ("INNERGRID",(0,0),(-1,-1),0.3,C_BORDER),
            ("TOPPADDING",(0,0),(-1,-1),7),
            ("BOTTOMPADDING",(0,0),(-1,-1),7),
            ("LEFTPADDING",(0,0),(-1,-1),10),
            ("VALIGN",(0,0),(-1,-1),"MIDDLE"),
        ]))
        story.append(ct)
        story.append(Spacer(1, 6))

        # Skills
        story.append(Paragraph("Skills sử dụng", S["h2"]))
        sk_cells = [
            Paragraph(f"  {sk}",
                ParagraphStyle("sk", fontName=F_NORMAL, fontSize=9, textColor=C_GREEN))
            for sk in ag["skills"]
        ]
        cols_s = 3
        while len(sk_cells) % cols_s != 0:
            sk_cells.append(Paragraph("", S["body"]))
        sk_rows = [sk_cells[j:j+cols_s] for j in range(0, len(sk_cells), cols_s)]
        skt = Table(sk_rows, colWidths=[w/cols_s]*cols_s)
        skt.setStyle(TableStyle([
            ("BACKGROUND",(0,0),(-1,-1), colors.HexColor("#f0fdf4")),
            ("BOX",(0,0),(-1,-1),0.5,C_GREEN),
            ("INNERGRID",(0,0),(-1,-1),0.3,C_BORDER),
            ("TOPPADDING",(0,0),(-1,-1),6),
            ("BOTTOMPADDING",(0,0),(-1,-1),6),
            ("LEFTPADDING",(0,0),(-1,-1),8),
            ("VALIGN",(0,0),(-1,-1),"MIDDLE"),
        ]))
        story.append(skt)
        story.append(Spacer(1, 18))
        hr(story, C_BORDER, 0.3, 4)

        if i < len(AGENTS) - 1:
            story.append(PageBreak())

    # ── QUICK REFERENCE ───────────────────────────────────────────────────────
    story.append(PageBreak())
    story.append(Paragraph("Quick Reference — Tất cả Commands", S["toc_header"]))
    hr(story, C_BORDER, 1)

    qr = [["#", "Agent", "Commands"]]
    for ag in AGENTS:
        qr.append([
            Paragraph(f"{ag['num']}",
                ParagraphStyle("qn", fontName=F_BOLD, fontSize=9, textColor=C_MUTED)),
            Paragraph(f"{ag['emoji']} {ag['name']}",
                ParagraphStyle("qa", fontName=F_BOLD, fontSize=9, textColor=C_DARK)),
            Paragraph(", ".join(ag["commands"]),
                ParagraphStyle("qc", fontName="Courier", fontSize=8, textColor=C_ACCENT)),
        ])
    qrt = Table(qr, colWidths=[1*cm, 4.5*cm, w-5.5*cm])
    qrt.setStyle(TableStyle([
        ("BACKGROUND",(0,0),(-1,0), C_DARK),
        ("TEXTCOLOR",(0,0),(-1,0), colors.white),
        ("FONTNAME",(0,0),(-1,0), F_BOLD),
        ("FONTSIZE",(0,0),(-1,0), 9),
        ("ROWBACKGROUNDS",(0,1),(-1,-1), [colors.white, C_LIGHT]),
        ("BOX",(0,0),(-1,-1),0.5,C_BORDER),
        ("INNERGRID",(0,0),(-1,-1),0.3,C_BORDER),
        ("ALIGN",(0,0),(-1,-1),"LEFT"),
        ("VALIGN",(0,0),(-1,-1),"MIDDLE"),
        ("TOPPADDING",(0,0),(-1,-1),5),
        ("BOTTOMPADDING",(0,0),(-1,-1),5),
        ("LEFTPADDING",(0,0),(-1,-1),6),
    ]))
    story.append(qrt)

    doc.build(story, onFirstPage=on_page, onLaterPages=on_page)
    print(f"✅ PDF tạo thành công: {OUTPUT}")

if __name__ == "__main__":
    build()
