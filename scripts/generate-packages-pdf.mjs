/**
 * Generates the client-facing service packages PDF.
 * Run: node scripts/generate-packages-pdf.mjs
 */
import PDFDocument from "pdfkit";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outPath = path.join(__dirname, "..", "src", "assets", "kervens-packages.pdf");

const INK = "#070B14";
const SURFACE = "#0D1424";
const GOLD = "#F4B526";
const WHITE = "#FFFFFF";
const MUTED = "#94A3B8";
const LIGHT = "#E2E8F0";

const packages = [
  {
    name: "Starter",
    tagline: "First online presence",
    mx: "$14,500 MXN",
    us: "$1,150 USD",
    delivery: "7 to 14 days",
    bestFor: "Campaigns, local businesses, first website",
    includes: [
      "Landing page or up to 4 pages (home, services, about, contact)",
      "Responsive layout for mobile and desktop",
      "Contact form and/or WhatsApp button",
      "Basic SEO and Google Analytics setup",
      "2 revision rounds",
      "Deploy help on your hosting",
    ],
  },
  {
    name: "Business",
    tagline: "Recommended",
    mx: "$28,000 MXN",
    us: "$2,450 USD",
    delivery: "2 to 4 weeks",
    bestFor: "Companies that need a full professional website",
    includes: [
      "Up to 8 custom pages",
      "Simple CMS or admin so you can edit content",
      "Contact and quote forms, map, WhatsApp",
      "SEO setup and analytics",
      "3 revision rounds",
      "30 days of post-launch support",
    ],
  },
  {
    name: "Growth",
    tagline: "Store, mobile app, or custom web app",
    mx: "from $55,000 MXN",
    us: "from $4,800 USD",
    delivery: "4 to 8 weeks",
    bestFor: "Online stores, mobile apps, or product MVPs",
    includes: [
      "One of: online store with payments, React Native app (iOS + Android), or custom web app MVP",
      "Admin dashboard",
      "One payment gateway (Stripe, PayPal, or MonCash when relevant)",
      "Training session for your team",
      "45 days of post-launch support",
      "Scope call before build (complex features may adjust the quote)",
    ],
  },
];

const addons = [
  { name: "Extra page", mx: "$1,800 MXN", us: "$120 USD" },
  {
    name: "Monthly care (updates, backups, small changes)",
    mx: "$2,500 MXN / month",
    us: "$150 USD / month",
  },
];

function drawHeader(doc) {
  doc.rect(0, 0, doc.page.width, 120).fill(INK);
  doc.rect(0, 120, doc.page.width, 4).fill(GOLD);

  doc
    .fillColor(GOLD)
    .font("Helvetica-Bold")
    .fontSize(11)
    .text("KERVENS ORIMA", 48, 36);

  doc
    .fillColor(WHITE)
    .font("Helvetica-Bold")
    .fontSize(22)
    .text("Service Packages", 48, 56);

  doc
    .fillColor(MUTED)
    .font("Helvetica")
    .fontSize(10)
    .text(
      "Web · Mobile · Desktop-ready apps  |  Mexico & USA / Canada",
      48,
      86
    );
}

function drawFooter(doc, pageNum, total) {
  const y = doc.page.height - 40;
  doc
    .strokeColor("#1E293B")
    .lineWidth(0.5)
    .moveTo(48, y - 10)
    .lineTo(doc.page.width - 48, y - 10)
    .stroke();

  doc
    .fillColor(MUTED)
    .font("Helvetica")
    .fontSize(8)
    .text(
      "orimakervens21@gmail.com  ·  +52 1 81 1705 3594  ·  github.com/kervensorima",
      48,
      y,
      { width: doc.page.width - 140, align: "left" }
    );

  doc
    .fillColor(MUTED)
    .text(`${pageNum} / ${total}`, doc.page.width - 80, y, {
      width: 32,
      align: "right",
    });
}

