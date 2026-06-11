# 🚀 24-Hour Launch Day Playbook

> Anh cần bán ngay? Đây là kế hoạch giờ-by-giờ để launch sản phẩm trong 24h.

**Mục tiêu**: Sales page live + đơn hàng đầu tiên trong 24-48h.

---

## ⚠️ Minimum Viable Setup

Để launch NHANH, anh CHỈ cần:
- ✅ SePay account (nhận tiền)
- ✅ Telegram bot (notification)
- ✅ Google Drive (lưu file kit)
- ✅ Vercel account (deploy sales page)
- ✅ Gmail (gửi email khách)

**KHÔNG cần ngay**:
- ❌ TikTok Marketing API (mất 5-10 ngày approve — defer)
- ❌ Apps Script automation (làm tuần sau)
- ❌ Full pixel tracking (cài cơ bản trước, full sau)
- ❌ Domain riêng (dùng vercel.app subdomain trước)

---

## 🕐 GIỜ 0-2: Foundation Setup (2 giờ)

### Giờ 0-0:30: SePay Setup
1. Truy cập https://sepay.vn
2. Đăng ký tài khoản với SĐT VN
3. Verify OTP
4. Link bank account (VPB / TCB / ACB / VCB — nhanh nhất)
5. **Skip verify identity** nếu vội (dùng trial 7 ngày)
6. Settings → API → Generate API token
7. Save:
   - Bank account number
   - Bank code (3 chars)
   - API token

### Giờ 0:30-1:00: Telegram Bot
1. Mở Telegram → search `@BotFather`
2. `/newbot` → đặt tên bot
3. Save Bot Token
4. Send message bất kỳ cho bot
5. Visit `https://api.telegram.org/bot[TOKEN]/getUpdates` → save Chat ID

### Giờ 1:00-1:30: Google Drive + Kit Upload
1. Login Google Drive (tạo account business riêng nếu chưa có)
2. Tạo folder: "AI Agent Kit Pro - Products"
3. Zip folder `AI Agent KIT` thành `AI-Agent-Kit-Pro-v1.zip`
4. Upload zip lên Drive
5. Right-click file → Share → "Anyone with link can view"
6. Get link → convert to direct download:
   - Format: `https://drive.google.com/uc?export=download&id=FILE_ID`
   - Extract FILE_ID từ share URL

### Giờ 1:30-2:00: Vercel Account
1. Truy cập https://vercel.com/signup
2. Sign up với GitHub (recommend) hoặc email
3. Verify email
4. Skip pricing — dùng Free tier

---

## 🕑 GIỜ 2-4: Sales Page Customization (2 giờ)

### Giờ 2:00-2:30: Replace Placeholders trong index.html

Mở file `plans/launch/index.html` trong editor (VS Code / Notepad++).

Find & Replace (Ctrl+H):

```
YOUR_BANK_ACCOUNT → [Số TK ngân hàng anh]
YOUR_BANK_CODE → [VPB / TCB / ACB / VCB]
YOUR_FILE_ID → [Google Drive file ID]
```

### Giờ 2:30-3:00: Minimum Tracking (chỉ Meta Pixel + GA4)

**Meta Pixel** (15 phút):
1. https://business.facebook.com → Events Manager
2. Create Pixel → "AI Agent Kit Pro"
3. Save Pixel ID (16 digits)
4. Replace `YOUR_META_PIXEL_ID` trong cả 2 file (index.html + thank-you.html)

**GA4** (15 phút):
1. https://agent-analytics.google.com → Admin → Create Property
2. Property name: "AI Agent Kit Pro"
3. Time zone: Asia/Ho_Chi_Minh
4. Currency: VND
5. Data Streams → Web → Add Stream
6. Copy Measurement ID (G-XXXXXXXXXX)
7. Replace `YOUR_GA4_MEASUREMENT_ID` trong cả 2 file

⚠️ **Skip Clarity + TikTok Pixel** cho launch day. Cài tuần sau.

### Giờ 3:00-3:30: Test Local

1. Mở index.html trong browser (double-click file)
2. Test:
   - Page hiển thị OK?
   - Form submit → QR generate?
   - Mobile view OK?
3. Fix lỗi nếu có

### Giờ 3:30-4:00: Deploy Vercel (Drag-Drop)

