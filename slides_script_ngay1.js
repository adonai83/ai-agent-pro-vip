const PptxGenJS = require('./node_modules/pptxgenjs');
const pptx = new PptxGenJS();
pptx.layout = 'LAYOUT_WIDE';

const C = {
  orange:      'F26522',
  orangeDeep:  'D4521A',
  orangeLight: 'FFF3EC',
  purple:      '7C52D9',
  purpleDeep:  '5B3DB8',
  white:       'FFFFFF',
  dark:        '1A1A1A',
  gray:        '64748B',
  grayLight:   'F1F5F9',
  grayBorder:  'E2E8F0',
};
const F = 'UTM Avo';
const W = 13.33, H = 7.5;

// ── helpers ──────────────────────────────────────────────────────────────────

function logo(s) {
  // arc shape as logo accent
  s.addShape(pptx.ShapeType.arc, {
    x: W - 2.15, y: 0.18, w: 0.28, h: 0.28,
    fill: { type: 'none' },
    line: { color: C.orange, width: 3 },
    arcTheta: 0, arcTheta2: 270,
  });
  s.addText('SkillsBridge', {
    x: W - 1.85, y: 0.17, w: 1.75, h: 0.32,
    fontFace: F, fontSize: 13, bold: true, color: C.dark, align: 'left',
  });
}

function logoWhiteOnOrange(s) {
  s.addShape(pptx.ShapeType.arc, {
    x: W - 2.15, y: 0.18, w: 0.28, h: 0.28,
    fill: { type: 'none' },
    line: { color: C.white, width: 3 },
    arcTheta: 0, arcTheta2: 270,
  });
  s.addText('SkillsBridge', {
    x: W - 1.85, y: 0.17, w: 1.75, h: 0.32,
    fontFace: F, fontSize: 13, bold: true, color: C.white, align: 'left',
  });
}

function footer(s, n, dark) {
  const col = dark ? '999999' : C.white;
  s.addText('Trịnh Hoàng Thanh  |  0343 575 678', {
    x: 0.35, y: H - 0.38, w: 5, h: 0.28, fontFace: F, fontSize: 9, color: col,
  });
  s.addText(String(n), {
    x: W - 0.6, y: H - 0.38, w: 0.4, h: 0.28,
    fontFace: F, fontSize: 9, color: col, align: 'right',
  });
}

// Orange circle number (for white-bg slides)
function circleOrange(s, label, cx, cy, r) {
  s.addShape(pptx.ShapeType.ellipse, {
    x: cx - r, y: cy - r, w: r * 2, h: r * 2,
    fill: { color: C.orange }, line: { type: 'none' },
  });
  s.addText(label, {
    x: cx - r, y: cy - r, w: r * 2, h: r * 2,
    fontFace: F, fontSize: 14, bold: true, color: C.white, align: 'center', valign: 'middle',
  });
}

// Purple circle number (for orange-bg slides)
function circlePurple(s, label, cx, cy, r) {
  s.addShape(pptx.ShapeType.ellipse, {
    x: cx - r, y: cy - r, w: r * 2, h: r * 2,
    fill: { color: C.purple }, line: { type: 'none' },
  });
  s.addText(label, {
    x: cx - r, y: cy - r, w: r * 2, h: r * 2,
    fontFace: F, fontSize: 14, bold: true, color: C.white, align: 'center', valign: 'middle',
  });
}

// White card on orange bg
function whiteCard(s, x, y, w, h) {
  s.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h,
    fill: { color: C.white },
    line: { type: 'none' },
    rectRadius: 0.15,
    shadow: { type: 'outer', blur: 8, offset: 3, angle: 45, color: '00000020', opacity: 0.15 },
  });
}

// Light card on white bg (bordered)
function lightCard(s, x, y, w, h) {
  s.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h,
    fill: { color: C.orangeLight },
    line: { color: C.grayBorder, width: 0.5 },
    rectRadius: 0.15,
  });
}

// Orange bottom bar (CTA-style)
function orangeBar(s, x, y, w, h, txt) {
  s.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h,
    fill: { color: C.orange },
    line: { type: 'none' },
    rectRadius: 0.12,
  });
  s.addText(txt, {
    x, y, w, h,
    fontFace: F, fontSize: 12, bold: false, color: C.white,
    align: 'center', valign: 'middle',
  });
}

// Arrow down
function arrowDown(s, cx, y) {
  s.addShape(pptx.ShapeType.downArrow, {
    x: cx - 0.15, y, w: 0.3, h: 0.25,
    fill: { color: C.orange }, line: { type: 'none' },
  });
}

// ── SLIDE 1 — COVER ──────────────────────────────────────────────────────────
{
  const s = pptx.addSlide();
  s.background = { color: C.orange };

  // White overlay block left
  s.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: 8.2, h: H,
    fill: { color: C.white }, line: { type: 'none' },
  });

  // Orange accent strip
  s.addShape(pptx.ShapeType.rect, {
    x: 8.0, y: 0, w: 0.22, h: H,
    fill: { color: C.orangeDeep }, line: { type: 'none' },
  });

  s.addText('21 NGÀY', {
    x: 0.6, y: 1.2, w: 7, h: 0.55,
    fontFace: F, fontSize: 20, bold: true, color: C.orange, charSpacing: 3,
  });
  s.addText('Đánh Thức Con Người\nPhi Thường Trong Bạn', {
    x: 0.6, y: 1.85, w: 7.2, h: 1.3,
    fontFace: F, fontSize: 32, bold: true, color: C.dark,
    lineSpacingMultiple: 1.2,
  });

  // Divider line
  s.addShape(pptx.ShapeType.rect, {
    x: 0.6, y: 3.35, w: 1.2, h: 0.06,
    fill: { color: C.orange }, line: { type: 'none' },
  });

  s.addText('NGÀY 1: KICK-OFF', {
    x: 0.6, y: 3.55, w: 7, h: 0.55,
    fontFace: F, fontSize: 22, bold: true, color: C.orange, charSpacing: 2,
  });
  s.addText('Bắt đầu hành trình thay đổi — 10 phút mỗi ngày, 21 ngày liên tục', {
    x: 0.6, y: 4.2, w: 7, h: 0.5,
    fontFace: F, fontSize: 14, color: C.gray,
  });

  s.addText('Trịnh Hoàng Thanh', {
    x: 0.6, y: 5.6, w: 4, h: 0.38,
    fontFace: F, fontSize: 13, bold: true, color: C.dark,
  });
  s.addText('0343 575 678', {
    x: 0.6, y: 5.98, w: 4, h: 0.3,
    fontFace: F, fontSize: 12, color: C.gray,
  });

  // Right side decoration circles
  s.addShape(pptx.ShapeType.ellipse, {
    x: 9.5, y: 0.8, w: 2.4, h: 2.4,
    fill: { color: 'E8500A' }, line: { type: 'none' },
  });
  s.addShape(pptx.ShapeType.ellipse, {
    x: 10.3, y: 3.5, w: 3.2, h: 3.2,
    fill: { color: 'D4521A' }, line: { type: 'none' },
  });
  s.addShape(pptx.ShapeType.ellipse, {
    x: 8.5, y: 4.5, w: 1.6, h: 1.6,
    fill: { color: 'EA5C22' }, line: { type: 'none' },
  });

  s.addText('SkillsBridge', {
    x: W - 2.0, y: 0.2, w: 1.8, h: 0.35,
    fontFace: F, fontSize: 13, bold: true, color: C.white, align: 'right',
  });
}

