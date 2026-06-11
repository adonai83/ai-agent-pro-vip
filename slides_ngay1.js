const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.title = "21 Ngày - Đánh Thức Con Người Phi Thường - Ngày 1 Kick-off";
pres.author = "Trịnh Hoàng Thanh";

// ── Palette ──────────────────────────────────────────────────────────────────
const C = {
  darkBg:   "0F172A",   // deep navy — cover/section slides
  midBg:    "1E1B4B",   // deep indigo
  lightBg:  "FFFFFF",   // white content slides
  offWhite: "F8FAFC",   // off-white body
  gold:     "F59E0B",   // amber/gold accent
  goldDark: "D97706",
  purple:   "7C3AED",   // purple
  purpleL:  "EDE9FE",   // light purple
  white:    "FFFFFF",
  muted:    "94A3B8",
  dark:     "1E293B",
  teal:     "0D9488",
};

const makeShadow = () => ({ type: "outer", blur: 10, offset: 3, angle: 135, color: "000000", opacity: 0.18 });

// ── Helpers ──────────────────────────────────────────────────────────────────
function addFooter(slide) {
  slide.addText("Trịnh Hoàng Thanh  |  0343 575 678", {
    x: 0, y: 5.3, w: 10, h: 0.28,
    fontSize: 8, color: "64748B", align: "center", fontFace: "Calibri",
  });
}

function addSlideNum(slide, num, total) {
  slide.addText(`${num} / ${total}`, {
    x: 8.8, y: 5.3, w: 1, h: 0.28,
    fontSize: 8, color: "64748B", align: "right", fontFace: "Calibri",
  });
}

function addTag(slide, txt, x, y, bg, fg) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x, y, w: 1.6, h: 0.32, fill: { color: bg }, rectRadius: 0.08, line: { color: bg },
  });
  slide.addText(txt, {
    x, y, w: 1.6, h: 0.32, fontSize: 9, bold: true, color: fg,
    align: "center", valign: "middle", fontFace: "Calibri",
  });
}

const TOTAL = 8;

// ════════════════════════════════════════════════════════════════════════════
// SLIDE 1 — COVER
// ════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.darkBg };

  // Decorative circles
  s.addShape(pres.shapes.OVAL, { x: -0.8, y: -0.8, w: 3.5, h: 3.5, fill: { color: C.purple, transparency: 82 }, line: { color: C.purple, transparency: 82 } });
  s.addShape(pres.shapes.OVAL, { x: 7.8, y: 3.5, w: 3, h: 3, fill: { color: C.gold, transparency: 88 }, line: { color: C.gold, transparency: 88 } });
  s.addShape(pres.shapes.OVAL, { x: 8.5, y: 0.2, w: 1.8, h: 1.8, fill: { color: C.purple, transparency: 80 }, line: { color: C.purple, transparency: 80 } });

  // Gold top line accent
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 1.05, w: 1.2, h: 0.05, fill: { color: C.gold }, line: { color: C.gold } });

  // "NGÀY 1 · KICK-OFF" tag
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 0.7, w: 2.2, h: 0.3, fill: { color: C.purple }, line: { color: C.purple } });
  s.addText("NGÀY 1  ·  KICK-OFF", {
    x: 0.6, y: 0.7, w: 2.2, h: 0.3,
    fontSize: 9, bold: true, color: C.white, fontFace: "Calibri",
    align: "center", valign: "middle", charSpacing: 1.5,
  });

  // Main title
  s.addText("ĐÁNH THỨC", {
    x: 0.55, y: 1.15, w: 8.5, h: 1.0,
    fontSize: 56, bold: true, color: C.white, fontFace: "Calibri",
    align: "left", charSpacing: 2,
  });
  s.addText("CON NGƯỜI PHI THƯỜNG", {
    x: 0.55, y: 2.1, w: 9, h: 0.85,
    fontSize: 38, bold: true, color: C.gold, fontFace: "Calibri",
    align: "left", charSpacing: 1,
  });
  s.addText("BÊN TRONG BẠN", {
    x: 0.55, y: 2.88, w: 7, h: 0.65,
    fontSize: 28, bold: false, color: "CBD5E1", fontFace: "Calibri",
    align: "left",
  });

  // Sub info
  s.addText("Chương trình 21 ngày thay đổi bản thân", {
    x: 0.55, y: 3.7, w: 6, h: 0.35,
    fontSize: 13, color: "94A3B8", fontFace: "Calibri", align: "left",
  });

  // Author strip
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.1, w: 10, h: 0.525, fill: { color: C.purple, transparency: 55 }, line: { color: C.purple, transparency: 55 } });
  s.addText("Trịnh Hoàng Thanh  |  0343 575 678", {
    x: 0, y: 5.1, w: 10, h: 0.525,
    fontSize: 10, color: "CBD5E1", align: "center", valign: "middle", fontFace: "Calibri",
  });
}