function sectionTitle(doc, title, y) {
  doc
    .fillColor(WHITE)
    .font("Helvetica-Bold")
    .fontSize(13)
    .text(title, 48, y);
  return y + 22;
}

function bodyText(doc, text, y, opts = {}) {
  doc
    .fillColor(opts.color || LIGHT)
    .font(opts.bold ? "Helvetica-Bold" : "Helvetica")
    .fontSize(opts.size || 9.5)
    .text(text, 48, y, {
      width: doc.page.width - 96,
      align: opts.align || "left",
      lineGap: 2,
    });
  return doc.y + (opts.after || 8);
}

function drawPackageCard(doc, pkg, y) {
  const cardH = 178;
  const pageW = doc.page.width;
  const x = 48;
  const w = pageW - 96;

  if (y + cardH > doc.page.height - 60) {
    doc.addPage();
    doc.rect(0, 0, pageW, pageH(doc)).fill(SURFACE);
    y = 48;
  }

  doc.roundedRect(x, y, w, cardH, 8).fill("#111827");
  doc
    .roundedRect(x, y, 5, cardH, 2)
    .fill(pkg.tagline === "Recommended" ? GOLD : "#334155");

  let cy = y + 14;

  doc
    .fillColor(GOLD)
    .font("Helvetica-Bold")
    .fontSize(8)
    .text(pkg.tagline.toUpperCase(), x + 18, cy);

  cy += 14;
  doc
    .fillColor(WHITE)
    .font("Helvetica-Bold")
    .fontSize(16)
    .text(pkg.name, x + 18, cy);

  doc
    .fillColor(GOLD)
    .font("Helvetica-Bold")
    .fontSize(12)
    .text(`${pkg.mx}  ·  ${pkg.us}`, x + 160, cy + 2, {
      width: w - 180,
      align: "right",
    });

  cy += 22;
  doc
    .fillColor(MUTED)
    .font("Helvetica")
    .fontSize(9)
    .text(`Best for: ${pkg.bestFor}`, x + 18, cy, { width: w - 36 });

  cy += 14;
  doc
    .fillColor(MUTED)
    .font("Helvetica")
    .fontSize(9)
    .text(`Delivery: ${pkg.delivery}`, x + 18, cy);

  cy += 16;
  doc
    .fillColor(LIGHT)
    .font("Helvetica-Bold")
    .fontSize(9)
    .text("Includes", x + 18, cy);

  cy += 12;
  for (const item of pkg.includes) {
    doc
      .fillColor(LIGHT)
      .font("Helvetica")
      .fontSize(8.5)
      .text(`•  ${item}`, x + 18, cy, { width: w - 36 });
    cy = doc.y + 3;
  }

  return y + cardH + 14;
}

function pageH(doc) {
  return doc.page.height;
}