// ── SLIDE 2 — VÌ SAO CHƯƠNG TRÌNH NÀY QUAN TRỌNG ─────────────────────────────
// Style: white bg, 5-step chain (Suy nghĩ → ... → Số Phận)
{
  const s = pptx.addSlide();
  s.background = { color: C.white };
  logo(s);

  s.addText('Vì Sao Chương Trình Này Quan Trọng?', {
    x: 0.5, y: 0.3, w: 11, h: 0.55,
    fontFace: F, fontSize: 26, bold: true, color: C.dark,
  });
  s.addText('Mọi thứ trong cuộc sống bắt đầu từ một suy nghĩ', {
    x: 0.5, y: 0.9, w: 9, h: 0.38,
    fontFace: F, fontSize: 13, color: C.gray,
  });

  const steps = [
    { n: '1', label: 'SUY NGHĨ', sub: 'Mọi thứ\nbắt đầu từ đây' },
    { n: '2', label: 'HÀNH ĐỘNG', sub: 'Suy nghĩ\ntạo ra hành động' },
    { n: '3', label: 'THÓI QUEN', sub: 'Hành động\nlặp lại thành thói quen' },
    { n: '4', label: 'TÍNH CÁCH', sub: 'Thói quen\nđịnh hình tính cách' },
    { n: '5', label: 'SỐ PHẬN', sub: 'Tính cách\nquyết định số phận' },
  ];

  const startX = 0.35, cardW = 2.4, gap = 0.18, cardH = 3.2, topY = 1.55;

  steps.forEach((st, i) => {
    const x = startX + i * (cardW + gap);
    lightCard(s, x, topY, cardW, cardH);
    circleOrange(s, st.n, x + cardW / 2, topY + 0.46, 0.32);
    s.addText(st.label, {
      x: x + 0.1, y: topY + 0.95, w: cardW - 0.2, h: 0.45,
      fontFace: F, fontSize: 13, bold: true, color: C.dark, align: 'center',
    });
    s.addText(st.sub, {
      x: x + 0.1, y: topY + 1.5, w: cardW - 0.2, h: 0.9,
      fontFace: F, fontSize: 11, color: C.gray, align: 'center', valign: 'top',
    });
    // Arrow between cards
    if (i < steps.length - 1) {
      s.addShape(pptx.ShapeType.rightArrow, {
        x: x + cardW + 0.02, y: topY + cardH / 2 - 0.15, w: gap + 0.14, h: 0.3,
        fill: { color: C.orange }, line: { type: 'none' },
      });
    }
  });

  orangeBar(s, 0.35, 5.0, 12.6, 0.6,
    '"Thay đổi suy nghĩ — thay đổi cuộc đời. Đây là điều 21 ngày này dạy anh chị làm."');
  footer(s, 2, true);
}

// ── SLIDE 3 — ĐIỀU TẠO RA SỰ KHÁC BIỆT ──────────────────────────────────────
// Style: white bg, 2-column comparison
{
  const s = pptx.addSlide();
  s.background = { color: C.white };
  logo(s);

  s.addText('Điều Tạo Ra Sự Khác Biệt', {
    x: 0.5, y: 0.28, w: 11, h: 0.52,
    fontFace: F, fontSize: 26, bold: true, color: C.dark,
  });
  s.addText('Cùng một cuốn sách — hai người đọc — hai kết quả khác nhau', {
    x: 0.5, y: 0.82, w: 9, h: 0.35,
    fontFace: F, fontSize: 13, color: C.gray,
  });

  // Person A card (success)
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.45, y: 1.38, w: 5.6, h: 4.5,
    fill: { color: 'F0FDF4' }, line: { color: '86EFAC', width: 1 }, rectRadius: 0.15,
  });
  s.addText('✅  Người A', {
    x: 0.65, y: 1.55, w: 5.2, h: 0.45,
    fontFace: F, fontSize: 16, bold: true, color: '16A34A',
  });
  const itemsA = [
    'Đọc với tinh thần mở',
    'Ghi chép và thực hành ngay',
    'Chia sẻ kiến thức cho người khác',
    'Áp dụng liên tục mỗi ngày',
  ];
  itemsA.forEach((t, i) => {
    s.addText(`• ${t}`, {
      x: 0.65, y: 2.15 + i * 0.52, w: 5.1, h: 0.45,
      fontFace: F, fontSize: 13, color: C.dark,
    });
  });
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.65, y: 4.35, w: 5.2, h: 0.7,
    fill: { color: '16A34A' }, line: { type: 'none' }, rectRadius: 0.1,
  });
  s.addText('→ Thịnh vượng, tự do, phát triển', {
    x: 0.65, y: 4.35, w: 5.2, h: 0.7,
    fontFace: F, fontSize: 12, bold: true, color: C.white, align: 'center', valign: 'middle',
  });

  // VS circle
  s.addShape(pptx.ShapeType.ellipse, {
    x: 5.92, y: 2.7, w: 0.8, h: 0.8,
    fill: { color: C.orange }, line: { type: 'none' },
  });
  s.addText('VS', {
    x: 5.92, y: 2.7, w: 0.8, h: 0.8,
    fontFace: F, fontSize: 13, bold: true, color: C.white, align: 'center', valign: 'middle',
  });

  // Person B card (struggle)
  s.addShape(pptx.ShapeType.roundRect, {
    x: 6.6, y: 1.38, w: 5.6, h: 4.5,
    fill: { color: 'FFF1F2' }, line: { color: 'FCA5A5', width: 1 }, rectRadius: 0.15,
  });
  s.addText('❌  Người B', {
    x: 6.8, y: 1.55, w: 5.2, h: 0.45,
    fontFace: F, fontSize: 16, bold: true, color: 'DC2626',
  });
  const itemsB = [
    'Đọc thụ động, không ghi chú',
    'Không thực hành sau khi học',
    'Không chia sẻ, không luyện tập',
    'Bỏ dở giữa chừng',
  ];
  itemsB.forEach((t, i) => {
    s.addText(`• ${t}`, {
      x: 6.8, y: 2.15 + i * 0.52, w: 5.1, h: 0.45,
      fontFace: F, fontSize: 13, color: C.dark,
    });
  });
  s.addShape(pptx.ShapeType.roundRect, {
    x: 6.8, y: 4.35, w: 5.2, h: 0.7,
    fill: { color: 'DC2626' }, line: { type: 'none' }, rectRadius: 0.1,
  });
  s.addText('→ Mông lung, không có kết quả', {
    x: 6.8, y: 4.35, w: 5.2, h: 0.7,
    fontFace: F, fontSize: 12, bold: true, color: C.white, align: 'center', valign: 'middle',
  });

  footer(s, 3, true);
}