// ════════════════════════════════════════════════════════════════════════════
// SLIDE 2 — CHÀO MỪNG
// ════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.lightBg };

  // Left accent bar
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.08, h: 5.625, fill: { color: C.purple }, line: { color: C.purple } });

  // Title area
  s.addText("👋  Chào Mừng!", {
    x: 0.3, y: 0.4, w: 9, h: 0.7,
    fontSize: 34, bold: true, color: C.dark, fontFace: "Calibri",
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 1.05, w: 9.4, h: 0.04, fill: { color: "E2E8F0" }, line: { color: "E2E8F0" } });

  // Intro text
  s.addText("Chào mừng bạn đã đến với một chương trình vô cùng đặc biệt:", {
    x: 0.3, y: 1.2, w: 9, h: 0.4,
    fontSize: 14, color: "475569", fontFace: "Calibri",
  });

  // Program name box
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 1.65, w: 9.4, h: 1.0, fill: { color: C.midBg }, line: { color: C.midBg }, shadow: makeShadow() });
  s.addText("ĐÁNH THỨC CON NGƯỜI PHI THƯỜNG\nBÊN TRONG BẠN", {
    x: 0.3, y: 1.65, w: 9.4, h: 1.0,
    fontSize: 22, bold: true, color: C.gold, fontFace: "Calibri",
    align: "center", valign: "middle",
  });

  // 5 change pillars — icon cards
  const pillars = [
    { icon: "💭", label: "Suy nghĩ" },
    { icon: "🎯", label: "Hành động" },
    { icon: "🔄", label: "Thói quen" },
    { icon: "🧠", label: "Tính cách" },
    { icon: "🚀", label: "Cuộc đời" },
  ];
  const cardW = 1.74;
  const cardColors = [C.purple, C.teal, "0369A1", C.goldDark, "DC2626"];

  s.addText("Chương trình giúp bạn thay đổi:", {
    x: 0.3, y: 2.78, w: 9, h: 0.35,
    fontSize: 12, color: "64748B", fontFace: "Calibri", bold: true,
  });

  pillars.forEach((p, i) => {
    const x = 0.3 + i * (cardW + 0.075);
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: 3.15, w: cardW, h: 1.6,
      fill: { color: C.offWhite }, line: { color: "E2E8F0" },
      shadow: makeShadow(),
    });
    s.addShape(pres.shapes.RECTANGLE, { x, y: 3.15, w: cardW, h: 0.06, fill: { color: cardColors[i] }, line: { color: cardColors[i] } });
    s.addText(p.icon, { x, y: 3.28, w: cardW, h: 0.65, fontSize: 28, align: "center" });
    s.addText(p.label, {
      x, y: 3.98, w: cardW, h: 0.52,
      fontSize: 13, bold: true, color: C.dark, fontFace: "Calibri", align: "center",
    });
    if (i < pillars.length - 1) {
      s.addText("→", { x: x + cardW + 0.005, y: 3.7, w: 0.07, h: 0.4, fontSize: 14, color: "94A3B8", align: "center" });
    }
  });

  addFooter(s); addSlideNum(s, 2, TOTAL);
}

