# 📋 Google Sheets Integration

> Sync orders + reports 2-way với Google Sheets cho team review + manual edit.

## Why Google Sheets

- Familiar interface cho team không-tech
- Manual override khi cần (refund, exclude, tag)
- Pivot tables + charts native
- Share + permissions easy
- Free with high quota

## Bước 1: Tạo Spreadsheet

1. Vào https://sheets.google.com → **+ Blank**
2. Name: "AI Agent Kit Pro — Orders"
3. Setup tabs:
   - **Orders** (auto-populated by webhook)
   - **Customers** (deduped customer master)
   - **Refunds** (manual log)
   - **Daily Reports** (auto-populated by /auto-daily-ops)
   - **Weekly Playbooks** (auto by /auto-weekly-optimize)

## Bước 2: Setup Sheet Schema

### Tab "Orders" Headers
```
A: Timestamp ISO
B: Time VN
C: Name
D: Email
E: Phone
F: Product
G: Type
H: Amount
I: TX ID
J: Gateway
K: Source (utm_source)
L: Channel (utm_medium)
M: Refunded (TRUE/FALSE manual)
N: Notes (team manual)
```

### Tab "Customers" Headers
```
A: Phone (primary key)
B: Email
C: Name
D: First Purchase Date
E: Last Purchase Date
F: Total Orders
G: LTV
H: Tier (Basic/Premium/etc)
I: Status (Active/At-risk/Churned)
J: Notes
```

## Bước 3: Service Account (reuse từ GA4)

Em recommend dùng SAME service account đã tạo cho GA4 (xem `ga4-api-setup.md`).

Nếu chưa có:
1. Google Cloud Console → APIs & Services → Credentials
2. Service Account → Generate JSON key
3. Save JSON → `GOOGLE_SERVICE_ACCOUNT_JSON` env var

## Bước 4: Enable Sheets API

1. Google Cloud Console → APIs & Services → **Library**
2. Search "Google Sheets API"
3. Click → **Enable**

## Bước 5: Grant Service Account Access

1. Open Google Sheet
2. Click **Share** (top right)
3. Add email: service account email (`xxx@xxx.iam.gserviceaccount.com`)
4. Role: **Editor**
5. Uncheck "Notify people"
6. Save

## Bước 6: Get Sheet ID

URL format:
```
https://docs.google.com/spreadsheets/d/SHEET_ID_HERE/edit
```

Copy `SHEET_ID_HERE` portion.

→ Save → `GOOGLE_SHEET_ID` env var.

## Bước 7: Test Append

### Using googleapis npm package
```javascript
const { google } = require('googleapis');

const credentials = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON);
const auth = new google.auth.JWT({
  email: credentials.client_email,
  key: credentials.private_key,
  scopes: ['https://www.googleapis.com/auth/spreadsheets'],
});

const sheets = google.sheets({ version: 'v4', auth });

await sheets.spreadsheets.values.append({
  spreadsheetId: process.env.GOOGLE_SHEET_ID,
  range: 'Orders!A:N',
  valueInputOption: 'USER_ENTERED',
  insertDataOption: 'INSERT_ROWS',
  requestBody: {
    values: [[
      new Date().toISOString(),
      new Date().toLocaleString('vi-VN'),
      'Tuấn Hoàng',
      'tuannguyen2408@gmail.com',
      '0987886711',
      'AI Agent Kit Pro',
      'kit_pro',
      699000,
      'FT26149270919447',
      'SePay',
      'facebook',
      'cpc',
      'FALSE',
      '',
    ]],
  },
});
```

## Bước 8: Webhook Integration

Em update webhook `sepay.js` để append mỗi đơn vào Sheets:

```javascript
// In webhook handler, after archive
if (GOOGLE_SHEET_ID) {
  try {
    await appendToGoogleSheet({
      amount, productType, email, name, phone,
      transactionId: data.id, gateway: data.gateway,
      timestamp: data.transactionDate,
    });
  } catch (e) {
    console.error('[Sheet append] failed:', e.message);
  }
}
```

→ Mỗi đơn tự append vào Sheet tab "Orders" real-time.

## Bước 9: Read Operations

### Pull all orders
```javascript
const response = await sheets.spreadsheets.values.get({
  spreadsheetId: process.env.GOOGLE_SHEET_ID,
  range: 'Orders!A2:N',
});
const rows = response.data.values || [];
```

### Pull customers master
```javascript
const response = await sheets.spreadsheets.values.get({
  spreadsheetId: process.env.GOOGLE_SHEET_ID,
  range: 'Customers!A2:J',
});
```

### Update specific row
```javascript
await sheets.spreadsheets.values.update({
  spreadsheetId: process.env.GOOGLE_SHEET_ID,
  range: 'Orders!M42:N42',  // Specific cells
  valueInputOption: 'USER_ENTERED',
  requestBody: {
    values: [['TRUE', 'Refunded per Finance decision']],
  },
});
```

## Daily Reports Automation

Setup script chạy 7AM:
1. Pull daily metrics từ all sources
2. Generate report row
3. Append to "Daily Reports" tab
4. Format conditional (green nếu meet goal, red nếu miss)

## Pivot Tables Recommendations

### Revenue by Source
- Rows: Source
- Values: SUM(Amount)

### Customer LTV Cohort
- Rows: First Purchase Month
- Columns: Month Number
- Values: SUM(Amount)

### Refund Rate by Product
- Rows: Product
- Values: COUNTIF(Refunded, "TRUE") / COUNT()

## Vietnamese Localization

### Number format VND
```
Format → Number → Custom → "###,###" đ
```

### Date format VN
```
Format → Number → Custom → "dd/mm/yyyy hh:mm"
```

### Locale + Timezone
```
File → Settings → Locale: Vietnam → Time zone: Asia/Ho_Chi_Minh
```

## Add to Vercel

```bash
# Service account (reuse from GA4 if same)
cat service-account.json | vercel env add GOOGLE_SERVICE_ACCOUNT_JSON production --sensitive

# Sheet ID
echo "1abc...xyz" | vercel env add GOOGLE_SHEET_ID production
```

## Quotas (Free Tier)

- Per project: 500 reqs/100 seconds
- Per user: 100 reqs/100 seconds
- Append: well within free tier

## Cost

Google Sheets API: **FREE** for typical use cases.

---

🐹 Sheets connect → team review trong UI quen thuộc. Finance reconcile manual khi cần.
