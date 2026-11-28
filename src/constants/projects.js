import karayibgo from "../assets/projects/karayibgo.jpg";
import kontakayiti from "../assets/projects/kontakayiti.jpg";
import linguaHaiti from "../assets/projects/lingua-haiti.jpg";
import whatsappAi from "../assets/projects/whatsapp-ai.jpg";
import shippex from "../assets/projects/shippex.jpg";
import callCenter from "../assets/projects/call-center.jpg";
import ecommerce from "../assets/projects/ecommerce.jpg";
import kgoBoat from "../assets/projects/kgo-mobile-boat.jpg";
import kgoJetski from "../assets/projects/kgo-mobile-jetski.jpg";
import kgoResto from "../assets/projects/kgo-mobile-resto.jpg";
import kgoLogo from "../assets/projects/kgo-logo.png";
import linguaIcon from "../assets/projects/lingua-icon.png";

import land1 from "../assets/land1.png";
import land2 from "../assets/land2.png";
import land3 from "../assets/land3.png";
import land4 from "../assets/land4.png";
import land5 from "../assets/land5.png";
import kon1 from "../assets/dahsp-client.png";
import kon2 from "../assets/dash-admin.png";
import kon3 from "../assets/login.png";
import kon4 from "../assets/kon4.png";
import kraf1 from "../assets/kraf1.png";
import kraf2 from "../assets/kraf2.png";
import kraf3 from "../assets/kraf3.png";
import on1 from "../assets/on1.png";
import on2 from "../assets/on2.png";
import edu1 from "../assets/edu1.png";
import edu2 from "../assets/edu2.png";
import essa1 from "../assets/essa1.png";
import essa2 from "../assets/essa2.png";

/**
 * Titles and descriptions live in `projects.items.<id>` in each locale.
 * `kind: "mobile"` renders a phone mockup instead of a browser frame.
 */
export const FEATURED_PROJECTS = [
  {
    id: "karayibgo",
    category: "web",
    cover: karayibgo,
    gallery: [karayibgo, land1, land2, land3, land4, land5],
    url: "https://dev.karayibgo.com/",
    domain: "karayibgo.com",
    tags: ["Laravel 12", "Livewire", "Tailwind", "Stripe"],
  },
  {
    id: "kontakayiti",
    category: "web",
    cover: kontakayiti,
    gallery: [kontakayiti, kon1, kon2, kon3, kon4],
    url: "https://kontakayiti.com/",
    domain: "kontakayiti.com",
    tags: ["Next.js 15", "React 19", "next-intl", "Zustand"],
  },
  {
    id: "karayibgoMobile",
    category: "mobile",
    kind: "mobile",
    cover: kgoBoat,
    gallery: [kgoBoat, kgoJetski, kgoResto],
    logo: kgoLogo,
    tags: ["Expo", "React Native", "Maps", "Stripe"],
  },
  {
    id: "linguaHaiti",
    category: "web",
    cover: linguaHaiti,
    gallery: [linguaHaiti],
    url: "https://wheat-nightingale-144950.hostingersite.com/",
    domain: "wheat-nightingale-144950.hostingersite.com",
    tags: ["Laravel 13", "Livewire", "Reverb", "LiveKit"],
  },
  {
    id: "whatsappAi",
    category: "ai",
    cover: whatsappAi,
    gallery: [whatsappAi],
    tags: ["Laravel 13", "Livewire 4", "LLM", "WhatsApp API"],
  },
  {
    id: "linguaMobile",
    category: "mobile",
    kind: "mobile",
    cover: linguaHaiti,
    gallery: [linguaHaiti],
    logo: linguaIcon,
    tags: ["Expo", "React Native", "LiveKit", "TanStack Query"],
  },
  {
    id: "shippex",
    category: "web",
    cover: shippex,
    gallery: [shippex],
    url: "https://shippexmarketplace.com/",
    domain: "shippexmarketplace.com",
    tags: ["Laravel 11", "Octane", "Livewire", "Flux UI"],
  },
  {
    id: "callCenter",
    category: "web",
    cover: callCenter,
    gallery: [callCenter],
    url: "https://ewgloballlc.com/",
    domain: "ewgloballlc.com",
    tags: ["Laravel 12", "Livewire", "WebRTC", "Stripe"],
  },
  {
    id: "ecommerce",
    category: "web",
    cover: ecommerce,
    gallery: [ecommerce],
    url: "https://nathoohairstore.com/",
    domain: "nathoohairstore.com",
    tags: ["Laravel 12", "Livewire", "Vision OCR", "Stripe"],
  },
];

export const EARLIER_PROJECTS = [
  {
    id: "essa",
    cover: essa1,
    gallery: [essa1, essa2],
    tags: ["Next.js", "Tailwind"],
  },
  {
    id: "educa",
    cover: edu1,
    gallery: [edu1, edu2],
    url: "https://educa-groupe.netlify.app/",
    tags: ["React", "Tailwind"],
  },
  {
    id: "codecraft",
    cover: kraf3,
    gallery: [kraf1, kraf2, kraf3],
    tags: ["React", "Tailwind"],
  },
  {
    id: "onfej",
    cover: on1,
    gallery: [on1, on2],
    tags: ["React", "Tailwind"],
  },
];

export const PROJECT_FILTERS = ["all", "web", "mobile", "ai"];