// ════════════════════════════════════════════════════════════════════════════
// SLIDE 3 — NGUYÊN LÝ VÀNG
// ════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.midBg };

  // Decorative shapes
  s.addShape(pres.shapes.OVAL, { x: 7.5, y: -0.5, w: 3.5, h: 3.5, fill: { color: C.gold, transparency: 90 }, line: { color: C.gold, transparency: 90 } });

  s.addText("🔗  Nguyên Lý Vàng Của Sự Thay Đổi", {
    x: 0.5, y: 0.3, w: 9, h: 0.65,
    fontSize: 28, bold: true, color: C.white, fontFace: "Calibri",
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 0.94, w: 3.5, h: 0.04, fill: { color: C.gold }, line: { color: C.gold } });

  // Chain
  const chain = [
    { icon: "💭", label: "Suy nghĩ",   sub: "Hạt giống",    color: "7C3AED" },
    { icon: "🎯", label: "Hành động",  sub: "Gốc rễ",       color: "0369A1" },
    { icon: "🔄", label: "Thói quen",  sub: "Thân cây",     color: "0D9488" },
    { icon: "🧠", label: "Tính cách",  sub: "Cành lá",      color: "D97706" },
    { icon: "🌟", label: "Số phận",    sub: "Quả ngọt",     color: "DC2626" },
  ];

  const boxW = 1.62;
  chain.forEach((c, i) => {
    const x = 0.4 + i * (boxW + 0.32);
    // Card
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: 1.15, w: boxW, h: 2.5,
      fill: { color: "1E293B" }, line: { color: c.color },
      shadow: makeShadow(),
    });
    // Top color bar
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.15, w: boxW, h: 0.07, fill: { color: c.color }, line: { color: c.color } });
    // Icon
    s.addText(c.icon, { x, y: 1.3, w: boxW, h: 0.8, fontSize: 30, align: "center" });
    // Label
    s.addText(c.label, {
      x, y: 2.18, w: boxW, h: 0.42,
      fontSize: 15, bold: true, color: C.white, fontFace: "Calibri", align: "center",
    });
    // Sub
    s.addText(c.sub, {
      x, y: 2.62, w: boxW, h: 0.32,
      fontSize: 10, color: "94A3B8", fontFace: "Calibri", align: "center",
    });
    // Arrow
    if (i < chain.length - 1) {
      s.addText("→", { x: x + boxW + 0.04, y: 2.1, w: 0.26, h: 0.5, fontSize: 20, color: C.gold, align: "center", bold: true });
    }
  });

  // Result box
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.4, y: 3.82, w: 9.2, h: 0.9,
    fill: { color: C.gold, transparency: 88 }, line: { color: C.gold },
  });
  s.addText("✨  Thay đổi suy nghĩ  →  Thay đổi cuộc đời", {
    x: 0.4, y: 3.82, w: 9.2, h: 0.9,
    fontSize: 17, bold: true, color: C.gold, fontFace: "Calibri",
    align: "center", valign: "middle",
  });

  addFooter(s); addSlideNum(s, 3, TOTAL);
}

