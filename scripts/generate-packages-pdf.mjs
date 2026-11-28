/**
 * Generates client-facing service packages PDFs in 4 languages.
 * Run: node scripts/generate-packages-pdf.mjs
 */
import PDFDocument from "pdfkit";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "..", "public", "packages");

const INK = "#070B14";
const SURFACE = "#0D1424";
const GOLD = "#F4B526";
const WHITE = "#FFFFFF";
const MUTED = "#94A3B8";
const LIGHT = "#E2E8F0";

const CONTACT = {
  email: "orimakervens21@gmail.com",
  phoneMx: "+52 1 81 1705 3594",
  phoneHt: "+509 4087 2241",
  linkedin: "linkedin.com/in/kervens-orima-a9b463227",
  github: "github.com/kervensorima",
};

const COPY = {
  en: {
    title: "Service Packages",
    subtitle: "Web platforms · Mobile apps · AI products",
    intro:
      "Clear packages for websites and web apps built with modern stacks (Laravel, React, Next.js) and AI-assisted delivery. Prices are a fair starting point. Scope, timeline and budget stay negotiable.",
    negotiableTitle: "Prices are negotiable",
    negotiableBody:
      "Tell me your goals and budget. We can adjust pages, features or price so it works for both of us.",
    packagesTitle: "Packages",
    pagesLabel: "Pages",
    bestForLabel: "Best for",
    includesLabel: "What you get",
    processTitle: "How we work",
    steps: [
      "1. You share your idea, pages needed and goals.",
      "2. I send a clear scope and a fixed quote. We can negotiate before any payment.",
      "3. 40% to start, 40% at first preview, 20% on launch (or another split we agree on).",
      "4. One free post-launch correction if a bug or issue appears after deploy.",
    ],
    excludedTitle: "What is not included",
    excluded: [
      "Domain name and hosting fees (billed by your registrar or host)",
      "Professional photography or stock photo licenses",
      "Paid third-party apps, API fees or app store developer accounts",
      "Ongoing ad campaigns or social media management",
    ],
    readyTitle: "Ready to talk?",
    footerNote:
      "Final quote always depends on your exact scope. AI-assisted build, human review and handover on every package.",
    packages: [
      {
        name: "Launch",
        tagline: "Start online",
        price: "from $400 USD",
        pages: "1 to 15 pages",
        bestFor: "Landing pages, small business sites, first online presence",
        includes: [
          "Responsive website (mobile and desktop)",
          "Contact form and/or WhatsApp button",
          "Basic SEO and analytics setup",
          "Deploy help on your hosting",
          "1 free correction after launch if something goes wrong",
        ],
      },
      {
        name: "Business",
        tagline: "Recommended",
        price: "$1,200 USD",
        pages: "1 to 50 pages",
        bestFor: "Companies that need a full professional website or light web app",
        includes: [
          "Custom multi-page site or light web application",
          "Simple admin or CMS so you can edit content",
          "Forms, map, WhatsApp and SEO setup",
          "Training session to hand over the project",
          "1 free correction after launch if something goes wrong",
        ],
      },
      {
        name: "Platform",
        tagline: "Full product",
        price: "$2,500 USD",
        pages: "Unlimited pages",
        bestFor: "Marketplaces, booking platforms, dashboards, AI products, MVPs",
        includes: [
          "Custom web platform or product MVP (Laravel / React / Next.js)",
          "Admin dashboard and core user flows",
          "One payment or messaging integration when needed (Stripe, PayPal, MonCash, WhatsApp)",
          "Training session for your team",
          "1 free correction after launch if something goes wrong",
        ],
      },
    ],
  },
  fr: {
    title: "Forfaits de services",
    subtitle: "Plateformes web · Apps mobiles · Produits IA",
    intro:
      "Forfaits clairs pour sites et applications web modernes (Laravel, React, Next.js) avec une livraison assistée par l'IA. Les prix sont un point de départ juste. Portée, délais et budget restent négociables.",
    negotiableTitle: "Les prix sont négociables",
    negotiableBody:
      "Parlez-moi de vos objectifs et de votre budget. On peut ajuster les pages, les fonctionnalités ou le prix.",
    packagesTitle: "Forfaits",
    pagesLabel: "Pages",
    bestForLabel: "Idéal pour",
    includesLabel: "Ce que vous obtenez",
    processTitle: "Comment on travaille",
    steps: [
      "1. Vous partagez votre idée, le nombre de pages et vos objectifs.",
      "2. Je vous envoie une portée claire et un devis fixe. On peut négocier avant tout paiement.",
      "3. 40% pour démarrer, 40% à la première prévisualisation, 20% au lancement (ou un autre découpage convenu).",
      "4. Une correction gratuite après mise en ligne si un bug ou un problème apparaît.",
    ],
    excludedTitle: "Ce qui n'est pas inclus",
    excluded: [
      "Nom de domaine et frais d'hébergement (facturés par votre registrar ou hébergeur)",
      "Photographie professionnelle ou licences de photos",
      "Applications tierces payantes, frais d'API ou comptes développeur des stores",
      "Campagnes publicitaires ou gestion des réseaux sociaux",
    ],
    readyTitle: "Prêt à en parler ?",
    footerNote:
      "Le devis final dépend toujours de votre portée exacte. Build assisté par IA, revue humaine et livraison sur chaque forfait.",
    packages: [
      {
        name: "Lancement",
        tagline: "Démarrer en ligne",
        price: "à partir de 400 USD",
        pages: "1 à 15 pages",
        bestFor: "Landing pages, petits sites d'entreprise, première présence en ligne",
        includes: [
          "Site responsive (mobile et desktop)",
          "Formulaire de contact et/ou bouton WhatsApp",
          "SEO de base et analytique",
          "Aide au déploiement sur votre hébergement",
          "1 correction gratuite après mise en ligne en cas de bug",
        ],
      },
      {
        name: "Business",
        tagline: "Recommandé",
        price: "1 200 USD",
        pages: "1 à 50 pages",
        bestFor: "Entreprises qui ont besoin d'un site pro complet ou d'une légère web app",
        includes: [
          "Site multipages personnalisé ou légère application web",
          "Admin ou CMS simple pour modifier le contenu",
          "Formulaires, carte, WhatsApp et SEO",
          "Session de formation pour la remise du projet",
          "1 correction gratuite après mise en ligne en cas de bug",
        ],
      },
      {
        name: "Plateforme",
        tagline: "Produit complet",
        price: "2 500 USD",
        pages: "Pages illimitées",
        bestFor: "Marketplaces, réservations, tableaux de bord, produits IA, MVP",
        includes: [
          "Plateforme web ou MVP produit (Laravel / React / Next.js)",
          "Tableau de bord admin et parcours utilisateurs principaux",
          "Une intégration paiement ou messagerie si besoin (Stripe, PayPal, MonCash, WhatsApp)",
          "Session de formation pour votre équipe",
          "1 correction gratuite après mise en ligne en cas de bug",
        ],
      },
    ],
  },
  es: {
    title: "Paquetes de servicios",
    subtitle: "Plataformas web · Apps móviles · Productos IA",
    intro:
      "Paquetes claros para sitios y apps web modernas (Laravel, React, Next.js) con entrega asistida por IA. Los precios son un punto de partida justo. Alcance, plazos y presupuesto siguen siendo negociables.",
    negotiableTitle: "Los precios son negociables",
    negotiableBody:
      "Cuéntame tus objetivos y presupuesto. Podemos ajustar páginas, funciones o precio.",
    packagesTitle: "Paquetes",
    pagesLabel: "Páginas",
    bestForLabel: "Ideal para",
    includesLabel: "Lo que incluye",
    processTitle: "Cómo trabajamos",
    steps: [
      "1. Compartes tu idea, páginas necesarias y objetivos.",
      "2. Envío un alcance claro y una cotización fija. Podemos negociar antes de cualquier pago.",
      "3. 40% para empezar, 40% en la primera vista previa, 20% al lanzamiento (u otra división acordada).",
      "4. Una corrección gratis después del lanzamiento si aparece un bug o problema.",
    ],
    excludedTitle: "Qué no está incluido",
    excluded: [
      "Dominio y hosting (los cobra tu registrador o proveedor)",
      "Fotografía profesional o licencias de fotos",
      "Apps de terceros de pago, cuotas de API o cuentas de desarrollador en las tiendas",
      "Campañas publicitarias o gestión de redes sociales",
    ],
    readyTitle: "¿Listo para hablar?",
    footerNote:
      "La cotización final siempre depende de tu alcance exacto. Build asistido por IA, revisión humana y entrega en cada paquete.",
    packages: [
      {
        name: "Lanzamiento",
        tagline: "Empieza en línea",
        price: "desde $400 USD",
        pages: "1 a 15 páginas",
        bestFor: "Landing pages, sitios de negocio pequeños, primera presencia online",
        includes: [
          "Sitio responsive (móvil y escritorio)",
          "Formulario de contacto y/o botón de WhatsApp",
          "SEO básico y analítica",
          "Ayuda para desplegar en tu hosting",
          "1 corrección gratis después del lanzamiento si algo falla",
        ],
      },
      {
        name: "Business",
        tagline: "Recomendado",
        price: "$1,200 USD",
        pages: "1 a 50 páginas",
        bestFor: "Empresas que necesitan un sitio profesional completo o una web app ligera",
        includes: [
          "Sitio multipágina a medida o aplicación web ligera",
          "Admin o CMS simple para editar contenido",
          "Formularios, mapa, WhatsApp y SEO",
          "Sesión de capacitación al entregar el proyecto",
          "1 corrección gratis después del lanzamiento si algo falla",
        ],
      },
      {
        name: "Plataforma",
        tagline: "Producto completo",
        price: "$2,500 USD",
        pages: "Páginas ilimitadas",
        bestFor: "Marketplaces, reservas, paneles, productos IA, MVP",
        includes: [
          "Plataforma web o MVP de producto (Laravel / React / Next.js)",
          "Panel de administración y flujos principales de usuario",
          "Una integración de pago o mensajería si hace falta (Stripe, PayPal, MonCash, WhatsApp)",
          "Sesión de capacitación para tu equipo",
          "1 corrección gratis después del lanzamiento si algo falla",
        ],
      },
    ],
  },
  ht: {
    title: "Paket sèvis yo",
    subtitle: "Platfòm web · Aplikasyon mobil · Pwodui IA",
    intro:
      "Paket klè pou sit ak aplikasyon web modèn (Laravel, React, Next.js) ak livrezon ki itilize IA. Pri yo se yon bon pwen depa. Pòte, delè ak bidjè yo ka negosye.",
    negotiableTitle: "Pri yo ka negosye",
    negotiableBody:
      "Pale m de objektif ou ak bidjè ou. Nou ka ajiste paj, fonksyon oswa pri a.",
    packagesTitle: "Paket yo",
    pagesLabel: "Paj",
    bestForLabel: "Pi bon pou",
    includesLabel: "Sa w jwenn",
    processTitle: "Ki jan nou travay",
    steps: [
      "1. Ou pataje ide ou, kantite paj ak objektif ou.",
      "2. Mwen voye yon pòte klè ak yon devis fiks. Nou ka negosye anvan nenpòt peman.",
      "3. 40% pou kòmanse, 40% nan premye preview, 20% nan lansman (oswa yon lòt divizyon nou dakò).",
      "4. Yon koreksyon gratis apre mise an liy si gen yon bug oswa yon pwoblèm.",
    ],
    excludedTitle: "Sa ki pa enkli",
    excluded: [
      "Non domèn ak fre hosting (registrar oswa host ou ki fakti)",
      "Foto pwofesyonèl oswa lisans foto",
      "Aplikasyon twazyèm pati peye, fre API oswa kont developer nan store yo",
      "Kanpay piblisite oswa jesyon rezo sosyal",
    ],
    readyTitle: "Pare pou pale?",
    footerNote:
      "Devis final la toujou depann de pòte egzak ou. Build ak èd IA, revizyon imen ak remiz sou chak paket.",
    packages: [
      {
        name: "Lansman",
        tagline: "Kòmanse sou entènèt",
        price: "apati $400 USD",
        pages: "1 a 15 paj",
        bestFor: "Landing page, ti sit biznis, premye prezans sou entènèt",
        includes: [
          "Sit responsive (mobil ak desktop)",
          "Fòm kontak ak/oswa bouton WhatsApp",
          "SEO debaz ak analytics",
          "Èd pou deplwaye sou hosting ou",
          "1 koreksyon gratis apre lansman si yon bagay pa mache",
        ],
      },
      {
        name: "Biznis",
        tagline: "Rekòmande",
        price: "$1,200 USD",
        pages: "1 a 50 paj",
        bestFor: "Konpayi ki bezwen yon sit pwofesyonèl konplè oswa yon ti web app",
        includes: [
          "Sit milti-paj pèsonalize oswa ti aplikasyon web",
          "Admin oswa CMS senp pou modifye kontni",
          "Fòm, kat, WhatsApp ak SEO",
          "Sesyon fòmasyon pou remèt pwojè a",
          "1 koreksyon gratis apre lansman si yon bagay pa mache",
        ],
      },
      {
        name: "Platfòm",
        tagline: "Pwodui konplè",
        price: "$2,500 USD",
        pages: "Paj san limit",
        bestFor: "Marketplace, rezervasyon, tablo jesyon, pwodui IA, MVP",
        includes: [
          "Platfòm web oswa MVP pwodui (Laravel / React / Next.js)",
          "Tablo admin ak parcours itilizatè prensipal yo",
          "Yon entegrasyon peman oswa mesajri si bezwen (Stripe, PayPal, MonCash, WhatsApp)",
          "Sesyon fòmasyon pou ekip ou",
          "1 koreksyon gratis apre lansman si yon bagay pa mache",
        ],
      },
    ],
  },
};