1. Vercel Dashboard → Add New → Project
2. Tab "Other" → drag folder `plans/launch/`
3. Project name: aiagentkit (hoặc khác)
4. Framework: Other
5. Build command: blank
6. Output: ./
7. Click Deploy
8. Get URL: `aiagentkit-xxx.vercel.app`

**Test URL trên mobile + desktop.**

---

## 🕓 GIỜ 4-8: Founder Video + Email (4 giờ)

### Giờ 4-6: Quay Founder Video (2 giờ)

Đọc script: `plans/reports/deliver-agent-260518-founder-video-script.md`

**Minimum viable video**:
- 15-30 phút (không cần 45 phút như script đầy đủ)
- Phone camera OK
- Clip-on mic ($15 nếu chưa có)
- Quay 1 take dài (không cần edit nhiều)

**Cấu trúc rút gọn**:
1. Intro (1 phút): "Hi em là [tên], video này em demo AI Agent Kit Pro"
2. Story (3 phút): Tại sao em build kit
3. Demo (15 phút): Mở Claude Code → import kit → chạy 5 commands key
4. CTA + outro (2 phút): Link mua + community

### Giờ 6-7: Upload Video (1 giờ)

1. Edit basic (cắt phần lỗi, add captions auto)
2. Upload YouTube **Unlisted** (không public)
3. Get video ID
4. Update `YOUR_VIDEO_ID` trong thank-you.html
5. Re-deploy Vercel

### Giờ 7-8: Email Template (1 giờ)

Đọc: `plans/reports/deliver-agent-260518-post-purchase-emails.md`

Setup email tự động (Day 0):
1. Tạo Gmail filter / template
2. Email gửi ngay khi nhận thanh toán
3. Include:
   - Link download Drive
   - Link YouTube video
   - Link Telegram community
   - Quick start instructions

**Manual send first** — automation Apps Script tuần sau.

---

## 🕗 GIỜ 8-12: Brand & First Ads (4 giờ)

### Giờ 8-10: Brand Build (2 giờ)

Trong Claude Code (with kit imported):
```
/agent-brand discovery
```

Trả lời 5 câu hỏi → có brand DNA

```
/agent-brand visual
```

→ Color palette + typography

```
/agent-brand voice
```

→ Tone of voice + vocabulary

**Output**: Brand guideline document → dùng cho ads + content sau.

### Giờ 10-12: Generate First Ads (2 giờ)

```
/agent-ad-creative facebook 5
```

Em hỏi 6 questions → generate 5 ad briefs.

**Anh chọn 1-2 briefs để produce trước**:
- Founder face talking (anh quay phone)
- B-roll + voice-over (anh narrate + edit screen recording)

**Hoặc skip nếu vội**:
- Dùng 3 ad templates sẵn trong kit (Pain hook / Story / Number hook)
- Customize copy 15 phút mỗi cái

---

## 🕛 GIỜ 12-16: Launch FB Ads (4 giờ)

### Giờ 12-13: FB Business + Ad Account

1. Truy cập https://business.facebook.com
2. Tạo Business Account (nếu chưa có)
3. Tạo Ad Account
4. Add billing method (credit card)
5. Verify ID nếu yêu cầu

### Giờ 13-14: Create Campaign

**Campaign settings**:
- Objective: **Sales** (Advantage+ Shopping campaign)
- Budget: **3M VND/day** (starter — adjust based on results)
- Bid: Lowest cost, no cap

**Ad Set settings**:
- Location: Vietnam
- Age: 25-45
- Gender: All
- Languages: Vietnamese
- Interests: 
  - Marketing
  - Small business
  - Online business
  - Entrepreneurship
- Placements: FB Feed + Reels (mobile only)
- Optimization: Conversions
- Conversion event: Purchase (or ViewContent if no purchases yet)

### Giờ 14-16: Create Ads

Upload creatives (3 variations):
- Same audience, 3 different hooks
- Same hooks, 3 different audiences

Total: 3-9 ads launched.

Daily budget chia đều = ~300-1M VND/day per ad.

---

## 🕓 GIỜ 16-24: First Sale + Monitoring

### Giờ 16-20: Active Monitoring (4 giờ)

Check mỗi 2 giờ:
- FB Ads delivery (ads delivering?)
- Sales page load (no errors?)
- Form submissions (any leads?)
- Pixel firing (Pixel Helper green?)