// ════════════════════════════════════════════════════════════════════════════
// SLIDE 4 — CÂU HỎI QUAN TRỌNG (2 người, 1 sách)
// ════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.lightBg };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.08, h: 5.625, fill: { color: C.gold }, line: { color: C.gold } });

  s.addText("❓  Câu Hỏi Quan Trọng", {
    x: 0.3, y: 0.3, w: 9, h: 0.65,
    fontSize: 32, bold: true, color: C.dark, fontFace: "Calibri",
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 0.92, w: 9.4, h: 0.04, fill: { color: "E2E8F0" }, line: { color: "E2E8F0" } });

  // Scenario
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 1.05, w: 9.4, h: 0.65, fill: { color: "FEF3C7" }, line: { color: "FDE68A" } });
  s.addText("Hai người cùng học một chương trình, đọc cùng một cuốn sách…  Tại sao kết quả lại khác nhau?", {
    x: 0.4, y: 1.05, w: 9.2, h: 0.65,
    fontSize: 13, color: "92400E", fontFace: "Calibri", valign: "middle", italic: true,
  });

  // 2 columns
  // Person 1 — success
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.3, y: 1.85, w: 4.45, h: 2.4,
    fill: { color: "F0FDF4" }, line: { color: "86EFAC" }, shadow: makeShadow(),
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 1.85, w: 4.45, h: 0.07, fill: { color: "16A34A" }, line: { color: "16A34A" } });
  s.addText("👤  Người Thứ Nhất", {
    x: 0.4, y: 1.98, w: 4.2, h: 0.42,
    fontSize: 15, bold: true, color: "15803D", fontFace: "Calibri",
  });
  const p1 = ["✅  Vận dụng kiến thức vào thực tế", "✅  Kiếm được nhiều tiền hơn", "✅  Trở nên thịnh vượng & giàu có", "✅  Cuộc đời thay đổi tích cực"];
  p1.forEach((t, i) => {
    s.addText(t, {
      x: 0.5, y: 2.45 + i * 0.42, w: 4.1, h: 0.38,
      fontSize: 12, color: "166534", fontFace: "Calibri",
    });
  });

  // Person 2 — struggle
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.25, y: 1.85, w: 4.45, h: 2.4,
    fill: { color: "FFF1F2" }, line: { color: "FCA5A5" }, shadow: makeShadow(),
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 5.25, y: 1.85, w: 4.45, h: 0.07, fill: { color: "DC2626" }, line: { color: "DC2626" } });
  s.addText("👤  Người Thứ Hai", {
    x: 5.35, y: 1.98, w: 4.2, h: 0.42,
    fontSize: 15, bold: true, color: "B91C1C", fontFace: "Calibri",
  });
  const p2 = ["❌  Không có gì xảy ra", "❌  Cảm thấy mọi thứ khó khăn", "❌  Mông lung, trắc trở", "❌  Cuộc đời không thay đổi"];
  p2.forEach((t, i) => {
    s.addText(t, {
      x: 5.4, y: 2.45 + i * 0.42, w: 4.1, h: 0.38,
      fontSize: 12, color: "991B1B", fontFace: "Calibri",
    });
  });

  // VS circle
  s.addShape(pres.shapes.OVAL, { x: 4.6, y: 2.45, w: 0.8, h: 0.8, fill: { color: C.dark }, line: { color: C.dark } });
  s.addText("VS", { x: 4.6, y: 2.45, w: 0.8, h: 0.8, fontSize: 13, bold: true, color: C.white, align: "center", valign: "middle" });

  // Bottom note: NOT the book
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 4.35, w: 9.4, h: 0.75, fill: { color: "F1F5F9" }, line: { color: "CBD5E1" } });
  s.addText("→  Cuốn sách không sai · Chương trình không sai · Người thầy không sai\n→  Sự khác biệt nằm ở BÊN TRONG MỖI NGƯỜI", {
    x: 0.4, y: 4.35, w: 9.2, h: 0.75,
    fontSize: 12, color: C.dark, fontFace: "Calibri", valign: "middle",
  });

  addFooter(s); addSlideNum(s, 4, TOTAL);
}

