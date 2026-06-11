#!/bin/bash

# ============================================
# DAILY BRIEFING BOT — AI Agent Pro VIP
# Chạy mỗi sáng 8AM
# Setup: crontab -e → thêm dòng:
# 0 8 * * * /bin/bash /path/to/telegram-daily-briefing.sh
# ============================================

BOT_TOKEN="8924162421:AAFrC5eKL25CUDTcJgPNBfT8rDheYnJ-3Wc"
CHAT_ID="6148933168"
DATE=$(date '+%A, %d/%m/%Y')

MESSAGE="👑 <b>DAILY BRIEFING — ${DATE}</b>
━━━━━━━━━━━━━━━━━━━━━━

🤖 <b>DỰ ÁN 1 — AI Agent Automation</b>
🔄 Tuần 1: Đóng gói 3 gói membership
• Offer Agent: Soạn tính năng từng gói
• Conversion Agent: Draft sales page
• Lexi: Terms of Service

🎯 <b>DỰ ÁN 2 — Coaching Leadership</b>
🔄 Tuần 1: Grace đọc script 21 ngày
• Grace: Build outline chương trình
• Chờ Chủ tịch xác nhận format mỗi ngày

⚡ <b>DỰ ÁN 3 — Quantum Energy AI</b>
🔄 Tuần 1: Victor audit messaging
• Victor: Review health claims
• Lexi: Review pháp lý
• Kai: Tìm KOL wellness

━━━━━━━━━━━━━━━━━━━━━━
⚠️ <b>CẦN CHỦ TỊCH QUYẾT ĐỊNH</b>
• Dự án 2: Format khoá học 21 ngày (video/audio/bài tập?)

📅 <b>DEADLINE TUẦN NÀY</b>
• T6: Offer Agent hoàn thành 3 gói membership
• T6: Victor hoàn thành audit Quantum Energy

━━━━━━━━━━━━━━━━━━━━━━
— CEO Cấp Cao · $(date '+%H:%M')"

curl -s -X POST "https://api.telegram.org/bot${BOT_TOKEN}/sendMessage" \
  -d "chat_id=${CHAT_ID}" \
  -d "parse_mode=HTML" \
  -d "text=${MESSAGE}"