// ── SLIDE 4 — THÀNH CÔNG BẮT ĐẦU TỪ CHÍNH BẠN ───────────────────────────────
// Style: orange bg, 4 white cards (like MCP architecture slide)
{
  const s = pptx.addSlide();
  s.background = { color: C.orange };
  logoWhiteOnOrange(s);

  s.addText('Thành Công Bắt Đầu Từ Chính Bạn', {
    x: 0.5, y: 0.28, w: 11.5, h: 0.52,
    fontFace: F, fontSize: 26, bold: true, color: C.white,
  });
  s.addText('4 yếu tố quyết định — và yếu tố quan trọng nhất là BẠN', {
    x: 0.5, y: 0.82, w: 10, h: 0.35,
    fontFace: F, fontSize: 13, color: 'FFD4B8',
  });

  const items = [
    { n: '01', title: 'KIẾN THỨC ĐÚNG', lines: ['Thông tin chính xác', 'Từ nguồn đáng tin cậy', 'Có hệ thống, có cấu trúc'] },
    { n: '02', title: 'NGƯỜI THẦY ĐÚNG', lines: ['Người đã đi trước', 'Có kinh nghiệm thực tế', 'Dẫn dắt đúng hướng'] },
    { n: '03', title: 'MÔI TRƯỜNG ĐÚNG', lines: ['Cộng đồng tích cực', 'Bạn bè cùng tiến', 'Không gian học tập'] },
    { n: '04', title: 'BẢN THÂN BẠN ⭐', lines: ['Quyết tâm hành động', 'Kiên trì mỗi ngày', 'KHÔNG THỂ THAY THẾ'] },
  ];

  const cw = 2.88, ch = 4.0, startX = 0.38, topY = 1.45, gap = 0.2;
  items.forEach((it, i) => {
    const x = startX + i * (cw + gap);
    const isLast = i === items.length - 1;
    whiteCard(s, x, topY, cw, ch);
    // Highlight last card with purple top bar
    if (isLast) {
      s.addShape(pptx.ShapeType.roundRect, {
        x, y: topY, w: cw, h: 0.55,
        fill: { color: C.purple }, line: { type: 'none' }, rectRadius: 0.1,
      });
    }
    circlePurple(s, it.n, x + cw / 2, topY + 0.88, 0.32);
    s.addText(it.title, {
      x: x + 0.1, y: topY + 1.32, w: cw - 0.2, h: 0.52,
      fontFace: F, fontSize: 12, bold: true,
      color: isLast ? C.purple : C.dark,
      align: 'center',
    });
    it.lines.forEach((ln, j) => {
      s.addText(`• ${ln}`, {
        x: x + 0.15, y: topY + 1.95 + j * 0.42, w: cw - 0.3, h: 0.38,
        fontFace: F, fontSize: 10.5, color: C.gray,
      });
    });
  });

  footer(s, 4, false);
}

// ── SLIDE 5 — MỤC TIÊU VS THÓI QUEN ─────────────────────────────────────────
// Style: white bg, split contrast 2 columns
{
  const s = pptx.addSlide();
  s.background = { color: C.white };
  logo(s);

  s.addText('Mục Tiêu Không Phải Là Tất Cả', {
    x: 0.5, y: 0.28, w: 11, h: 0.52,
    fontFace: F, fontSize: 26, bold: true, color: C.dark,
  });
  s.addText('Thứ ở lại sau hành trình mới là thứ thực sự quan trọng', {
    x: 0.5, y: 0.82, w: 9, h: 0.35,
    fontFace: F, fontSize: 13, color: C.gray,
  });

  // Left: Mục tiêu
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.45, y: 1.38, w: 5.7, h: 4.7,
    fill: { color: C.grayLight }, line: { color: C.grayBorder, width: 0.5 }, rectRadius: 0.15,
  });
  s.addText('🎯  Mục Tiêu', {
    x: 0.65, y: 1.55, w: 5.2, h: 0.5,
    fontFace: F, fontSize: 18, bold: true, color: C.dark,
  });
  const goalLines = [
    'Đến rồi đi — chỉ là đích đến',
    'Đạt xong thì… hết cảm xúc',
    'Không bền vững theo thời gian',
    'Phụ thuộc vào điều kiện bên ngoài',
  ];
  goalLines.forEach((t, i) => {
    s.addText(`• ${t}`, {
      x: 0.65, y: 2.22 + i * 0.52, w: 5.1, h: 0.45,
      fontFace: F, fontSize: 13, color: '64748B',
    });
  });
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.65, y: 5.25, w: 5.1, h: 0.5,
    fill: { color: '94A3B8' }, line: { type: 'none' }, rectRadius: 0.08,
  });
  s.addText('Tạm thời · Có hạn hẹp', {
    x: 0.65, y: 5.25, w: 5.1, h: 0.5,
    fontFace: F, fontSize: 11, bold: true, color: C.white, align: 'center', valign: 'middle',
  });

  // Arrow
  s.addShape(pptx.ShapeType.rightArrow, {
    x: 6.08, y: 2.9, w: 0.5, h: 0.4,
    fill: { color: C.orange }, line: { type: 'none' },
  });

  // Right: Thói quen
  s.addShape(pptx.ShapeType.roundRect, {
    x: 6.5, y: 1.38, w: 5.7, h: 4.7,
    fill: { color: 'FFF7F0' }, line: { color: 'FED7AA', width: 1 }, rectRadius: 0.15,
  });
  s.addText('🔁  Thói Quen', {
    x: 6.7, y: 1.55, w: 5.2, h: 0.5,
    fontFace: F, fontSize: 18, bold: true, color: C.orange,
  });
  const habitLines = [
    'Ở lại mãi — thành một phần của bạn',
    'Tự động không cần cố gắng nhiều',
    'Bền vững, tích lũy theo năm tháng',
    'Đến từ bên trong, không cần áp lực',
  ];
  habitLines.forEach((t, i) => {
    s.addText(`• ${t}`, {
      x: 6.7, y: 2.22 + i * 0.52, w: 5.1, h: 0.45,
      fontFace: F, fontSize: 13, color: C.dark,
    });
  });
  s.addShape(pptx.ShapeType.roundRect, {
    x: 6.7, y: 5.25, w: 5.1, h: 0.5,
    fill: { color: C.orange }, line: { type: 'none' }, rectRadius: 0.08,
  });
  s.addText('Bền vững · Vô hạn · Là BẠN', {
    x: 6.7, y: 5.25, w: 5.1, h: 0.5,
    fontFace: F, fontSize: 11, bold: true, color: C.white, align: 'center', valign: 'middle',
  });

  footer(s, 5, true);
}