// ════════════════════════════════════════════════════════════════════════════
// SLIDE 5 — CHÌA KHOÁ THÀNH CÔNG
// ════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.darkBg };

  s.addShape(pres.shapes.OVAL, { x: -1, y: 3, w: 4, h: 4, fill: { color: C.purple, transparency: 85 }, line: { color: C.purple, transparency: 85 } });
  s.addShape(pres.shapes.OVAL, { x: 8, y: -1, w: 3.5, h: 3.5, fill: { color: C.gold, transparency: 88 }, line: { color: C.gold, transparency: 88 } });

  s.addText("🎯  Chìa Khoá Thành Công", {
    x: 0.5, y: 0.3, w: 9, h: 0.65,
    fontSize: 30, bold: true, color: C.white, fontFace: "Calibri",
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 0.93, w: 3.5, h: 0.04, fill: { color: C.gold }, line: { color: C.gold } });

  // Key visual - large key icon placeholder
  s.addText("🔑", { x: 4.2, y: 0.9, w: 1.5, h: 1.5, fontSize: 60, align: "center" });

  // 4 factors
  const factors = [
    { icon: "📚", title: "Kiến thức đúng",     sub: "Học từ nguồn đáng tin cậy",     color: "0D9488" },
    { icon: "👨‍🏫", title: "Người thầy đúng",   sub: "Được hướng dẫn bởi người đã làm", color: "0369A1" },
    { icon: "🌏", title: "Môi trường đúng",    sub: "Cộng đồng cùng chí hướng",       color: "7C3AED" },
    { icon: "⭐", title: "Bản thân bạn",        sub: "YẾU TỐ QUYẾT ĐỊNH NHẤT",          color: "F59E0B" },
  ];

  factors.forEach((f, i) => {
    const x = 0.3 + (i % 2) * 4.85;
    const y = 1.38 + Math.floor(i / 2) * 1.5;
    const isLast = i === 3;

    s.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 4.5, h: 1.28,
      fill: { color: isLast ? f.color : "1E293B" },
      line: { color: f.color },
      shadow: makeShadow(),
    });
    // Left accent strip
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.06, h: 1.28, fill: { color: f.color }, line: { color: f.color } });
    s.addText(f.icon, { x: x + 0.12, y: y + 0.22, w: 0.72, h: 0.72, fontSize: 26, align: "center" });
    s.addText(f.title, {
      x: x + 0.9, y: y + 0.2, w: 3.5, h: 0.42,
      fontSize: 15, bold: true, color: isLast ? C.darkBg : C.white, fontFace: "Calibri",
    });
    s.addText(f.sub, {
      x: x + 0.9, y: y + 0.62, w: 3.4, h: 0.42,
      fontSize: 11, color: isLast ? C.darkBg : "94A3B8", fontFace: "Calibri",
    });
    if (isLast) {
      s.addShape(pres.shapes.RECTANGLE, { x: x + 4.44, y, w: 0.06, h: 1.28, fill: { color: C.goldDark }, line: { color: C.goldDark } });
    }
  });

  // Bottom statement
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 4.55, w: 9.4, h: 0.72, fill: { color: C.purple, transparency: 60 }, line: { color: C.purple } });
  s.addText("→  Việc quan trọng nhất: THAY ĐỔI CHÍNH BẢN THÂN MÌNH", {
    x: 0.3, y: 4.55, w: 9.4, h: 0.72,
    fontSize: 14, bold: true, color: C.white, fontFace: "Calibri",
    align: "center", valign: "middle",
  });

  addFooter(s); addSlideNum(s, 5, TOTAL);
}