function build() {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  const doc = new PDFDocument({
    size: "LETTER",
    margins: { top: 48, bottom: 48, left: 48, right: 48 },
    info: {
      Title: "Kervens Orima Service Packages",
      Author: "Kervens Orima",
      Subject: "Web, mobile and desktop-ready app packages for Mexico and USA/Canada",
    },
  });

  const stream = fs.createWriteStream(outPath);
  doc.pipe(stream);

  // Page background
  doc.rect(0, 0, doc.page.width, doc.page.height).fill(SURFACE);
  drawHeader(doc);

  let y = 140;

  y = bodyText(
    doc,
    "Fixed packages for websites, mobile apps and desktop-ready web applications. Prices are a fair starting point for Mexico and a bit higher for USA / Canada clients. Every project can be negotiated based on scope, timeline and budget.",
    y,
    { size: 10, after: 12 }
  );

  doc
    .roundedRect(48, y, doc.page.width - 96, 42, 6)
    .fill("#1A2336");
  doc
    .fillColor(GOLD)
    .font("Helvetica-Bold")
    .fontSize(9.5)
    .text("Prices are negotiable", 64, y + 10);
  doc
    .fillColor(LIGHT)
    .font("Helvetica")
    .fontSize(9)
    .text(
      "Tell me your goals and budget. We can adjust scope or price so it works for both of us.",
      64,
      y + 24,
      { width: doc.page.width - 128 }
    );

  y += 58;

  for (const pkg of packages) {
    y = drawPackageCard(doc, pkg, y);
  }

  // Page 2: add-ons, process, contact
  doc.addPage();
  doc.rect(0, 0, doc.page.width, doc.page.height).fill(SURFACE);
  doc.rect(0, 0, doc.page.width, 8).fill(GOLD);

  y = 40;
  y = sectionTitle(doc, "Optional add-ons", y);
  y = bodyText(doc, "Add only what you need after we agree on a package.", y, {
    size: 9,
    color: MUTED,
    after: 12,
  });

  for (const a of addons) {
    doc.roundedRect(48, y, doc.page.width - 96, 28, 5).fill("#111827");
    doc
      .fillColor(WHITE)
      .font("Helvetica")
      .fontSize(9.5)
      .text(a.name, 64, y + 9);
    doc
      .fillColor(GOLD)
      .font("Helvetica-Bold")
      .fontSize(9.5)
      .text(`${a.mx}  ·  ${a.us}`, 280, y + 9, {
        width: doc.page.width - 340,
        align: "right",
      });
    y += 36;
  }

  y += 8;
  y = sectionTitle(doc, "How we work", y);
  const steps = [
    "1. You share your idea, pages needed, and target market (Mexico or USA / Canada).",
    "2. I send a clear scope and a fixed quote. We can negotiate before any payment.",
    "3. 40% to start, 40% at first preview, 20% on launch (or another split we agree on).",
    "4. You get revisions included in the package, then handover and short support.",
  ];
  for (const s of steps) {
    y = bodyText(doc, s, y, { size: 9.5, after: 6 });
  }

  y += 10;
  y = sectionTitle(doc, "What is not included", y);
  const excluded = [
    "Domain name and hosting fees (billed by your registrar or host)",
    "Professional photography or stock photo licenses",
    "Paid third-party apps, API fees, or app store developer accounts",
    "Ongoing ad campaigns or social media management",
  ];
  for (const e of excluded) {
    y = bodyText(doc, `•  ${e}`, y, { size: 9.5, after: 4 });
  }

  y += 16;
  doc.roundedRect(48, y, doc.page.width - 96, 110, 8).fill(INK);
  doc.rect(48, y, doc.page.width - 96, 4).fill(GOLD);

  doc
    .fillColor(GOLD)
    .font("Helvetica-Bold")
    .fontSize(11)
    .text("Ready to talk?", 64, y + 20);

  doc
    .fillColor(WHITE)
    .font("Helvetica")
    .fontSize(10)
    .text(
      "Email: orimakervens21@gmail.com\nPhone (MX): +52 1 81 1705 3594\nPhone (HT): +509 4087 2241\nLinkedIn: linkedin.com/in/kervens-orima-a9b463227",
      64,
      y + 40,
      { lineGap: 3 }
    );

  y += 126;
  y = bodyText(
    doc,
    "Prices reflect mid-level freelance rates in Mexico (2026 market) with a moderate uplift for USA / Canada clients. Final quote always depends on your exact scope.",
    y,
    { size: 8, color: MUTED, after: 4 }
  );

  // Footers
  const range = doc.bufferedPageRange();
  for (let i = 0; i < range.count; i++) {
    doc.switchToPage(range.start + i);
    drawFooter(doc, i + 1, range.count);
  }

  doc.end();

  return new Promise((resolve, reject) => {
    stream.on("finish", () => resolve(outPath));
    stream.on("error", reject);
  });
}

build()
  .then((p) => {
    console.log(`Wrote ${p}`);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