// ── SLIDE 6 — HÀNH TRÌNH 21 NGÀY ─────────────────────────────────────────────
// Style: orange bg, 3 big info cards
{
  const s = pptx.addSlide();
  s.background = { color: C.orange };
  logoWhiteOnOrange(s);

  s.addText('Hành Trình 21 Ngày Hoạt Động Thế Nào?', {
    x: 0.5, y: 0.28, w: 11, h: 0.52,
    fontFace: F, fontSize: 26, bold: true, color: C.white,
  });
  s.addText('Mỗi ngày chỉ 10–20 phút — nhưng được thiết kế để tạo thay đổi thật sự', {
    x: 0.5, y: 0.82, w: 11, h: 0.35,
    fontFace: F, fontSize: 13, color: 'FFD4B8',
  });

  const cards = [
    {
      n: '01', head: '10–20 PHÚT / NGÀY',
      body: 'Không cần nhiều thời gian.\nChỉ cần đủ TẬP TRUNG.\nMỗi ngày một bài — xếp chồng từng lớp.',
    },
    {
      n: '02', head: 'MỖI BÀI = 1 KỸ NĂNG',
      body: 'Nghe → Hiểu → Ghi chép\n→ Thực hành → Chia sẻ.\nKiến thức thành hành động thật.',
    },
    {
      n: '03', head: '21 NGÀY LIÊN TỤC',
      body: 'Khoa học chứng minh:\n21 ngày lặp lại = 1 thói quen mới\nÁp dụng vào não bộ của bạn.',
    },
  ];

  const cw = 3.88, ch = 4.3, startX = 0.38, topY = 1.42, gap = 0.27;
  cards.forEach((c, i) => {
    const x = startX + i * (cw + gap);
    whiteCard(s, x, topY, cw, ch);
    circlePurple(s, c.n, x + cw / 2, topY + 0.5, 0.36);
    s.addText(c.head, {
      x: x + 0.15, y: topY + 1.02, w: cw - 0.3, h: 0.5,
      fontFace: F, fontSize: 13, bold: true, color: C.dark, align: 'center',
    });
    s.addText(c.body, {
      x: x + 0.2, y: topY + 1.62, w: cw - 0.4, h: 2.0,
      fontFace: F, fontSize: 11.5, color: C.gray, align: 'center',
    });
  });

  footer(s, 6, false);
}

// ── SLIDE 7 — CĂNG THẲNG CÓ CHỦ ĐÍCH ────────────────────────────────────────
// Style: white bg, concentric circles visual
{
  const s = pptx.addSlide();
  s.background = { color: C.white };
  logo(s);

  s.addText('Căng Thẳng Có Chủ Đích', {
    x: 0.5, y: 0.28, w: 11, h: 0.52,
    fontFace: F, fontSize: 26, bold: true, color: C.dark,
  });
  s.addText('Sự khó chịu vừa đủ = dấu hiệu bạn đang trưởng thành', {
    x: 0.5, y: 0.82, w: 9, h: 0.35,
    fontFace: F, fontSize: 13, color: C.gray,
  });

  // Concentric circles — center
  const cx = 4.5, cy = 3.95;
  // Outer circle — phát triển
  s.addShape(pptx.ShapeType.ellipse, {
    x: cx - 2.7, y: cy - 2.3, w: 5.4, h: 4.6,
    fill: { color: 'FFF7F0' }, line: { color: 'FED7AA', width: 1.5 },
  });
  // Middle circle — học hỏi
  s.addShape(pptx.ShapeType.ellipse, {
    x: cx - 1.85, y: cy - 1.55, w: 3.7, h: 3.1,
    fill: { color: 'FFEDD5' }, line: { color: 'FDBA74', width: 1.5 },
  });
  // Inner circle — an toàn
  s.addShape(pptx.ShapeType.ellipse, {
    x: cx - 1.0, y: cy - 0.82, w: 2.0, h: 1.64,
    fill: { color: C.orange }, line: { type: 'none' },
  });
  s.addText('VÙNG\nAN TOÀN', {
    x: cx - 1.0, y: cy - 0.82, w: 2.0, h: 1.64,
    fontFace: F, fontSize: 11, bold: true, color: C.white, align: 'center', valign: 'middle',
  });

  s.addText('Vùng Học Hỏi', {
    x: cx - 1.85, y: cy + 0.88, w: 3.7, h: 0.38,
    fontFace: F, fontSize: 11, color: 'EA580C', align: 'center', bold: true,
  });
  s.addText('Vùng Phát Triển', {
    x: cx - 2.7, y: cy + 1.85, w: 5.4, h: 0.35,
    fontFace: F, fontSize: 11, color: C.orangeDeep, align: 'center', bold: true,
  });

  // Right side explanation
  const rxBase = 8.2;
  const rItems = [
    { col: C.orange, title: 'Vùng An Toàn', desc: 'Thoải mái, không đổi — không học được gì mới.' },
    { col: 'F97316', title: 'Vùng Học Hỏi', desc: 'Hơi khó chịu — đây là nơi kỹ năng được hình thành.' },
    { col: C.orangeDeep, title: 'Vùng Phát Triển', desc: 'Thử thách lớn hơn — bạn trở thành phiên bản mới.' },
  ];
  rItems.forEach((it, i) => {
    s.addShape(pptx.ShapeType.ellipse, {
      x: rxBase, y: 1.65 + i * 1.5, w: 0.28, h: 0.28,
      fill: { color: it.col }, line: { type: 'none' },
    });
    s.addText(it.title, {
      x: rxBase + 0.42, y: 1.6 + i * 1.5, w: 4.5, h: 0.35,
      fontFace: F, fontSize: 13, bold: true, color: C.dark,
    });
    s.addText(it.desc, {
      x: rxBase + 0.42, y: 1.98 + i * 1.5, w: 4.5, h: 0.45,
      fontFace: F, fontSize: 11.5, color: C.gray,
    });
  });

  orangeBar(s, 0.45, 5.9, 12.4, 0.58,
    '21 ngày này sẽ đẩy anh chị vào vùng học hỏi mỗi ngày — đó là thiết kế có chủ đích.');
  footer(s, 7, true);
}