// ════════════════════════════════════════════════════════════════════════════
// SLIDE 6 — HÀNH ĐỘNG NGÀY 1
// ════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.lightBg };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.08, h: 5.625, fill: { color: C.teal }, line: { color: C.teal } });

  s.addText("🚀  Hành Động Ngày 1", {
    x: 0.3, y: 0.28, w: 9, h: 0.65,
    fontSize: 32, bold: true, color: C.dark, fontFace: "Calibri",
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 0.9, w: 9.4, h: 0.04, fill: { color: "E2E8F0" }, line: { color: "E2E8F0" } });

  // 2 columns: Nhận được + Cần chuẩn bị
  // Left
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 1.05, w: 4.5, h: 0.45, fill: { color: C.teal }, line: { color: C.teal } });
  s.addText("🎁  NHỮNG GÌ BẠN SẼ NHẬN ĐƯỢC", {
    x: 0.3, y: 1.05, w: 4.5, h: 0.45,
    fontSize: 11, bold: true, color: C.white, fontFace: "Calibri",
    align: "center", valign: "middle", charSpacing: 0.5,
  });

  const receives = [
    "📖  Kiến thức & bí quyết từ người thành công",
    "🛠️  Công cụ & kỹ năng thay đổi bản thân",
    "🤝  Sự đồng hành & hỗ trợ 21 ngày",
    "👥  Cộng đồng cùng chí hướng",
    "🧠  Bản quyền tư duy thành công",
  ];
  receives.forEach((r, i) => {
    s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 1.55 + i * 0.62, w: 4.5, h: 0.55, fill: { color: i % 2 === 0 ? C.offWhite : "F1F5F9" }, line: { color: "E2E8F0" } });
    s.addText(r, {
      x: 0.4, y: 1.55 + i * 0.62, w: 4.3, h: 0.55,
      fontSize: 12, color: C.dark, fontFace: "Calibri", valign: "middle",
    });
  });

  // Right
  s.addShape(pres.shapes.RECTANGLE, { x: 5.2, y: 1.05, w: 4.5, h: 0.45, fill: { color: C.purple }, line: { color: C.purple } });
  s.addText("✅  NHỮNG GÌ BẠN CẦN CHUẨN BỊ", {
    x: 5.2, y: 1.05, w: 4.5, h: 0.45,
    fontSize: 11, bold: true, color: C.white, fontFace: "Calibri",
    align: "center", valign: "middle", charSpacing: 0.5,
  });

  const prepares = [
    "📓  Sổ tay + bút để ghi chép",
    "💭  Tâm trí sẵn sàng thay đổi",
    "🎯  Cam kết 21 ngày hoàn thành",
    "⏰  15–30 phút mỗi ngày",
    "🔥  Niềm tin bạn CÓ THỂ thay đổi",
  ];
  prepares.forEach((p, i) => {
    s.addShape(pres.shapes.RECTANGLE, { x: 5.2, y: 1.55 + i * 0.62, w: 4.5, h: 0.55, fill: { color: i % 2 === 0 ? "F5F3FF" : "EDE9FE" }, line: { color: "DDD6FE" } });
    s.addText(p, {
      x: 5.3, y: 1.55 + i * 0.62, w: 4.3, h: 0.55,
      fontSize: 12, color: C.dark, fontFace: "Calibri", valign: "middle",
    });
  });

  addFooter(s); addSlideNum(s, 6, TOTAL);
}

// ════════════════════════════════════════════════════════════════════════════
// SLIDE 7 — LỜI CAM KẾT
// ════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.midBg };

  s.addShape(pres.shapes.OVAL, { x: -0.5, y: -0.5, w: 3, h: 3, fill: { color: C.gold, transparency: 90 }, line: { color: C.gold, transparency: 90 } });
  s.addShape(pres.shapes.OVAL, { x: 8, y: 3.5, w: 3, h: 3, fill: { color: C.purple, transparency: 85 }, line: { color: C.purple, transparency: 85 } });

  s.addText("💫  Lời Cam Kết Của Bạn", {
    x: 0.5, y: 0.28, w: 9, h: 0.65,
    fontSize: 30, bold: true, color: C.white, fontFace: "Calibri",
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 0.9, w: 3.0, h: 0.04, fill: { color: C.gold }, line: { color: C.gold } });

  const commitments = [
    { emoji: "✅", text: "Thay đổi suy nghĩ — mở lòng đón nhận điều mới" },
    { emoji: "✅", text: "Hành động khác đi — không làm cũ mà mong kết quả mới" },
    { emoji: "✅", text: "Kiên trì trong suốt 21 ngày — không bỏ giữa chừng" },
    { emoji: "✅", text: "Áp dụng bài học vào cuộc sống thực tế mỗi ngày" },
  ];

  commitments.forEach((c, i) => {
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.4, y: 1.1 + i * 0.78, w: 9.2, h: 0.68,
      fill: { color: "1E293B" }, line: { color: "334155" },
      shadow: makeShadow(),
    });
    s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 1.1 + i * 0.78, w: 0.06, h: 0.68, fill: { color: C.gold }, line: { color: C.gold } });
    s.addText(c.emoji, { x: 0.5, y: 1.1 + i * 0.78, w: 0.65, h: 0.68, fontSize: 20, align: "center", valign: "middle" });
    s.addText(c.text, {
      x: 1.25, y: 1.1 + i * 0.78, w: 8.2, h: 0.68,
      fontSize: 14, color: C.white, fontFace: "Calibri", valign: "middle",
    });
  });

  // Result
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.4, y: 4.22, w: 9.2, h: 0.88,
    fill: { color: C.gold }, line: { color: C.gold }, shadow: makeShadow(),
  });
  s.addText("→  Bạn sẽ ĐÁNH THỨC được con người phi thường bên trong mình! 🌟", {
    x: 0.4, y: 4.22, w: 9.2, h: 0.88,
    fontSize: 15, bold: true, color: C.darkBg, fontFace: "Calibri",
    align: "center", valign: "middle",
  });

  addFooter(s); addSlideNum(s, 7, TOTAL);
}