function drawHeader(doc, copy) {
  doc.rect(0, 0, doc.page.width, 120).fill(INK);
  doc.rect(0, 120, doc.page.width, 4).fill(GOLD);

  doc.fillColor(GOLD).font("Helvetica-Bold").fontSize(11).text("KERVENS ORIMA", 48, 36);

  doc.fillColor(WHITE).font("Helvetica-Bold").fontSize(22).text(copy.title, 48, 56);

  doc.fillColor(MUTED).font("Helvetica").fontSize(10).text(copy.subtitle, 48, 86);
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
    .text(`${CONTACT.email}  ·  ${CONTACT.phoneMx}  ·  ${CONTACT.github}`, 48, y, {
      width: doc.page.width - 140,
      align: "left",
    });

  doc.fillColor(MUTED).text(`${pageNum} / ${total}`, doc.page.width - 80, y, {
    width: 32,
    align: "right",
  });
}

function sectionTitle(doc, title, y) {
  doc.fillColor(WHITE).font("Helvetica-Bold").fontSize(13).text(title, 48, y);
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

function drawPackageCard(doc, pkg, copy, y) {
  const pageW = doc.page.width;
  const x = 48;
  const w = pageW - 96;
  const cardH = 188;

  if (y + cardH > doc.page.height - 60) {
    doc.addPage();
    doc.rect(0, 0, pageW, doc.page.height).fill(SURFACE);
    y = 48;
  }

  doc.roundedRect(x, y, w, cardH, 8).fill("#111827");
  doc
    .roundedRect(x, y, 5, cardH, 2)
    .fill(pkg.tagline.toLowerCase().includes("recommend") || pkg.tagline === "Recommandé" || pkg.tagline === "Recomendado" || pkg.tagline === "Rekòmande" ? GOLD : "#334155");

  let cy = y + 14;

  doc.fillColor(GOLD).font("Helvetica-Bold").fontSize(8).text(pkg.tagline.toUpperCase(), x + 18, cy);

  cy += 14;
  doc.fillColor(WHITE).font("Helvetica-Bold").fontSize(16).text(pkg.name, x + 18, cy);

  doc
    .fillColor(GOLD)
    .font("Helvetica-Bold")
    .fontSize(12)
    .text(pkg.price, x + 160, cy + 2, {
      width: w - 180,
      align: "right",
    });

  cy += 22;
  doc
    .fillColor(MUTED)
    .font("Helvetica")
    .fontSize(9)
    .text(`${copy.pagesLabel}: ${pkg.pages}`, x + 18, cy, { width: w - 36 });

  cy += 14;
  doc
    .fillColor(MUTED)
    .font("Helvetica")
    .fontSize(9)
    .text(`${copy.bestForLabel}: ${pkg.bestFor}`, x + 18, cy, { width: w - 36 });

  cy += 16;
  doc.fillColor(LIGHT).font("Helvetica-Bold").fontSize(9).text(copy.includesLabel, x + 18, cy);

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

function buildLocale(locale, copy) {
  const outPath = path.join(outDir, `kervens-packages-${locale}.pdf`);
  fs.mkdirSync(outDir, { recursive: true });

  const doc = new PDFDocument({
    size: "LETTER",
    margins: { top: 48, bottom: 48, left: 48, right: 48 },
    info: {
      Title: `Kervens Orima ${copy.title}`,
      Author: "Kervens Orima",
      Subject: copy.subtitle,
    },
  });

  const stream = fs.createWriteStream(outPath);
  doc.pipe(stream);

  doc.rect(0, 0, doc.page.width, doc.page.height).fill(SURFACE);
  drawHeader(doc, copy);

  let y = 140;
  y = bodyText(doc, copy.intro, y, { size: 10, after: 12 });

  doc.roundedRect(48, y, doc.page.width - 96, 42, 6).fill("#1A2336");
  doc.fillColor(GOLD).font("Helvetica-Bold").fontSize(9.5).text(copy.negotiableTitle, 64, y + 10);
  doc
    .fillColor(LIGHT)
    .font("Helvetica")
    .fontSize(9)
    .text(copy.negotiableBody, 64, y + 24, { width: doc.page.width - 128 });

  y += 58;

  for (const pkg of copy.packages) {
    y = drawPackageCard(doc, pkg, copy, y);
  }

  doc.addPage();
  doc.rect(0, 0, doc.page.width, doc.page.height).fill(SURFACE);
  doc.rect(0, 0, doc.page.width, 8).fill(GOLD);

  y = 40;
  y = sectionTitle(doc, copy.processTitle, y);
  for (const s of copy.steps) {
    y = bodyText(doc, s, y, { size: 9.5, after: 6 });
  }

  y += 10;
  y = sectionTitle(doc, copy.excludedTitle, y);
  for (const e of copy.excluded) {
    y = bodyText(doc, `•  ${e}`, y, { size: 9.5, after: 4 });
  }

  y += 16;
  doc.roundedRect(48, y, doc.page.width - 96, 110, 8).fill(INK);
  doc.rect(48, y, doc.page.width - 96, 4).fill(GOLD);

  doc.fillColor(GOLD).font("Helvetica-Bold").fontSize(11).text(copy.readyTitle, 64, y + 20);

  doc
    .fillColor(WHITE)
    .font("Helvetica")
    .fontSize(10)
    .text(
      `Email: ${CONTACT.email}\nPhone (MX): ${CONTACT.phoneMx}\nPhone (HT): ${CONTACT.phoneHt}\nLinkedIn: ${CONTACT.linkedin}`,
      64,
      y + 40,
      { lineGap: 3 }
    );

  y += 126;
  y = bodyText(doc, copy.footerNote, y, { size: 8, color: MUTED, after: 4 });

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

async function build() {
  const paths = [];
  for (const [locale, copy] of Object.entries(COPY)) {
    paths.push(await buildLocale(locale, copy));
  }

  // Keep a default EN copy under src/assets for any leftover imports
  const defaultSrc = path.join(__dirname, "..", "src", "assets", "kervens-packages.pdf");
  fs.mkdirSync(path.dirname(defaultSrc), { recursive: true });
  fs.copyFileSync(path.join(outDir, "kervens-packages-en.pdf"), defaultSrc);
  paths.push(defaultSrc);

  return paths;
}

build()
  .then((paths) => {
    for (const p of paths) console.log(`Wrote ${p}`);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