// ── SLIDE 8 — HỌC XONG HÃY CHIA SẺ ──────────────────────────────────────────
// Style: orange bg, 3-step flow
{
  const s = pptx.addSlide();
  s.background = { color: C.orange };
  logoWhiteOnOrange(s);

  s.addText('Học Xong — Hãy Chia Sẻ', {
    x: 0.5, y: 0.28, w: 11, h: 0.52,
    fontFace: F, fontSize: 26, bold: true, color: C.white,
  });
  s.addText('Cách tốt nhất để nhớ lâu: dạy lại cho người khác', {
    x: 0.5, y: 0.82, w: 9, h: 0.35,
    fontFace: F, fontSize: 13, color: 'FFD4B8',
  });

  const steps3 = [
    { n: '01', icon: '📖', title: 'HỌC', desc: 'Xem bài giảng\nGhi chép điểm mấu chốt\nĐặt câu hỏi trong đầu' },
    { n: '02', icon: '💪', title: 'THỰC HÀNH', desc: 'Làm bài tập ngay hôm đó\nÁp dụng vào thực tế\nĐừng để đến "mai làm"' },
    { n: '03', icon: '🗣️', title: 'CHIA SẺ', desc: 'Kể lại cho 1 người\nPost lên group / mạng xã hội\nDạy lại = nhớ 90%' },
  ];

  const cw = 3.6, ch = 4.3, startX = 0.55, topY = 1.42;

  steps3.forEach((st, i) => {
    const x = startX + i * (cw + 0.47);
    whiteCard(s, x, topY, cw, ch);
    circlePurple(s, st.n, x + cw / 2, topY + 0.5, 0.36);
    s.addText(st.icon, {
      x: x + cw / 2 - 0.35, y: topY + 1.1, w: 0.7, h: 0.6,
      fontSize: 24, align: 'center',
    });
    s.addText(st.title, {
      x: x + 0.1, y: topY + 1.78, w: cw - 0.2, h: 0.4,
      fontFace: F, fontSize: 14, bold: true, color: C.dark, align: 'center',
    });
    s.addText(st.desc, {
      x: x + 0.18, y: topY + 2.28, w: cw - 0.36, h: 1.65,
      fontFace: F, fontSize: 11, color: C.gray, align: 'center',
    });
    if (i < 2) {
      s.addShape(pptx.ShapeType.rightArrow, {
        x: x + cw + 0.07, y: topY + ch / 2 - 0.17, w: 0.35, h: 0.34,
        fill: { color: 'EA5C22' }, line: { type: 'none' },
      });
    }
  });

  footer(s, 8, false);
}

// ── SLIDE 9 — CHUẨN BỊ TRƯỚC KHI BẮT ĐẦU ────────────────────────────────────
// Style: white bg, 4 cards with checklist (like slide 1 of SkillsBridge)
{
  const s = pptx.addSlide();
  s.background = { color: C.white };
  logo(s);

  s.addText('Chuẩn Bị Trước Khi Bắt Đầu', {
    x: 0.5, y: 0.28, w: 11, h: 0.52,
    fontFace: F, fontSize: 26, bold: true, color: C.dark,
  });
  s.addText('4 điều anh chị cần làm ngay bây giờ — trước khi tiếp tục', {
    x: 0.5, y: 0.82, w: 9, h: 0.35,
    fontFace: F, fontSize: 13, color: C.gray,
  });

  const prep = [
    {
      n: '1', title: 'TINH THẦN', items: ['Quyết tâm 21 ngày', 'Không bỏ nửa chừng', 'Cam kết với chính mình'],
      cta: 'Tôi sẵn sàng 100%',
    },
    {
      n: '2', title: 'THỜI GIAN', items: ['Chọn 1 khung giờ cố định', 'Sáng sớm hoặc tối', '10–20 phút mỗi ngày'],
      cta: 'Đặt lịch ngay hôm nay',
    },
    {
      n: '3', title: 'GHI CHÉP', items: ['Sổ tay hoặc app note', 'Ghi lại insights quan trọng', 'Review lại mỗi tuần'],
      cta: 'Lấy sổ ra ngay bây giờ',
    },
    {
      n: '4', title: 'TÂM THẾ', items: ['Mở lòng học cái mới', 'Không phán xét vội', 'Học với năng lượng cao'],
      cta: 'Hít thở sâu — bắt đầu',
    },
  ];

  const cw = 2.97, topY = 1.38, ch = 4.62, startX = 0.35, gap = 0.17;
  prep.forEach((p, i) => {
    const x = startX + i * (cw + gap);
    lightCard(s, x, topY, cw, ch);
    circleOrange(s, p.n, x + cw / 2, topY + 0.46, 0.32);
    s.addText(p.title, {
      x: x + 0.1, y: topY + 0.9, w: cw - 0.2, h: 0.42,
      fontFace: F, fontSize: 13, bold: true, color: C.dark, align: 'center',
    });
    p.items.forEach((it, j) => {
      s.addText(`• ${it}`, {
        x: x + 0.18, y: topY + 1.42 + j * 0.48, w: cw - 0.36, h: 0.42,
        fontFace: F, fontSize: 11, color: C.gray,
      });
    });
    arrowDown(s, x + cw / 2, topY + 3.08);
    s.addShape(pptx.ShapeType.roundRect, {
      x: x + 0.18, y: topY + 3.42, w: cw - 0.36, h: 0.72,
      fill: { color: C.orange }, line: { type: 'none' }, rectRadius: 0.1,
    });
    s.addText(p.cta, {
      x: x + 0.18, y: topY + 3.42, w: cw - 0.36, h: 0.72,
      fontFace: F, fontSize: 10, bold: false, color: C.white, align: 'center', valign: 'middle',
    });
  });

  footer(s, 9, true);
}

// ── SLIDE 10 — FAST OVERVIEW ──────────────────────────────────────────────────
// Style: orange bg, 4 giant letters + descriptions
{
  const s = pptx.addSlide();
  s.background = { color: C.orange };
  logoWhiteOnOrange(s);

  s.addText('Phương Pháp Học F-A-S-T', {
    x: 0.5, y: 0.28, w: 11, h: 0.52,
    fontFace: F, fontSize: 26, bold: true, color: C.white,
  });
  s.addText('4 nguyên tắc biến mọi bài học thành thay đổi thực sự', {
    x: 0.5, y: 0.82, w: 10, h: 0.35,
    fontFace: F, fontSize: 13, color: 'FFD4B8',
  });

  const fast = [
    { letter: 'F', word: 'FORGET', sub: 'Quên điều\nđã biết' },
    { letter: 'A', word: 'ACTIVE', sub: 'Chủ động\nghi chép' },
    { letter: 'S', word: 'STATE', sub: 'Trạng thái\ncảm xúc cao' },
    { letter: 'T', word: 'TEACH', sub: 'Dạy lại\nngười khác' },
  ];

  const cw = 2.88, topY = 1.45, ch = 4.55, startX = 0.38, gap = 0.2;
  fast.forEach((f, i) => {
    const x = startX + i * (cw + gap);
    whiteCard(s, x, topY, cw, ch);
    // Giant letter
    s.addText(f.letter, {
      x, y: topY + 0.2, w: cw, h: 1.55,
      fontFace: F, fontSize: 80, bold: true, color: C.orange, align: 'center', valign: 'middle',
    });
    s.addText(f.word, {
      x: x + 0.1, y: topY + 1.85, w: cw - 0.2, h: 0.42,
      fontFace: F, fontSize: 13, bold: true, color: C.purple, align: 'center',
    });
    s.addShape(pptx.ShapeType.rect, {
      x: x + cw / 2 - 0.5, y: topY + 2.32, w: 1.0, h: 0.04,
      fill: { color: 'E2E8F0' }, line: { type: 'none' },
    });
    s.addText(f.sub, {
      x: x + 0.1, y: topY + 2.45, w: cw - 0.2, h: 0.85,
      fontFace: F, fontSize: 11.5, color: C.gray, align: 'center',
    });
    circlePurple(s, String(i + 1), x + cw - 0.46, topY + 0.28, 0.22);
  });

  footer(s, 10, false);
}