// ════════════════════════════════════════════════════════════════════════════
// SLIDE 8 — HẸN GẶP NGÀY MAI (CLOSING)
// ════════════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.darkBg };

  s.addShape(pres.shapes.OVAL, { x: -1, y: -1, w: 5, h: 5, fill: { color: C.purple, transparency: 88 }, line: { color: C.purple, transparency: 88 } });
  s.addShape(pres.shapes.OVAL, { x: 7.5, y: 2.5, w: 4, h: 4, fill: { color: C.gold, transparency: 90 }, line: { color: C.gold, transparency: 90 } });

  s.addText("🌟", { x: 3.5, y: 0.2, w: 3, h: 1.2, fontSize: 56, align: "center" });

  s.addText("Hẹn Gặp Bạn Ở Ngày Mai!", {
    x: 0.5, y: 1.4, w: 9, h: 0.8,
    fontSize: 36, bold: true, color: C.white, fontFace: "Calibri", align: "center",
  });
  s.addText("Ngày 2: Sự Nhất Quán", {
    x: 0.5, y: 2.2, w: 9, h: 0.5,
    fontSize: 18, color: C.gold, fontFace: "Calibri", align: "center",
  });

  // 3 upcoming pillars
  const nexts = ["🔄  Xây dựng thói quen mới", "💪  Phát triển bản thân", "🚀  Đạt được mục tiêu"];
  nexts.forEach((n, i) => {
    s.addShape(pres.shapes.RECTANGLE, {
      x: 1.0 + i * 2.85, y: 2.92, w: 2.6, h: 0.75,
      fill: { color: "1E293B" }, line: { color: "334155" },
    });
    s.addText(n, {
      x: 1.0 + i * 2.85, y: 2.92, w: 2.6, h: 0.75,
      fontSize: 12, color: "CBD5E1", fontFace: "Calibri",
      align: "center", valign: "middle",
    });
  });

  // Day counter
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 3.88, w: 9, h: 0.02, fill: { color: "334155" }, line: { color: "334155" } });
  s.addText("Ngày 1  •  •  •  •  •  •  •  •  •  •  •  •  •  •  •  •  •  •  •  •  Ngày 21", {
    x: 0.5, y: 3.98, w: 9, h: 0.35,
    fontSize: 10, color: "475569", fontFace: "Calibri", align: "center",
  });
  s.addShape(pres.shapes.OVAL, { x: 0.38, y: 3.93, w: 0.22, h: 0.22, fill: { color: C.gold }, line: { color: C.gold } });

  // Author
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.1, w: 10, h: 0.525, fill: { color: C.purple, transparency: 55 }, line: { color: C.purple, transparency: 55 } });
  s.addText("Trịnh Hoàng Thanh  |  0343 575 678  |  21 Ngày Đánh Thức Con Người Phi Thường", {
    x: 0, y: 5.1, w: 10, h: 0.525,
    fontSize: 9.5, color: "CBD5E1", align: "center", valign: "middle", fontFace: "Calibri",
  });
}

// ── Save ──────────────────────────────────────────────────────────────────────
const OUTPUT = "21-Ngay-Ngay1-KickOff-Trinh-Hoang-Thanh.pptx";
pres.writeFile({ fileName: OUTPUT }).then(() => console.log("✅ Done:", OUTPUT));
