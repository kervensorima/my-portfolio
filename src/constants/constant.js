import ABOUT_IMG from "../assets/about.jpg";
import PROFILE_IMG from "../assets/kervensbanner.png";

import USA_FLAG from "../assets/usaflag.jpg";
import HT_FLAG from "../assets/haitiflag.png";
import SPAIN_FLAG from "../assets/spainflag.png";
import FR_FLAG from "../assets/franceflag.png";

import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import {
  SiDocker,
  SiExpo,
  SiFigma,
  SiGit,
  SiJavascript,
  SiLaravel,
  SiLivewire,
  SiMicrosoftexcel,
  SiMicrosoftsqlserver,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPandas,
  SiPostgresql,
  SiPowerbi,
  SiPython,
  SiReact,
  SiRedis,
  SiStripe,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

export const PROFILE = PROFILE_IMG;
export const ABOUT_PHOTO = ABOUT_IMG;

/** Stable anchor ids; labels come from `header.links` in each locale. */
export const SECTION_IDS = [
  "home",
  "about",
  "services",
  "skills",
  "projects",
  "resume",
  "contact",
];

export const CONTACT = {
  emails: ["orimakervens21@gmail.com", "kervensorima0@gmail.com"],
  phones: [
    { label: "+52 1 81 1705 3594", href: "tel:+5218117053594" },
    { label: "+509 4087 2241", href: "tel:+50940872241" },
  ],
};

export const SOCIALS = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/kervens-orima-a9b463227/",
    Icon: FaLinkedinIn,
  },
  { name: "GitHub", href: "https://github.com/kervensorima", Icon: FaGithub },
  { name: "X", href: "https://x.com/ocodeur", Icon: FaXTwitter },
];

export const TECH_STACK = [
  { name: "Laravel", Icon: SiLaravel, color: "#FF2D20" },
  { name: "PHP", Icon: SiPhp, color: "#777BB4" },
  { name: "Livewire", Icon: SiLivewire, color: "#FB70A9" },
  { name: "React", Icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", Icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "React Native", Icon: SiReact, color: "#61DAFB" },
  { name: "Expo", Icon: SiExpo, color: "#FFFFFF" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#38BDF8" },
  { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
  { name: "Redis", Icon: SiRedis, color: "#FF4438" },
  { name: "Stripe", Icon: SiStripe, color: "#635BFF" },
  { name: "Docker", Icon: SiDocker, color: "#2496ED" },
  { name: "Python", Icon: SiPython, color: "#3776AB" },
  { name: "Pandas", Icon: SiPandas, color: "#E70488" },
  { name: "SQL", Icon: SiMicrosoftsqlserver, color: "#CC2927" },
  { name: "Power BI", Icon: SiPowerbi, color: "#F2C811" },
  { name: "Excel", Icon: SiMicrosoftexcel, color: "#217346" },
  { name: "Figma", Icon: SiFigma, color: "#F24E1E" },
  { name: "Git", Icon: SiGit, color: "#F05032" },
];

export const LOCALES = {
  en: { title: "English", flag: USA_FLAG },
  fr: { title: "Français", flag: FR_FLAG },
  es: { title: "Español", flag: SPAIN_FLAG },
  ht: { title: "Kreyòl", flag: HT_FLAG },
};