// ── SLIDE 11 — F: FORGET ──────────────────────────────────────────────────────
{
  const s = pptx.addSlide();
  s.background = { color: C.white };
  logo(s);

  // Left giant letter block
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.35, y: 0.85, w: 4.5, h: 5.9,
    fill: { color: C.orange }, line: { type: 'none' }, rectRadius: 0.2,
  });
  s.addText('F', {
    x: 0.35, y: 0.85, w: 4.5, h: 3.2,
    fontFace: F, fontSize: 180, bold: true, color: C.white, align: 'center', valign: 'middle',
  });
  s.addText('FORGET', {
    x: 0.35, y: 3.8, w: 4.5, h: 0.6,
    fontFace: F, fontSize: 22, bold: true, color: 'FFEDD5', align: 'center',
  });
  s.addText('Quên điều đã biết', {
    x: 0.35, y: 4.45, w: 4.5, h: 0.4,
    fontFace: F, fontSize: 14, color: 'FFD4B8', align: 'center',
  });
  // Step number
  circlePurple(s, '1', 0.35 + 4.5 / 2, 0.85 + 0.36, 0.3);

  // Right content
  s.addText('F — FORGET', {
    x: 5.3, y: 0.95, w: 7.5, h: 0.5,
    fontFace: F, fontSize: 22, bold: true, color: C.orange,
  });
  s.addText('Quên những gì bạn đã biết — để có chỗ cho điều mới', {
    x: 5.3, y: 1.5, w: 7.5, h: 0.38,
    fontFace: F, fontSize: 13, color: C.gray,
  });

  const fItems = [
    { title: 'Quên giới hạn của bạn', desc: '"Tôi không giỏi cái này" — xóa bỏ ngay. Giới hạn chỉ là niềm tin cũ.' },
    { title: 'Quên những gì đã biết', desc: 'Cốc nước đầy không nhận thêm được. Mở lòng với góc nhìn mới.' },
    { title: 'Quên nỗi sợ thất bại', desc: 'Bên kia nỗi sợ là tự do. Không thất bại = không học được gì.' },
  ];
  fItems.forEach((it, i) => {
    s.addShape(pptx.ShapeType.roundRect, {
      x: 5.3, y: 2.05 + i * 1.45, w: 7.55, h: 1.25,
      fill: { color: 'FFF7F0' }, line: { color: 'FED7AA', width: 0.5 }, rectRadius: 0.12,
    });
    s.addShape(pptx.ShapeType.ellipse, {
      x: 5.5, y: 2.25 + i * 1.45, w: 0.3, h: 0.3,
      fill: { color: C.orange }, line: { type: 'none' },
    });
    s.addText(it.title, {
      x: 5.95, y: 2.2 + i * 1.45, w: 6.7, h: 0.38,
      fontFace: F, fontSize: 13, bold: true, color: C.dark,
    });
    s.addText(it.desc, {
      x: 5.95, y: 2.6 + i * 1.45, w: 6.7, h: 0.55,
      fontFace: F, fontSize: 11.5, color: C.gray,
    });
  });

  footer(s, 11, true);
}

// ── SLIDE 12 — A: ACTIVE ──────────────────────────────────────────────────────
{
  const s = pptx.addSlide();
  s.background = { color: C.white };
  logo(s);

  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.35, y: 0.85, w: 4.5, h: 5.9,
    fill: { color: C.purple }, line: { type: 'none' }, rectRadius: 0.2,
  });
  s.addText('A', {
    x: 0.35, y: 0.85, w: 4.5, h: 3.2,
    fontFace: F, fontSize: 180, bold: true, color: C.white, align: 'center', valign: 'middle',
  });
  s.addText('ACTIVE', {
    x: 0.35, y: 3.8, w: 4.5, h: 0.6,
    fontFace: F, fontSize: 22, bold: true, color: 'DDD6FE', align: 'center',
  });
  s.addText('Chủ động học tập', {
    x: 0.35, y: 4.45, w: 4.5, h: 0.4,
    fontFace: F, fontSize: 14, color: 'C4B5FD', align: 'center',
  });
  circlePurple(s, '2', 0.35 + 4.5 / 2, 0.85 + 0.36, 0.3);

  s.addText('A — ACTIVE', {
    x: 5.3, y: 0.95, w: 7.5, h: 0.5,
    fontFace: F, fontSize: 22, bold: true, color: C.purple,
  });
  s.addText('Học chủ động — không phải ngồi nghe thụ động', {
    x: 5.3, y: 1.5, w: 7.5, h: 0.38,
    fontFace: F, fontSize: 13, color: C.gray,
  });

  const aItems = [
    { title: 'Ghi chép tích cực', desc: 'Viết tay > đánh máy. Tóm tắt theo ngôn ngữ của bạn, không copy nguyên.' },
    { title: 'Đặt câu hỏi liên tục', desc: '"Tôi có thể áp dụng điều này vào đâu?" — câu hỏi kích hoạt não bộ.' },
    { title: 'Thực hành ngay hôm đó', desc: 'Kiến thức chưa dùng = kiến thức chưa học. Làm ngay — đừng để qua đêm.' },
  ];
  aItems.forEach((it, i) => {
    s.addShape(pptx.ShapeType.roundRect, {
      x: 5.3, y: 2.05 + i * 1.45, w: 7.55, h: 1.25,
      fill: { color: 'F5F3FF' }, line: { color: 'DDD6FE', width: 0.5 }, rectRadius: 0.12,
    });
    s.addShape(pptx.ShapeType.ellipse, {
      x: 5.5, y: 2.25 + i * 1.45, w: 0.3, h: 0.3,
      fill: { color: C.purple }, line: { type: 'none' },
    });
    s.addText(it.title, {
      x: 5.95, y: 2.2 + i * 1.45, w: 6.7, h: 0.38,
      fontFace: F, fontSize: 13, bold: true, color: C.dark,
    });
    s.addText(it.desc, {
      x: 5.95, y: 2.6 + i * 1.45, w: 6.7, h: 0.55,
      fontFace: F, fontSize: 11.5, color: C.gray,
    });
  });

  footer(s, 12, true);
}

