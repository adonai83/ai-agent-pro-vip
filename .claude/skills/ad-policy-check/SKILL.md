---
name: ad-policy-check
description: "Scan ad copy, creative, landing pages and websites against Facebook/Meta, TikTok, and Google Ads policies; score risk 🔴/🟡/🟢; rewrite violations into compliant copy to prevent ad-account bans"
version: 1.0.0
category: ads
tags: [ad-policy, compliance, trust-safety, account-ban, facebook, tiktok, google-ads, landing-page]
---

# Ad Policy Check Skill

## When to Use This Skill

Activate when:
- Reviewing ad copy / creative / video script / landing page **before publishing**
- An ad account, BM, or pixel was **flagged / restricted / disabled**
- Auditing a full funnel before a big budget push or a sensitive niche (health, finance, weight-loss, make-money)
- Setting up a **new account/BM** and want to de-risk before spending

> ⚠️ This skill makes content **genuinely compliant**. It NEVER advises cloaking, doorway pages, or tricks to evade review — those get accounts permanently banned.

## The Scan Process — "1 Vòng 4 Trạm + 1 Lõi"

### Step 0 — Get the real content
- URL → fetch & read the actual page (don't guess from the link).
- Image/video → require a description of the **visual + any text inside the image** (review systems OCR text-in-image).
- Note the **date of scan** — policies change frequently (Meta revises ~quarterly, often unannounced).

### Step 1 — LÕI: Claims & Personal Attributes (applies to ALL platforms)
The #1 reason VN advertisers get killed. Flag any of:
- **Income / get-rich claims**: "kiếm 50tr/tháng", "thu nhập thụ động đảm bảo", ROI cụ thể không có disclaimer
- **Personal attributes** (Meta especially): câu ám chỉ biết tình trạng người xem — "Bạn đang **nợ nần**?", "Bạn **béo**?", "Người **tiểu đường** nên...", ám chỉ tuổi/giới/tôn giáo/sức khoẻ/tài chính/quan hệ
- **Before/after** & guaranteed results: ảnh giảm cân before-after, "khỏi 100%", "cam kết hết mụn sau 7 ngày"
- **Misleading/exaggerated**: "duy nhất", "tốt nhất Việt Nam" không chứng minh được, fake scarcity, giá lừa

→ Detail + safe rewrites: `references/platform-policies.md` (mục LÕI).

### Step 2 — 4 Trạm nền tảng
Run only the platforms in play (from intake), but if unsure, run all:
1. **Facebook/Instagram (Meta)** — Personal Attributes, Prohibited, Restricted (cần authorization), Misinformation, Housing/Employment/Credit special.
2. **TikTok** — Prohibited industries, Restricted (cần TikTok duyệt), **Mandatory commercial disclosure (2025+)**, AI-content label.
3. **Google Ads** — Prohibited, **Misrepresentation**, **Dishonest Pricing (enforced 10/2025)**, Restricted (health/finance/gambling).
4. **Website / Landing** — page hoạt động, khớp ad, có contact + chính sách (privacy/refund), KHÔNG cloaking, KHÔNG pop-up/redirect lừa, cookie-consent (VN NĐ 13/2023).

→ Full catalog per platform: `references/platform-policies.md`.

### Step 3 — Score & rewrite
For each finding: assign 🔴/🟡/🟢, quote the exact offending text, cite the policy, and write a **compliant rewrite**.

→ Scoring rubric + report template + appeal playbook: `references/risk-scoring-and-output.md`.

### Step 4 — Verdict & checklist
- Tổng verdict + "public được chưa?" (CHƯA nếu còn 🔴).
- Checklist trước public.
- Nếu account đã khoá → các bước kháng cáo.

## Golden Rules

1. **Quote verbatim** — không diễn giải mơ hồ.
2. Mọi 🔴/🟡 **phải có bản rewrite** + lý do policy.
3. **Không tư vấn lách/cloaking** — chỉ làm tuân thủ thật.
4. Ghi **ngày rà** + nhắc verify policy chính chủ trước campaign lớn.
5. Ưu tiên rủi ro **account-level** (mất tài khoản) > **ad-level** (1 ad bị từ chối).
6. Khi mơ hồ → mặc định **🟡 trở lên** (an toàn hơn là tiếc).

## Coordinates With

- **content-creation / copywriting / sales-page-blueprint** — rà output trước publish
- **fb-ads-optimizer / tiktok-ads-optimizer / ads-integration** — compliance gate trước scale
- **landing-page-builder / vercel-deployment** — rà landing trước deploy
- **clarity-tag-management / event-taxonomy** — cookie-consent & data compliance
