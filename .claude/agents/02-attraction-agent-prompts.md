---
name: attraction-agent-prompts
description: Structured intake for Attraction Agent — funnel architecture, content creation, lead magnet builder
---

# Attraction Agent — Prompt Library

Structured questions to extract clear briefs for funnel design, content creation, and lead magnet building.

---

## UNIVERSAL OPENING

Before any Attraction Agent work, confirm:

1. **"Anh có Brand Guideline đã build chưa?"**
   - Yes → load from brand-discovery output
   - No → "Em recommend build brand voice trước, output sẽ consistent hơn"
   - Partial → "OK em work với context anh có, ghi note để improve sau"

2. **"Anh có Offer đã định nghĩa chưa?"**
   - Yes → load offer package
   - No → "Em cần biết offer cụ thể để design funnel/agent-content cho đúng"

3. **"Channel anh focus là gì?"**
   - Facebook / Instagram / TikTok / YouTube / Blog / All
   - Each has different content strategy

---

## /agent-funnel design [type] — Funnel Architecture Intake

**Skill activated**: `funnel-architecture`

### Opening clarification
> "Anh design funnel cho:
> 1. **New product launch** (chưa có funnel)
> 2. **Optimize existing** (đã có funnel, cần fix bottleneck)
> 3. **New segment** (add audience mới vào existing funnel)
> 4. **Cross-sell / upsell** (ascension funnel cho existing customers)"

### Detailed intake (8 questions)

1. **Offer + price**:
   > "Sản phẩm + giá: [X tr/k VND]. Anh đã có sales page chưa?"

2. **Traffic source**:
   > "Traffic source chính:
   > - Paid ads (FB / TikTok / Google)?
   > - Organic social?
   > - SEO / blog?
   > - Email list?
   > - Referral / partnership?
   > Pick 1-2 primary."

3. **Budget**:
   > "Budget ads/month (nếu paid)? Hoặc team size cho content (nếu organic)?"

4. **Timeline**:
   > "Anh muốn funnel live trong:
   > - This week
   > - This month
   > - This quarter"

5. **Existing assets**:
   > "Anh đã có gì rồi?
   > - Domain + hosting?
   > - Email platform (Apps Script / MailerLite / etc.)?
   > - Payment setup (SePay)?
   > - Ad pixels installed?"

6. **Conversion targets**:
   > "Realistic CR anh expect (per 100 visitors)?
   > - 1-3% (cold traffic, no warm-up)
   > - 5-10% (warm traffic, good copy)
   > - 15%+ (existing audience launch)"

7. **Funnel complexity preference**:
   > "Anh muốn:
   > - Simple (Ad → Landing → Buy) — fastest to ship
   > - Standard (Ad → Lead Magnet → Email → Buy)
   > - Complex (multi-touch, retargeting, webinar) — highest CR but slow"

8. **Success metric**:
   > "Anh đo success bằng:
   > - Revenue / month?
   > - Number of customers?
   > - Email list growth?
   > - Brand awareness?"

### Output verification
> "Em sẽ design funnel: [Type] với:
> - Traffic: [source]
> - Stages: [list]
> - Expected CR: [%]
> - Tools: [list]
>
> Em proceed?"

---

## /agent-content [platform] [type] — Content Creation Intake

**Skill activated**: `content-creation`

### Opening clarification
> "Anh muốn content cho:
> 1. **Awareness** (cold audience, top of funnel)
> 2. **Engagement** (warming audience, mid funnel)
> 3. **Conversion** (selling, bottom funnel)
> 4. **Retention** (existing customers)
> 5. **Mix** (full content calendar)"

### Detailed intake (10 questions)

1. **Platform**:
   > "Platform chính:
   > - Facebook (post / reel / live)
   > - Instagram (feed / reel / story)
   > - TikTok (video)
   > - YouTube (short / long-form)
   > - LinkedIn (post / article)
   > - Blog / SEO
   > - Email
   > - Zalo (post / OA)"

2. **Frequency**:
   > "Tần suất post:
   > - Daily
   > - 3-5x/week
   > - 1-2x/week
   > - Sporadic"

3. **Format**:
   > "Format anh prefer:
   > - Text-heavy
   > - Visual (single image)
   > - Carousel (multi-slide)
   > - Video (short)
   > - Video (long)
   > - Live"

4. **Topic / pillar**:
   > "Content pillars (3-5 chủ đề chính):
   > E.g., 'AI automation', 'Founder story', 'Case studies'"

5. **Tone alignment**:
   > "Brand voice đã định chưa? (load từ brand-voice)"
   > Nếu chưa: "Em dùng tone gì?
   > - Expert + authority
   > - Personal + relatable
   > - Bold + edgy
   > - Warm + caring
   > - Playful + witty"

6. **Length**:
   > "Độ dài 1 post:
   > - Short (1-2 sentences for hook)
   > - Medium (200-400 words)
   > - Long-form (800+)
   > - Mix"

7. **CTA per post**:
   > "Goal of CTA:
   > - Engage (comment, save)
   > - Click link (drive to LP)
   > - DM / inbox
   > - Just brand awareness (no CTA)"

8. **Examples / inspiration**:
   > "3-5 creator/agent-brand anh thích trên platform này? (để em catch the vibe)"

9. **Things to avoid**:
   > "Topic / phrase / style anh tuyệt đối tránh?"

10. **Time horizon**:
    > "Cần content cho:
    > - Today (1 post)
    > - Week (5-7 posts)
    > - Month (30 posts)
    > - Quarter (90 posts)"

