#!/bin/bash

# ============================================
# SETUP GITHUB — AI Agent Pro VIP
# Chủ tịch chạy file này 1 lần duy nhất
# ============================================

echo "🚀 Bắt đầu setup GitHub..."

cd "/Users/trinhhoanthanh/Downloads/AI Agent Pro VIP"

# Init git
git init
git add .
git commit -m "🚀 AI Agent Pro VIP — Initial setup"

# Add remote
git remote add origin https://github.com/adonai83/ai-agent-pro-vip.git

# Push
git branch -M main
git push -u origin main

echo ""
echo "✅ Xong! Tiếp theo:"
echo "1. Vào: https://github.com/adonai83/ai-agent-pro-vip/settings/secrets/actions"
echo "2. Thêm secret: TELEGRAM_BOT_TOKEN = 8924162421:AAFrC5eKL25CUDTcJgPNBfT8rDheYnJ-3Wc"
echo "3. Thêm secret: TELEGRAM_CHAT_ID = 6148933168"
echo "4. Xong — mỗi sáng 8AM Telegram tự nhận báo cáo!"