// ── SLIDE 13 — S: STATE ───────────────────────────────────────────────────────
{
  const s = pptx.addSlide();
  s.background = { color: C.white };
  logo(s);

  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.35, y: 0.85, w: 4.5, h: 5.9,
    fill: { color: '0D9488' }, line: { type: 'none' }, rectRadius: 0.2,
  });
  s.addText('S', {
    x: 0.35, y: 0.85, w: 4.5, h: 3.2,
    fontFace: F, fontSize: 180, bold: true, color: C.white, align: 'center', valign: 'middle',
  });
  s.addText('STATE', {
    x: 0.35, y: 3.8, w: 4.5, h: 0.6,
    fontFace: F, fontSize: 22, bold: true, color: 'CCFBF1', align: 'center',
  });
  s.addText('Trạng thái cảm xúc', {
    x: 0.35, y: 4.45, w: 4.5, h: 0.4,
    fontFace: F, fontSize: 14, color: '99F6E4', align: 'center',
  });
  s.addShape(pptx.ShapeType.ellipse, {
    x: 0.35 + 4.5 / 2 - 0.3, y: 0.85 + 0.06, w: 0.6, h: 0.6,
    fill: { color: C.orange }, line: { type: 'none' },
  });
  s.addText('3', {
    x: 0.35 + 4.5 / 2 - 0.3, y: 0.85 + 0.06, w: 0.6, h: 0.6,
    fontFace: F, fontSize: 14, bold: true, color: C.white, align: 'center', valign: 'middle',
  });

  s.addText('S — STATE', {
    x: 5.3, y: 0.95, w: 7.5, h: 0.5,
    fontFace: F, fontSize: 22, bold: true, color: '0D9488',
  });
  s.addText('Cảm xúc + Kiến thức = Trí nhớ sâu và bền vững', {
    x: 5.3, y: 1.5, w: 7.5, h: 0.38,
    fontFace: F, fontSize: 13, color: C.gray,
  });

  // Formula visual
  s.addShape(pptx.ShapeType.roundRect, {
    x: 5.3, y: 2.05, w: 7.55, h: 1.1,
    fill: { color: 'F0FDFA' }, line: { color: '99F6E4', width: 1 }, rectRadius: 0.12,
  });
  s.addText('Cảm xúc cao  ✕  Kiến thức tốt  =  Trí nhớ sâu bền 🧠', {
    x: 5.3, y: 2.05, w: 7.55, h: 1.1,
    fontFace: F, fontSize: 14, bold: true, color: '0F766E', align: 'center', valign: 'middle',
  });

  const sItems = [
    { title: 'Tạo năng lượng trước khi học', desc: 'Đứng dậy, vươn vai, hít thở sâu. Não bộ học tốt nhất khi cơ thể tỉnh táo.' },
    { title: 'Học trong trạng thái hứng khởi', desc: 'Bỏ điện thoại, tắt thông báo. 20 phút tập trung = tốt hơn 2 tiếng xao nhãng.' },
  ];
  sItems.forEach((it, i) => {
    s.addShape(pptx.ShapeType.roundRect, {
      x: 5.3, y: 3.35 + i * 1.45, w: 7.55, h: 1.25,
      fill: { color: 'F0FDFA' }, line: { color: '99F6E4', width: 0.5 }, rectRadius: 0.12,
    });
    s.addShape(pptx.ShapeType.ellipse, {
      x: 5.5, y: 3.55 + i * 1.45, w: 0.3, h: 0.3,
      fill: { color: '0D9488' }, line: { type: 'none' },
    });
    s.addText(it.title, {
      x: 5.95, y: 3.5 + i * 1.45, w: 6.7, h: 0.38,
      fontFace: F, fontSize: 13, bold: true, color: C.dark,
    });
    s.addText(it.desc, {
      x: 5.95, y: 3.88 + i * 1.45, w: 6.7, h: 0.55,
      fontFace: F, fontSize: 11.5, color: C.gray,
    });
  });

  footer(s, 13, true);
}

// ── SLIDE 14 — T: TEACH ──────────────────────────────────────────────────────
{
  const s = pptx.addSlide();
  s.background = { color: C.white };
  logo(s);

  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.35, y: 0.85, w: 4.5, h: 5.9,
    fill: { color: C.orangeDeep }, line: { type: 'none' }, rectRadius: 0.2,
  });
  s.addText('T', {
    x: 0.35, y: 0.85, w: 4.5, h: 3.2,
    fontFace: F, fontSize: 180, bold: true, color: C.white, align: 'center', valign: 'middle',
  });
  s.addText('TEACH', {
    x: 0.35, y: 3.8, w: 4.5, h: 0.6,
    fontFace: F, fontSize: 22, bold: true, color: 'FFEDD5', align: 'center',
  });
  s.addText('Dạy lại — chia sẻ', {
    x: 0.35, y: 4.45, w: 4.5, h: 0.4,
    fontFace: F, fontSize: 14, color: 'FED7AA', align: 'center',
  });
  s.addShape(pptx.ShapeType.ellipse, {
    x: 0.35 + 4.5 / 2 - 0.3, y: 0.85 + 0.06, w: 0.6, h: 0.6,
    fill: { color: C.purple }, line: { type: 'none' },
  });
  s.addText('4', {
    x: 0.35 + 4.5 / 2 - 0.3, y: 0.85 + 0.06, w: 0.6, h: 0.6,
    fontFace: F, fontSize: 14, bold: true, color: C.white, align: 'center', valign: 'middle',
  });

  s.addText('T — TEACH', {
    x: 5.3, y: 0.95, w: 7.5, h: 0.5,
    fontFace: F, fontSize: 22, bold: true, color: C.orangeDeep,
  });
  s.addText('Khi bạn dạy được — bạn mới thực sự hiểu', {
    x: 5.3, y: 1.5, w: 7.5, h: 0.38,
    fontFace: F, fontSize: 13, color: C.gray,
  });

  // Cycle arrows
  const cycleItems = ['Học', 'Hiểu sâu', 'Dạy lại', 'Ghi nhớ 90%'];
  const cx2 = 9.0, cy2 = 3.7, r2 = 1.5;
  cycleItems.forEach((ct, i) => {
    const angle = (i * 90 - 45) * Math.PI / 180;
    const bx = cx2 + r2 * Math.cos(angle) - 0.9;
    const by = cy2 + r2 * Math.sin(angle) - 0.22;
    s.addShape(pptx.ShapeType.roundRect, {
      x: bx, y: by, w: 1.8, h: 0.44,
      fill: { color: i === 3 ? C.orange : C.orangeLight },
      line: { color: 'FED7AA', width: 0.5 }, rectRadius: 0.08,
    });
    s.addText(ct, {
      x: bx, y: by, w: 1.8, h: 0.44,
      fontFace: F, fontSize: 12, bold: true,
      color: i === 3 ? C.white : C.orangeDeep,
      align: 'center', valign: 'middle',
    });
  });
  // Center circle
  s.addShape(pptx.ShapeType.ellipse, {
    x: cx2 - 0.55, y: cy2 - 0.45, w: 1.1, h: 0.9,
    fill: { color: 'FFF7F0' }, line: { color: C.orange, width: 1 },
  });
  s.addText('🔄', { x: cx2 - 0.55, y: cy2 - 0.45, w: 1.1, h: 0.9, fontSize: 20, align: 'center', valign: 'middle' });

  const tItems = [
    { title: 'Chia sẻ lên mạng xã hội', desc: 'Đăng bài tóm tắt bài học. Cộng đồng phản hồi = bạn học thêm.' },
    { title: 'Kể cho 1 người thân nghe', desc: 'Giải thích bằng ngôn ngữ đơn giản = bạn thực sự hiểu bài.' },
  ];
  tItems.forEach((it, i) => {
    s.addShape(pptx.ShapeType.roundRect, {
      x: 5.3, y: 2.05 + i * 1.45, w: 3.3, h: 1.25,
      fill: { color: 'FFF7F0' }, line: { color: 'FED7AA', width: 0.5 }, rectRadius: 0.12,
    });
    s.addText(it.title, {
      x: 5.45, y: 2.15 + i * 1.45, w: 3.0, h: 0.38,
      fontFace: F, fontSize: 12, bold: true, color: C.dark,
    });
    s.addText(it.desc, {
      x: 5.45, y: 2.55 + i * 1.45, w: 3.0, h: 0.55,
      fontFace: F, fontSize: 10.5, color: C.gray,
    });
  });

  footer(s, 14, true);
}