**Quick wins**:
- Share sales page link to FB friends/groups (organic boost)
- Post on personal FB (founder voice)
- DM 10 close friends/peers (early adopters)

### Giờ 20-24: First Sale Push

**Promotion ideas (urgent)**:
- Limited "100 customers" countdown (real)
- "Founder special" — first 10 customers nhận personal Q&A
- Share to relevant FB groups (with permission)
- Cold DM to friends in target audience

**Expected outcome**: 1-5 sales in first 24h if everything setup correctly.

---

## ✅ Day 1 Success Criteria

By end of Hour 24:
- ✅ Sales page LIVE on Vercel
- ✅ Payment flow tested (10K VND test transaction worked)
- ✅ At least 1 ad campaign running on FB
- ✅ Founder video accessible
- ✅ Email template ready (manual send)
- ✅ Telegram notification working
- ✅ First 1-5 sales (best case)
- ✅ 50-200 visitors on sales page

If at least 70% checked → SUCCESS, continue Day 2.

---

## 🚨 Common Day 1 Issues

### "No sales after 24h"
- Normal for first day (FB algo learning)
- Check: ads delivering? CTR > 1%?
- If no: kill, refresh creative
- If yes: wait 3-5 days for optimization

### "Pixel not firing"
- Verify Pixel ID in HTML (exactly correct)
- Test in incognito (no ad blocker)
- Use Pixel Helper extension

### "Form not submitting"
- F12 → Console → check JS errors
- Common: SePay QR API URL wrong
- Fix: verify bank account + code

### "Page loads slow"
- Tailwind CDN heavy
- Production: compile Tailwind (defer to Day 3-5)
- For now: acceptable

### "Domain not propagating"
- DNS takes 5-60 minutes
- Use vercel.app URL meanwhile

---

## 📊 Day 2-3 Action

### Day 2 morning
- Review Day 1 ads metrics
- Pause underperformers (CTR < 0.8%)
- Scale top performer (+30% budget)
- Generate 3 more creative variations

### Day 2 afternoon
- Setup Clarity (15 min)
- Setup TikTok Pixel (15 min, if want TikTok ads)
- Update tracking placeholders → re-deploy

### Day 3
- Build email automation (Apps Script)
- Setup webhook (SePay → Apps Script → Telegram + Email)
- Test full flow with another small transaction

---

## 💰 Realistic Revenue Expectations

### Day 1
- Spend: ~3M VND ads
- Sales: 0-3 (algo learning)
- Revenue: 0-2.1M

### Day 7
- Cumulative spend: ~20M
- Cumulative sales: 5-15
- Cumulative revenue: 3.5-10.5M
- **Status**: Initial validation, optimize from here

### Day 30
- Cumulative spend: ~50-80M
- Cumulative sales: 50-100
- Cumulative revenue: 35-70M
- **Status**: First milestone hit, ready to scale

### Day 90
- Cumulative spend: ~150-250M
- Cumulative sales: 200-500
- Cumulative revenue: 140-350M
- **Status**: Established business

---

## 🎯 Critical Day 1 Mindset

✅ **DO**:
- Ship imperfect
- Test on real users
- Iterate based on data
- Talk to first 5 customers personally
- Document what works

❌ **DON'T**:
- Wait for perfection (you'll never launch)
- Spend > 5M on ads Day 1 (need data first)
- Pause ads Day 1 in panic
- Compare to peers' Day 90 (Apples ≠ Oranges)
- Skip mobile testing

---

## 🆘 Stuck Mid-Launch?

**Question to ask yourself**:
> "What's the ONE thing blocking me from getting first sale TODAY?"

Common answers:
- Sales page not live → Deploy NOW (skip perfection)
- Payment not working → Manual collect first (Telegram + bank transfer)
- No ads → Post on personal FB to friends (free traffic)
- No creative → Use Pain Hook template + phone selfie video

**Solve the ONE blocker. Ship.**

---

## ⏭️ Next: Week 2-4 Playbook

After Day 1 success, read:
`plans/playbooks/first-100-customers.md`

Cover:
- Week 1: Optimize first 5 sales
- Week 2: Scale ads to 10M/day
- Week 3: Add TikTok channel
- Week 4: First 100 customers

---

**Bottom line**: Anh có 24 giờ → ship MVP → get first sale → iterate. Perfect is enemy of done. 🚀