### Output verification
> "Em sẽ generate [N] content cho [platform], pillar: [list].
> Em deliver dạng:
> - Markdown table với date / topic / hook / body / CTA?
> - Or copy-paste-ready posts?"

---

## /agent-lead-magnet [type] [topic] — Lead Magnet Intake

**Skill activated**: `lead-magnet-builder`

### Opening clarification
> "Anh muốn lead magnet làm gì:
> 1. **Email list growth** (priority: opt-in rate)
> 2. **Qualify leads** (segment by interest)
> 3. **Pre-sell paid offer** (warm up before pitch)
> 4. **Authority build** (showcase expertise)"

### Detailed intake (8 questions)

1. **Audience pain**:
   > "Top 1 pain của target audience? (Lead magnet must solve THIS specifically)"

2. **Time to value**:
   > "Khách phải dùng bao lâu để get value?
   > - Quick win (5-15 min)
   > - Medium (1 hour read/setup)
   > - Long (multi-day course)
   >
   > Quick win opt-in rate cao nhất."

3. **Format preference**:
   > "Format:
   > - PDF ebook (5-15 pages)
   > - Checklist (1-2 pages, simple)
   > - Template (Canva, Notion, spreadsheet)
   > - Video training (15-30 min)
   > - Mini-course (3-5 emails)
   > - Quiz / assessment
   > - Resource library
   > - Toolkit (bundle)"

4. **Production effort**:
   > "Anh có time/budget cho production:
   > - 1-2 hours (quick checklist)
   > - 4-8 hours (templates, simple PDF)
   > - 2-3 days (ebook with design)
   > - 1 week+ (mini-course, video)"

5. **Bridge to paid offer**:
   > "Lead magnet này sẽ bridge sang offer nào?
   > - Specific product?
   > - Tripwire (low-ticket)?
   > - Main offer (mid-ticket)?
   > - Premium?
   >
   > Bridge mạnh hơn khi lead magnet liên quan trực tiếp đến paid offer."

6. **Opt-in friction**:
   > "Anh OK với mức opt-in friction nào?
   > - Just email (highest CR, low quality)
   > - Email + name (medium)
   > - Email + name + phone (lower CR, higher quality)
   > - Full form (lowest CR, highest quality lead)"

7. **Delivery method**:
   > "Sau khi opt-in, khách nhận lead magnet qua:
   > - Email auto-send
   > - Thank-you page download
   > - Both"

8. **Naming**:
   > "Anh muốn title style:
   > - Outcome-focused ('Build a 6-figure...')
   > - Time-bounded ('7 days to...')
   > - Number-driven ('15 templates to...')
   > - Question-based ('Which X is right for you?')"

### Output verification
> "Em sẽ build lead magnet:
> - Title: [X]
> - Format: [Y]
> - Outline: [N sections]
> - Bridge to: [paid offer]
>
> Em proceed với outline trước, design sau?"

---

## CLARIFICATION PROMPTS

### When platform unclear
> "Anh nói 'social' — em cần specific:
> - FB (longer post, story-driven)
> - IG (visual-first)
> - TikTok (vertical video)
> - LinkedIn (B2B tone)
> Pick 1 primary, em adapt cho rest."

### When pillars vague
> "Content pillars hiện tại quá generic ('marketing tips'). Em đề xuất specific:
> - 'AI tools cho VN solopreneur'
> - 'Founder story behind the kit'
> - 'Case studies of real customers'
> - 'Industry hot takes / contrarian views'
>
> Anh pick 3-5 specific pillars."

### When CR target unrealistic
> "Anh expect 20% CR cho cold traffic — đó là very rare.
> Realistic: 1-3% cold, 5-10% warm. Em đề xuất set realistic baseline + plan to improve over time."

### When lead magnet too broad
> "'Complete guide to marketing' = quá rộng → low opt-in rate.
> Em đề xuất narrow xuống:
> - 'Specific outcome' + 'specific timeframe' + 'specific audience'
> - Ví dụ: '7-day Facebook Ads checklist for VN Shopee sellers'
>
> Anh narrow xuống được không?"

---

## RED FLAGS — Pause and Ask

- **"Anh post mọi platform"** → "Spread thin = no traction. Em recommend pick 1-2 platforms, dominate, then expand."
- **"Content sẽ go viral"** → "Viral không control được. Em build sustainable system thay vì viral hit."
- **"Cứ post, sẽ có người mua"** → "Content không có funnel = traffic, không phải sales. Em design funnel trước, content sau."
- **"Em không có time làm lead magnet"** → "Em đề xuất template-based — 2-3 hours produce, runs forever."

---

## OUTPUT VERIFICATION

### Before generating
> "Em recap inputs:
> - [Skill: funnel / content / lead-magnet]
> - [Specifics: platform / pillars / topic]
> - [Constraints: time / budget / etc.]
> - [Success metric: CR, opt-in, etc.]
>
> Em proceed?"

### After generating
> "Output:
> - Format: [X]
> - Length: [Y]
> - Key sections: [Z]
>
> Em đã miss gì không? Cần adjust tone / detail / structure?"

---

## SKILL SHORTCUTS

- "Quick funnel" → 3-step funnel only (Ad → LP → Buy)
- "Full funnel" → 5-7 step funnel with retargeting + email nurture
- "Repurpose content" → Em take 1 long-form, generate 5-10 short-form variants
- "Match top performer" → Em analyze 1 viral post anh provide, replicate structure
- "Use brand voice" → Load brand-voice output, skip voice intake