// ── SLIDE 15 — BÀI TẬP NGÀY 1 ────────────────────────────────────────────────
// Style: orange bg, 4 task cards
{
  const s = pptx.addSlide();
  s.background = { color: C.orange };
  logoWhiteOnOrange(s);

  s.addText('Bài Tập Ngày 1', {
    x: 0.5, y: 0.28, w: 11, h: 0.52,
    fontFace: F, fontSize: 26, bold: true, color: C.white,
  });
  s.addText('4 hành động — làm ngay hôm nay trước khi đi ngủ', {
    x: 0.5, y: 0.82, w: 10, h: 0.35,
    fontFace: F, fontSize: 13, color: 'FFD4B8',
  });

  const tasks = [
    { n: '01', title: 'VIẾT LÝ DO', desc: 'Viết ra 3 lý do anh chị tham gia chương trình này.\nLý do càng cụ thể — động lực càng bền.' },
    { n: '02', title: 'CAM KẾT 21 NGÀY', desc: 'Viết câu cam kết: "Tôi cam kết dành 20 phút mỗi ngày trong 21 ngày liên tục."\nKý tên, chụp ảnh lưu lại.' },
    { n: '03', title: 'CHIA SẺ', desc: 'Post lên group hoặc nhắn cho 1 người bạn:\n"Tôi vừa bắt đầu hành trình 21 ngày thay đổi bản thân."' },
    { n: '04', title: 'CHUẨN BỊ NGÀY 2', desc: 'Đặt báo thức cho khung giờ học ngày mai.\nChuẩn bị sổ ghi chép + bút sẵn sàng.' },
  ];

  const cw = 2.88, ch = 4.45, startX = 0.38, topY = 1.42, gap = 0.2;
  tasks.forEach((t, i) => {
    const x = startX + i * (cw + gap);
    whiteCard(s, x, topY, cw, ch);
    circlePurple(s, t.n, x + cw / 2, topY + 0.5, 0.36);
    s.addText(t.title, {
      x: x + 0.12, y: topY + 1.0, w: cw - 0.24, h: 0.45,
      fontFace: F, fontSize: 12, bold: true, color: C.dark, align: 'center',
    });
    s.addText(t.desc, {
      x: x + 0.15, y: topY + 1.55, w: cw - 0.3, h: 2.55,
      fontFace: F, fontSize: 10.5, color: C.gray, align: 'center', valign: 'top',
    });
    // Checkbox
    s.addShape(pptx.ShapeType.roundRect, {
      x: x + cw / 2 - 0.5, y: topY + ch - 0.55, w: 1.0, h: 0.38,
      fill: { color: C.orange }, line: { type: 'none' }, rectRadius: 0.06,
    });
    s.addText('☐  Xong', {
      x: x + cw / 2 - 0.5, y: topY + ch - 0.55, w: 1.0, h: 0.38,
      fontFace: F, fontSize: 10, bold: true, color: C.white, align: 'center', valign: 'middle',
    });
  });

  footer(s, 15, false);
}

// ── SLIDE 16 — THÔNG ĐIỆP KẾT ────────────────────────────────────────────────
// Style: full dark with gold quote + orange closing
{
  const s = pptx.addSlide();
  s.background = { color: '0F172A' };

  // Left vertical orange bar
  s.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: 0.18, h: H,
    fill: { color: C.orange }, line: { type: 'none' },
  });

  // Decorative circles
  s.addShape(pptx.ShapeType.ellipse, {
    x: 9.5, y: -0.5, w: 5.0, h: 5.0,
    fill: { color: '1E293B' }, line: { type: 'none' },
  });
  s.addShape(pptx.ShapeType.ellipse, {
    x: 10.5, y: 4.0, w: 3.5, h: 3.5,
    fill: { color: '172035' }, line: { type: 'none' },
  });

  s.addText('"Bạn không cần hoàn hảo\nChỉ cần BẮT ĐẦU"', {
    x: 0.6, y: 1.1, w: 9.5, h: 2.2,
    fontFace: F, fontSize: 38, bold: true, color: C.orange,
    lineSpacingMultiple: 1.3,
  });

  s.addShape(pptx.ShapeType.rect, {
    x: 0.6, y: 3.45, w: 1.8, h: 0.05,
    fill: { color: C.orange }, line: { type: 'none' },
  });

  s.addText('Hành trình ngàn dặm bắt đầu từ một bước chân.\nBước đầu tiên của anh chị — chính là hôm nay.', {
    x: 0.6, y: 3.65, w: 9.5, h: 0.85,
    fontFace: F, fontSize: 15, color: '94A3B8', lineSpacingMultiple: 1.4,
  });

  // Next session teaser
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 4.75, w: 7.5, h: 0.9,
    fill: { color: '1E293B' }, line: { color: '334155', width: 0.5 }, rectRadius: 0.12,
  });
  s.addText('Ngày 2 →  Sức mạnh của Tư duy phát triển  |  Hẹn gặp lại anh chị!', {
    x: 0.6, y: 4.75, w: 7.5, h: 0.9,
    fontFace: F, fontSize: 13, color: C.white, align: 'center', valign: 'middle',
  });

  s.addText('SkillsBridge', {
    x: W - 2.1, y: 0.2, w: 1.9, h: 0.32,
    fontFace: F, fontSize: 13, bold: true, color: 'CBD5E1', align: 'right',
  });
  s.addText('Trịnh Hoàng Thanh  |  0343 575 678', {
    x: 0.6, y: H - 0.38, w: 6, h: 0.28,
    fontFace: F, fontSize: 9, color: '475569',
  });
  s.addText('16', {
    x: W - 0.6, y: H - 0.38, w: 0.4, h: 0.28,
    fontFace: F, fontSize: 9, color: '475569', align: 'right',
  });
}

// ── SAVE ─────────────────────────────────────────────────────────────────────
const outPath = '/Users/trinhhoanthanh/Downloads/AI Agent Kit Pro Premium - v2.4/21-Ngay-Script-Ngay1-KickOff-Trinh-Hoang-Thanh.pptx';

pptx.writeFile({ fileName: outPath })
  .then(() => console.log('✅ DONE: ' + outPath))
  .catch(e => { console.error('❌', e); process.exit(1); });
